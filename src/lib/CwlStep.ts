import * as fs from 'fs';
import * as cwl from 'cwl-ts-auto';
import * as yaml from 'js-yaml';
import { IMappable } from './IMappable';
import { Input } from './Input';
import { IStep } from './IStep';
import { Output } from './Output';
import { StepConstruct } from './StepConstruct';
import { SynthFiles } from './SynthFiles';
import { TypeIn } from './TypeIn';
import { TypeOut } from './TypeOut';
import { bare, last, normalizeCwl } from './viewer/cwl';
import { WdkUtils } from './WdkUtils';
import { Workflow } from './Workflow';

export interface CwlStepProps {
  /**
   * Take only this step of the imported workflow. Steps inside sub-workflows
   * are written with a slash, for example `prepare/index`.
   *
   * What the workflow says about the step (its links, `scatter`, `when` and
   * `valueFrom`) stays behind. The requirements that the step gets from the
   * workflow come along.
   */
  readonly step?: string;
}

/**
 * A tool or workflow that was written in CWL, used as a step of a WDK workflow.
 *
 * The CWL goes into the exported workflow as it is: the WDK has no classes for
 * everything a CWL file can say, so nothing is translated. Only its inputs and
 * outputs become WDK objects, and those link like any others. The one thing
 * that is left out is the `format` of inputs, because the files of WDK steps
 * do not state a format and would be refused.
 *
 * The file has to be complete, without references to other files. For a public
 * CWL, `node scripts/import-cwl.js <address> <file>` makes such a copy, which
 * is then kept with the code of the workflow.
 *
 * @example
 * const index = CwlStep.fromFile(workflow, 'index', 'imported/samtools_index.cwl');
 * index.input('bam_sorted').linkTo(align.bam);
 * report.bam.linkTo(index.output('bam_sorted_indexed'));
 */
export class CwlStep extends StepConstruct implements IMappable {

  /** Use the CWL in a file, in YAML or JSON. */
  static fromFile(scope: Workflow, id: string, path: string, props?: CwlStepProps): CwlStep {
    return CwlStep.fromMap(scope, id, yaml.load(fs.readFileSync(path, 'utf8')) as any, props);
  }

  /** Use a CWL document that is already read. */
  static fromMap(scope: Workflow, id: string, document: { [key: string]: any }, props?: CwlStepProps): CwlStep {
    return new CwlStep(scope, id, embeddable(document, props?.step));
  }

  private readonly process: any;

  private constructor(scope: Workflow, id: string, process: any) {
    super(scope, id);
    this.process = process;
    this.stepClass = process.class;
    this.config.label = process.label;
    for (const entry of process.inputs) {
      const { type, optional } = parameterType(entry.type, 'Input');
      const input = Input.custom(this, entry.id, TypeIn._of(type)).makeOptional(optional);
      input._secondaryFiles = secondaryFiles(entry, true);
      if (entry.default !== undefined) {
        // Not withDefaultValue(): a File default is already an object here.
        (input as any)._defaultValue = entry.default;
      }
      if (entry.doc) {
        input.withDoc([entry.doc].flat().join('\n'));
      }
    }
    for (const entry of process.outputs) {
      const { type, optional } = parameterType(entry.type, 'Output');
      Output.custom(this, entry.id, TypeOut._of(type)).makeOptional(optional)._secondaryFiles = secondaryFiles(entry, false);
    }
    scope.addStep(this);
  }

  /** The input with this name in the CWL. */
  input(id: string): Input {
    return named(this.inputs, id, `input of "${this.id}"`);
  }

  /** The output with this name in the CWL. */
  output(id: string): Output {
    return named(this.outputs, id, `output of "${this.id}"`);
  }

  /** An imported workflow is one step: its own steps are not WDK objects. */
  hasSteps(): boolean {
    return false;
  }

  get steps(): IStep[] {
    return [];
  }

  toMap(): { [key: string]: any } {
    return { ...JSON.parse(JSON.stringify(this.process)), id: this.id };
  }

  serialize(dirPath: string): SynthFiles {
    const file = WdkUtils.newFilePath(dirPath, `${this.id}.${WdkUtils.getLowercaseInitials(this.stepClass)}.cwl`);
    WdkUtils.writeToFile(yaml.dump(this.toMap(), { noRefs: true }), file);
    return SynthFiles.createWithMain(file);
  }

  /**
   * @internal
   */
  _toCwlObject(): any {
    // The CWL classes save plain objects as they are.
    return this.toMap();
  }
}

function named<T extends { id: string }>(all: T[], id: string, what: string): T {
  const found = all.find(p => p.id === id);
  if (!found) {
    throw new Error(`There is no ${what} called "${id}". There is: ${all.map(p => p.id).join(', ') || 'none'}.`);
  }
  return found;
}

/** Requirements that only say what the steps of a workflow may do. */
const OF_WORKFLOWS = ['ScatterFeatureRequirement', 'SubworkflowFeatureRequirement', 'MultipleInputFeatureRequirement', 'StepInputExpressionRequirement'];

/** Makes a CWL document into something that can be the `run` of a step in a workflow of the WDK's CWL version. */
export function embeddable(document: any, stepPath?: string): any {
  const version = document?.cwlVersion ?? 'v1.0';
  if (!/^v1\.[012]$/.test(version)) {
    throw new Error(`CWL ${version} is not supported, only v1.0, v1.1 and v1.2.`);
  }
  let process = normalizeCwl(document);
  const types = namedTypes(process);
  for (const id of stepPath?.split('/') ?? []) {
    const step = named<any>(process.steps ?? [], id, `step of "${process.id ?? 'the workflow'}"`);
    // A step works under the requirements of the workflow around it, unless it has its own.
    process = inherit(typeof step.run === 'string' ? step.run : { ...step.run }, step, process);
  }
  return clean(process, types, version);
}

function inherit(process: any, ...around: any[]): any {
  for (const field of ['requirements', 'hints']) {
    for (const entry of around.flatMap(a => a[field] ?? [])) {
      const own = [...process.requirements ?? [], ...field === 'hints' ? process.hints ?? [] : []];
      if (!OF_WORKFLOWS.includes(entry.class) && !own.some(o => o.class === entry.class)) {
        process[field] = [...process[field] ?? [], entry];
      }
    }
  }
  return process;
}

/** Types that are described once in a document and used by name. */
function namedTypes(process: any, types = new Map<string, any>()): Map<string, any> {
  for (const entry of [...process.requirements ?? [], ...process.hints ?? []]) {
    if (entry.class === 'SchemaDefRequirement') {
      for (const type of entry.types) {
        types.set(bare(type.name), type);
        types.set(last(type.name), types.get(last(type.name)) ?? type);
      }
    }
  }
  (process.steps ?? []).filter((s: any) => typeof s.run === 'object').forEach((s: any) => namedTypes(s.run, types));
  return types;
}

/** Inlines named types, drops what only works in the original file, and keeps the behaviour of older CWL versions. */
function clean(process: any, types: Map<string, any>, version: string): any {
  if (typeof process === 'string') {
    throw new Error(`This CWL runs another file, "${process}". Import it with scripts/import-cwl.js, which brings all files into one.`);
  }
  const known = (t: string): any => types.get(bare(t)) ?? types.get(last(t));
  const type = (t: any): any => {
    if (Array.isArray(t)) {
      return t.map(type);
    }
    if (typeof t === 'string') {
      const [, name, suffix] = /^(.*?)((?:\[\]|\?)*)$/.exec(t)!;
      if (suffix && known(name)) {
        return [...suffix].filter(c => c !== ']').reduce((of: any, c) => c === '?' ? ['null', of] : { type: 'array', items: of }, type(name));
      }
      return known(t) ? type(known(t)) : t;
    }
    if (!t || typeof t !== 'object') {
      throw new Error(`The CWL "${process.id ?? ''}" has a parameter without a type.`);
    }
    const { name, ...rest } = t;
    if (rest.symbols) {
      return { ...rest, symbols: rest.symbols.map(last) };
    }
    if (rest.fields) {
      const fields = Array.isArray(rest.fields)
        ? rest.fields
        : Object.entries<any>(rest.fields).map(([id, f]) => typeof f === 'object' && !Array.isArray(f) ? { name: id, ...f } : { name: id, type: f });
      return { ...rest, fields: fields.map((f: any) => ({ ...parameter(f, true), name: last(f.name) })) };
    }
    return rest.items ? { ...rest, items: type(rest.items) } : { ...rest, type: type(rest.type) };
  };

  const parameter = ({ format, ...p }: any, isInput: boolean): any => ({
    ...p,
    type: type(p.type),
    ...p.secondaryFiles && { secondaryFiles: secondaryFiles(p, isInput) },
    // An input with a format refuses files that do not state theirs, and the files of WDK steps never do.
    ...format && !isInput && { format },
  });

  // Notes such as `s:license` need the namespaces of the file they were in.
  const result: any = Object.fromEntries(Object.entries(process).filter(([key]) => !/[:$]/.test(key) && key !== 'cwlVersion'));
  result.inputs = process.inputs.map((p: any) => parameter(p, true));
  result.outputs = process.outputs.map((p: any) => parameter(p, false));
  for (const field of ['requirements', 'hints']) {
    if (process[field]) {
      result[field] = process[field].filter((r: any) => r.class !== 'SchemaDefRequirement');
    }
  }
  if (process.steps) {
    result.steps = process.steps.map((step: any) => ({ ...step, run: clean(step.run, types, version) }));
  }
  if (version === 'v1.0') {
    // Since v1.1 a tool has no network and does not see what is in a directory, unless it says so.
    const present = [...result.requirements ?? [], ...result.hints ?? []].map((r: any) => r.class);
    const before = [{ class: 'NetworkAccess', networkAccess: true }, { class: 'LoadListingRequirement', loadListing: 'deep_listing' }];
    result.hints = [...result.hints ?? [], ...before.filter(r => !present.includes(r.class))];
  }
  return result;
}

/** A CWL type as the WDK keeps it: the null of an optional parameter apart from the rest. */
function parameterType(type: any, kind: 'Input' | 'Output'): { type: any; optional: boolean } {
  const isInput = kind === 'Input';
  const convert = (t: any): any => {
    if (Array.isArray(t)) {
      return t.flatMap(convert);
    }
    if (typeof t === 'string') {
      if (t.endsWith('?')) {
        return ['null', convert(t.slice(0, -1))].flat();
      }
      if (t.endsWith('[]')) {
        return convert({ type: 'array', items: t.slice(0, -2) });
      }
      // What a tool prints arrives as a file.
      return ['stdout', 'stderr', 'stdin'].includes(t) ? cwl.CWLType.FILE : t;
    }
    if (t.type === 'array') {
      const props: any = { type: 'array', items: convert(t.items) };
      return isInput ? new cwl.CommandInputArraySchema(props) : new cwl.CommandOutputArraySchema(props);
    }
    if (t.type === 'enum') {
      const props: any = { type: 'enum', symbols: t.symbols };
      return isInput ? new cwl.CommandInputEnumSchema(props) : new cwl.CommandOutputEnumSchema(props);
    }
    if (t.type === 'record') {
      const fields = (t.fields ?? []).map((f: any) => {
        const props: any = { name: f.name, type: convert(f.type) };
        return isInput ? new cwl.CommandInputRecordField(props) : new cwl.CommandOutputRecordField(props);
      });
      const props: any = { type: 'record', fields };
      return isInput ? new cwl.CommandInputRecordSchema(props) : new cwl.CommandOutputRecordSchema(props);
    }
    return convert(t.type);
  };
  const all = [convert(type)].flat();
  const rest = all.filter(t => t !== 'null');
  return { type: rest.length === 1 ? rest[0] : rest, optional: rest.length < all.length };
}

/** The secondary files of a parameter in the form that says whether each one is needed. */
export function secondaryFiles(parameter: any, required: boolean): any[] | undefined {
  const all = [parameter.secondaryFiles ?? []].flat().map((s: any) => {
    const pattern = typeof s === 'string' ? s : s.pattern;
    const optional = /[^\\]\?$/.test(pattern) && !/^\$[({]/.test(pattern);
    return { pattern: optional ? pattern.slice(0, -1) : pattern, required: optional ? false : s.required ?? required };
  });
  return all.length ? all : undefined;
}
