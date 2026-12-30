import { secondaryFiles } from './CwlStep';

/** A connection of a workflow that can not work, or only sometimes. */
export interface LinkProblem {
  /** `error`: never works. `warning`: depends on the values of the run. */
  readonly level: 'error' | 'warning';
  /** The step input or workflow output that gets the value, such as `align/reads`. */
  readonly target: string;
  readonly message: string;
}

/**
 * Compares the two ends of every connection in an exported workflow, in its
 * sub-workflows as well: the types, with what `scatter`, `when`, several
 * sources and `pickValue` make of them, the inputs that need a value, and the
 * files that have to come next to a file.
 */
export function checkLinks(workflow: any, path = ''): LinkProblem[] {
  const problems: LinkProblem[] = [];
  const steps = new Map<string, any>((workflow.steps ?? []).map((s: any) => [s.id, s]));

  /** What arrives from a source, before the target does anything with it. */
  const arriving = (source: string): { type: any[]; parameter: any } | undefined => {
    const [first, second] = source.split('/');
    if (second === undefined) {
      const input = workflow.inputs.find((i: any) => i.id === first);
      return input && { type: withDefault(union(input.type), input), parameter: input };
    }
    const step = steps.get(first);
    const output = step?.run?.outputs?.find((o: any) => o.id === second);
    if (!output) {
      return undefined;
    }
    let type = union(output.type);
    if (step.scatter) {
      const levels = step.scatterMethod === 'nested_crossproduct' ? [step.scatter].flat().length : 1;
      for (let i = 0; i < levels; i++) {
        type = [{ type: 'array', items: type }];
      }
    }
    return { type: step.when ? ['null', ...type.filter(t => t !== 'null')] : type, parameter: output };
  };

  const check = (target: string, link: any, sources: string | string[], to: { type: any[]; parameter: any; scattered?: boolean; input: boolean }) => {
    const found = [sources].flat().map(source => ({ source, from: arriving(source) }));
    for (const { source, from } of found) {
      if (!from) {
        problems.push({ level: 'error', target, message: `There is no "${source}".` });
      }
    }
    if (found.some(f => !f.from)) {
      return;
    }
    let type = found[0].from!.type;
    if (Array.isArray(sources) && (sources.length > 1 || link.linkMerge)) {
      const flat = link.linkMerge === 'merge_flattened';
      const items = union(found.flatMap(f => f.from!.type).flatMap(t => flat && t.type === 'array' ? union(t.items) : [t]));
      type = [{ type: 'array', items }];
    }
    if (link.pickValue) {
      const items = type.filter(t => t.type === 'array').flatMap(t => union(t.items)).filter(t => t !== 'null');
      type = link.pickValue === 'all_non_null' ? [{ type: 'array', items }] : items;
    }
    const names = [sources].flat().join(', ');
    if (to.scattered) {
      if (type.some(t => t.type !== 'array' && t !== 'Any')) {
        const level = type.some(t => t.type === 'array') ? 'warning' : 'error';
        problems.push({ level, target, message: `The step runs once per item, which needs a list, but ${names} is ${show(type)}.` });
        return;
      }
      type = type.flatMap(t => t.type === 'array' ? union(t.items) : [t]);
    }
    if (to.input) {
      type = withDefault(type, to.parameter);
    }
    const fitting = fits(to.type, type);
    if (fitting !== 'always') {
      const bad = type.filter(t => fits(to.type, [t]) !== 'always');
      const advice = bad.every(t => t === 'null') ? ' It may be missing.'
        : to.input && bad.every(t => t.type === 'array' && fits(to.type, union(t.items)) === 'always') ? ' A scatter over this input runs the step once per item.'
          : '';
      problems.push({
        level: fitting === 'never' ? 'error' : 'warning', target, message: `It needs ${show(to.type)}, but ${names} is ${show(type)}.${advice}`,
      });
    }
    // An expression may name any file, so only plain patterns are compared.
    const needed = (secondaryFiles(to.parameter, to.input) ?? []).filter(s => s.required === true && !/\$[({]/.test(s.pattern));
    for (const { source, from } of found) {
      const given = secondaryFiles(from!.parameter, false) ?? [];
      const missing = needed.filter(n => !given.some(g => g.pattern === n.pattern || /\$[({]/.test(g.pattern))).map(n => n.pattern);
      if (to.input && missing.length && from!.type.some(hasFile)) {
        problems.push({ level: 'warning', target, message: `It needs ${missing.join(', ')} next to the file, but ${source} does not say that it brings it.` });
      }
    }
  };

  for (const step of steps.values()) {
    if (!step.run || typeof step.run === 'string') {
      continue;
    }
    const scattered = [step.scatter ?? []].flat();
    for (const input of step.run.inputs ?? []) {
      const target = `${path}${step.id}/${input.id}`;
      const link = (step.in ?? []).find((i: any) => i.id === input.id);
      const type = withDefault(union(input.type), input);
      if (link?.valueFrom && !scattered.includes(input.id)) {
        // The value is made by an expression.
        continue;
      }
      if (link?.source === undefined || link.source === null || link.source.length === 0) {
        if (link?.default === undefined && input.default === undefined && !type.includes('null') && !type.includes('Any')) {
          problems.push({ level: 'error', target, message: `It needs ${show(type)}, but it is not connected.` });
        }
        continue;
      }
      const defaults = link.default !== undefined ? link : input;
      check(target, link, link.source, {
        type: link.valueFrom ? ['Any', 'null'] : type, parameter: { ...input, default: defaults.default }, scattered: scattered.includes(input.id), input: true,
      });
    }
    if (step.run.class === 'Workflow') {
      problems.push(...checkLinks(step.run, `${path}${step.id}/`));
    }
  }
  for (const output of workflow.outputs ?? []) {
    if (output.outputSource) {
      check(`${path}${output.id}`, output, output.outputSource, { type: union(output.type), parameter: output, input: false });
    }
  }
  return problems;
}

/** The alternatives of a type, each once, with `File?` and `File[]` written out. */
function union(type: any): any[] {
  const all = [type].flat().flatMap((t: any): any[] => {
    if (typeof t === 'string') {
      return t.endsWith('?') ? ['null', ...union(t.slice(0, -1))]
        : t.endsWith('[]') ? [{ type: 'array', items: union(t.slice(0, -2)) }]
          : [['stdout', 'stderr', 'stdin'].includes(t) ? 'File' : t];
    }
    return ['array', 'enum', 'record'].includes(t.type) ? [t] : union(t.type);
  });
  return all.filter((t, i) => all.findIndex(other => JSON.stringify(other) === JSON.stringify(t)) === i);
}

/** A default stands in for a missing value. */
function withDefault(type: any[], parameter: any): any[] {
  return parameter.default === undefined || parameter.default === null ? type : type.filter(t => t !== 'null');
}

const WIDER: { [type: string]: string[] } = { int: ['long', 'float', 'double'], long: ['float', 'double'], float: ['double'] };

type Fit = 'always' | 'sometimes' | 'never';

/** How many of the possible values a target can take. */
function fits(targets: any[], values: any[]): Fit {
  const each = values.map((v): Fit => {
    const found = targets.map(t => fit(t, v));
    return found.includes('always') ? 'always' : found.includes('sometimes') ? 'sometimes' : 'never';
  });
  // Two optional ends that only agree on being empty do not fit.
  const real = values.some(v => v !== 'null') ? each.filter((_, i) => values[i] !== 'null') : each;
  return each.every(f => f === 'always') ? 'always' : real.every(f => f === 'never') ? 'never' : 'sometimes';
}

function fit(target: any, value: any): Fit {
  const when = (yes: boolean): Fit => yes ? 'always' : 'never';
  if (target === 'Any') {
    return when(value !== 'null');
  }
  if (value === 'Any' || target === value) {
    return 'always';
  }
  if (typeof target === 'string') {
    return when(target === 'string' && value.type === 'enum' || (WIDER[value] ?? []).includes(target));
  }
  if (target.type === 'array') {
    return value.type === 'array' ? fits(union(target.items), union(value.items)) : 'never';
  }
  if (target.type === 'enum') {
    // Whether a text is one of the choices is only known in the run.
    return value === 'string' ? 'always' : value.type === 'enum' ? fits(target.symbols, value.symbols) : 'never';
  }
  return when(value.type === target.type);
}

function hasFile(type: any): boolean {
  return type === 'File' || type.type === 'array' && union(type.items).some(hasFile);
}

function show(type: any[]): string {
  const list = (items: any[]): string => show(items.filter(t => t !== 'null')) + (items.includes('null') ? ' with empty places' : '');
  const one = (t: any): string => t.type === 'array' ? `a list of ${list(union(t.items))}`
    : t.type === 'enum' ? `one of ${t.symbols.join(' | ')}`
      : t.type === 'record' ? 'a record' : t;
  const rest = type.filter(t => t !== 'null');
  return (rest.map(one).join(' or ') || 'nothing') + (rest.length && rest.length < type.length ? ' or nothing' : '');
}
