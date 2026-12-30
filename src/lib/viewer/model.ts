import { IConstruct } from 'constructs';
import * as yaml from 'js-yaml';
import { ILinkable } from '../ILinkable';
import { StepConstruct } from '../StepConstruct';
import { StepClass } from '../ToolClass';
import { Workflow } from '../Workflow';

/** A value flowing out of a step or a workflow input: the node and the parameter it leaves from. */
export interface PortRef {
  node: string;
  port: string;
}

export interface ViewerPort {
  name: string;
  type: string;
  doc?: string;
  /** Where the value comes from, looking through sub-workflow boundaries. */
  from: PortRef[];
  default?: string;
  prefix?: string;
  glob?: string;
  valueFrom?: string;
  pickValue?: string;
}

export interface ViewerNote {
  level: 'warn' | 'info';
  text: string;
}

export interface ViewerNode {
  id: string;
  parent?: string;
  kind: 'tool' | 'service' | 'expression' | 'workflow' | 'input' | 'output';
  /** Id used in the CWL. */
  name: string;
  label: string;
  /** Set when the label alone does not tell neighbours apart. */
  title?: string;
  /** What a combined card stands for; only on the cards the renderer adds. */
  members?: ViewerNode[];
  path: string;
  type?: string;
  doc?: string;
  inputs: ViewerPort[];
  outputs: ViewerPort[];
  scatter?: { over: string[]; method?: string };
  when?: string;
  image?: string;
  command?: string[];
  cores?: string;
  ram?: string;
  disk?: string;
  gpu?: string;
  network?: boolean;
  env?: { [name: string]: string };
  staged?: string[];
  expression?: string;
  /** Names of the CWL features this node uses. */
  features: string[];
  notes: ViewerNote[];
  cwl?: string;
}

export interface ViewerEdge {
  from: PortRef;
  to: PortRef;
  type: string;
}

export interface ViewerModel {
  id: string;
  label: string;
  cwlVersion: string;
  nodes: ViewerNode[];
  edges: ViewerEdge[];
}

/**
 * Short, human-readable form of a CWL type, e.g. `File[]` or `string | int`.
 */
export function typeName(type: any): string {
  if (typeof type === 'string') {
    return type;
  }
  if (Array.isArray(type)) {
    const names = type.filter(t => t !== 'null').map(typeName);
    return names.join(' | ') + (names.length < type.length ? '?' : '');
  }
  if (type?.items !== undefined) {
    const items = typeName(type.items);
    return /[ ?]/.test(items) ? `(${items})[]` : `${items}[]`;
  }
  if (type?.symbols !== undefined) {
    return 'enum';
  }
  if (type?.fields !== undefined) {
    return 'record';
  }
  return String(type?.type ?? 'any');
}

/**
 * Collects what the viewer shows about a workflow. The structure and the links
 * come from the construct tree and every detail from the generated CWL, so the
 * page documents what actually runs.
 */
export function buildViewerModel(root: Workflow): ViewerModel {
  const cwl = root.toMap();
  const nodes: ViewerNode[] = [];
  const ports = new Map<IConstruct, { node: ViewerNode; port: ViewerPort }>();
  const register = (node: ViewerNode, parameters: IConstruct[], list: ViewerPort[]) =>
    parameters.forEach((parameter, i) => ports.set(parameter, { node, port: list[i] }));

  for (const [i, input] of root.inputs.entries()) {
    const port = inputPort(cwl.inputs[i]);
    const node = parameterNode('input', port, input.path);
    nodes.push(node);
    ports.set(input, { node, port });
  }

  const addSteps = (workflow: Workflow, document: any, parent?: string) => {
    workflow.steps.forEach((step, i) => {
      if (!(step instanceof StepConstruct)) {
        return;
      }
      const node = stepNode(step, document.steps[i], parent);
      nodes.push(node);
      register(node, step.inputs, node.inputs);
      register(node, step.outputs, node.outputs);
      if (step instanceof Workflow) {
        addSteps(step, document.steps[i].run, node.id);
      }
    });
  };
  addSteps(root, cwl);

  for (const [i, output] of root.outputs.entries()) {
    const port = outputPort(cwl.outputs[i]);
    const node = parameterNode('output', port, output.path);
    nodes.push(node);
    ports.set(output, { node, port });
  }

  // Follow the links through sub-workflow parameters to where each value starts.
  const origins = (parameter: IConstruct, seen: Set<IConstruct>): PortRef[] => {
    const found: PortRef[] = [];
    for (const link of ((parameter as any).links ?? []) as (ILinkable & IConstruct)[]) {
      const source = ports.get(link);
      if (!source || seen.has(link)) {
        continue;
      }
      seen.add(link);
      const refs = source.node.kind === 'workflow' || source.node.kind === 'service'
        ? origins(link, seen)
        : [{ node: source.node.id, port: source.port.name }];
      refs.filter(r => !found.some(f => f.node === r.node && f.port === r.port)).forEach(r => found.push(r));
    }
    return found;
  };
  const edges: ViewerEdge[] = [];
  for (const [parameter, { node, port }] of ports) {
    port.from = origins(parameter, new Set([parameter]));
    if (node.kind !== 'workflow' && node.kind !== 'service') {
      port.from.forEach(from => edges.push({ from, to: { node: node.id, port: port.name }, type: port.type }));
    }
  }
  nodes.forEach(node => node.notes.push(...notesFor(node, node.parent !== undefined)));
  const linked = new Set(edges.flatMap(e => [e.from.node, e.to.node]));
  nodes.filter(n => (n.kind === 'input' || n.kind === 'output') && !linked.has(n.id)).forEach(n =>
    n.notes.push({ level: 'warn', text: n.kind === 'input' ? 'No step uses this workflow input.' : 'No step produces this workflow output.' }));
  // Neighbours with the same label, such as one tool run in several steps, go by their id.
  const twins = (node: ViewerNode) => nodes.some(n => n !== node && n.parent === node.parent && n.label === node.label);
  nodes.filter(twins).forEach(node => { node.title = node.name; });
  nodes.forEach(node => { node.label = node.title ?? node.label; });

  return { id: root.id, label: root.label ?? root.id, cwlVersion: String(cwl.cwlVersion ?? 'v1.2'), nodes: inRunOrder(nodes, edges), edges };
}

/** Lists the steps of each workflow in the order the data flows, not in the order they were written. */
function inRunOrder(nodes: ViewerNode[], edges: ViewerEdge[]): ViewerNode[] {
  const byId = new Map(nodes.map(n => [n.id, n]));
  const chain = (id: string) => {
    const ids = [id];
    for (let up = byId.get(id)?.parent; up; up = byId.get(up)?.parent) {
      ids.unshift(up);
    }
    return ids;
  };
  const needs = new Map<string, Set<string>>();
  for (const edge of edges.filter(e => byId.get(e.from.node)?.kind !== 'input')) {
    const [from, to] = [chain(edge.from.node), chain(edge.to.node)];
    const fork = from.findIndex((id, i) => id !== to[i]);
    if (fork >= 0 && to[fork]) {
      needs.set(to[fork], (needs.get(to[fork]) ?? new Set()).add(from[fork]));
    }
  }
  const ranks = new Map<string, number>();
  const rank = (id: string): number => {
    if (!ranks.has(id)) {
      ranks.set(id, 0);
      ranks.set(id, Math.max(0, ...[...needs.get(id) ?? []].map(before => rank(before) + 1)));
    }
    return ranks.get(id)!;
  };
  const isStep = (n: ViewerNode) => n.kind !== 'input' && n.kind !== 'output';
  const steps = (parent?: string): ViewerNode[] => nodes.filter(n => isStep(n) && n.parent === parent)
    .sort((a, b) => rank(a.id) - rank(b.id)).flatMap(n => [n, ...steps(n.id)]);
  return [...nodes.filter(n => n.kind === 'input'), ...steps(), ...nodes.filter(n => n.kind === 'output')];
}

function parameterNode(kind: 'input' | 'output', port: ViewerPort, path: string): ViewerNode {
  return {
    id: `${kind}:${port.name}`,
    kind,
    name: port.name,
    label: port.name,
    path,
    type: port.type,
    doc: port.doc,
    inputs: kind === 'output' ? [port] : [],
    outputs: kind === 'input' ? [port] : [],
    features: [],
    notes: [],
  };
}

function stepNode(step: StepConstruct, entry: any, parent: string | undefined): ViewerNode {
  const run = entry.run;
  const requirements: any[] = [...(run.requirements ?? []), ...(run.hints ?? [])];
  const requirement = (name: string) => requirements.find(r => String(r.class).endsWith(name));
  const isWorkflow = step instanceof Workflow;
  // A CloudService is a sub-workflow that stands for a single containerized service.
  const isService = isWorkflow && (step as any).service instanceof StepConstruct;

  const inputs: ViewerPort[] = (run.inputs ?? []).map((input: any) => {
    const port = inputPort(input);
    const wiring = (entry.in ?? []).find((i: any) => i.id === input.id);
    port.valueFrom = text(wiring?.valueFrom);
    port.pickValue = text(wiring?.pickValue);
    return port;
  });
  const node: ViewerNode = {
    id: parent ? `${parent}/${step.id}` : step.id,
    parent,
    kind: isService ? 'service' : isWorkflow ? 'workflow' : step.stepClass === StepClass.EXPRESSION_TOOL ? 'expression' : 'tool',
    name: step.id,
    label: step.label ?? step.id,
    path: step.path,
    doc: text(run.doc),
    inputs,
    outputs: (run.outputs ?? []).map(outputPort),
    when: text(entry.when),
    features: [],
    notes: [],
    cwl: yaml.dump({ ...entry, run: isWorkflow ? { ...run, steps: `(${run.steps.length} steps, shown in the diagram)` } : run },
      { noRefs: true, lineWidth: 100 }),
  };
  if (entry.scatter) {
    const over = Array.isArray(entry.scatter) ? entry.scatter : [entry.scatter];
    node.scatter = { over, method: text(entry.scatterMethod) };
  }

  // The card of a service shows the container that does the work.
  const inner = isService ? run.steps.find((s: any) => s.id === (step as any).service.id)?.run : undefined;
  if (inner) {
    node.label = step.label ?? inner.label ?? step.id;
  }
  const worker: any[] = inner ? [...(inner.requirements ?? []), ...(inner.hints ?? [])] : requirements;
  const find = (name: string) => worker.find(r => String(r.class).endsWith(name));
  if (!isWorkflow || inner) {
    node.image = text(find('DockerRequirement')?.dockerPull);
    const resources = find('ResourceRequirement') ?? {};
    node.cores = text(resources.coresMin ?? resources.coresMax);
    node.ram = text(resources.ramMin ?? resources.ramMax);
    node.disk = text(resources.tmpdirMin ?? resources.tmpdirMax);
    const cuda = find('CUDARequirement');
    node.gpu = cuda ? text(cuda.cudaDeviceCountMin ?? 1) : undefined;
    node.network = find('NetworkAccess') ? true : undefined;
  }
  if (!isWorkflow) {
    node.expression = text(run.expression);
    node.command = run.class === 'CommandLineTool' ? commandLine(run) : undefined;
    const env = requirement('EnvVarRequirement')?.envDef;
    if (env) {
      node.env = Array.isArray(env) ? Object.fromEntries(env.map((e: any) => [e.envName, String(e.envValue)])) : env;
    }
    const listing = requirement('InitialWorkDirRequirement')?.listing;
    node.staged = Array.isArray(listing) ? listing.map((l: any) => typeof l === 'string' ? l : [l.entryname, l.entry].filter(Boolean).join(' ← ')) : undefined;
  }

  const wired: any[] = entry.in ?? [];
  const feature = (used: any, name: string) => used && node.features.push(name);
  feature(node.scatter, 'scatter');
  feature(node.when, 'when');
  feature(wired.some(i => i.valueFrom), 'valueFrom');
  feature(wired.some(i => i.pickValue), 'pickValue');
  feature(wired.some(i => Array.isArray(i.source)), 'multiple sources');
  requirements.map(r => String(r.class).replace(/^.*[:#]/, '').replace(/Requirement$/, ''))
    .filter((name, i, all) => all.indexOf(name) === i).forEach(name => node.features.push(name));
  return node;
}

function inputPort(input: any): ViewerPort {
  return {
    name: input.id,
    type: typeName(input.type),
    doc: text(input.doc),
    from: [],
    default: input.default === undefined || input.default === null ? undefined : text(input.default.path ?? input.default),
    prefix: text(binding(input)?.prefix),
  };
}

function outputPort(output: any): ViewerPort {
  const glob = output.outputBinding?.glob;
  return { name: output.id, type: typeName(output.type), doc: text(output.doc), from: [], glob: text(Array.isArray(glob) ? glob.join(', ') : glob) };
}

function binding(input: any): any {
  return input.inputBinding ?? (Array.isArray(input.type) ? input.type : [input.type]).find((t: any) => t?.inputBinding)?.inputBinding;
}

/**
 * The command the tool runs, with `<name>` standing for the value of an input.
 * Arguments and inputs are ordered as CWL does: by position, arguments first.
 */
function commandLine(run: any): string[] {
  const base = Array.isArray(run.baseCommand) ? run.baseCommand : run.baseCommand ? [run.baseCommand] : [];
  const parts: { position: number; group: number; key: number | string; text: string }[] = [];
  (run.arguments ?? []).forEach((argument: any, i: number) => parts.push({
    position: argument.position ?? 0,
    group: 0,
    key: i,
    text: typeof argument === 'string' ? argument : [argument.prefix, argument.valueFrom].filter(Boolean).join(' '),
  }));
  for (const input of run.inputs ?? []) {
    const bound = binding(input);
    if (bound) {
      const flag = typeName(input.type).startsWith('boolean');
      parts.push({ position: bound.position ?? 0, group: 1, key: input.id, text: [bound.prefix, flag ? undefined : `<${input.id}>`].filter(Boolean).join(' ') });
    }
  }
  parts.sort((a, b) => a.position - b.position || a.group - b.group || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  const command = [...base.map(String), ...parts.map(p => p.text)].filter(Boolean);
  if (run.stdout) {
    command.push(`> ${run.stdout}`);
  }
  return command;
}

function notesFor(node: ViewerNode, nested: boolean): ViewerNote[] {
  const notes: ViewerNote[] = [];
  if (node.kind === 'tool') {
    if (!node.image) {
      notes.push({ level: 'warn', text: 'No container image: the command runs on the host.' });
    } else if (!/[@:][^/]+$/.test(node.image) || node.image.endsWith(':latest')) {
      notes.push({ level: 'warn', text: 'The container image has no fixed version.' });
    }
    if (!node.cores && !node.ram) {
      notes.push({ level: 'info', text: 'No CPU or memory requested: the engine applies its defaults.' });
    }
  }
  // An input that is neither bound nor read by an expression has no effect.
  if (node.kind === 'tool' && node.command) {
    const { inputs, cwl, command } = node;
    const mentioned = (name: string) => cwl!.includes(`inputs.${name}`) || cwl!.includes(`inputs["${name}"]`) || cwl!.includes(`inputs['${name}']`);
    inputs.filter(i => !command.some(c => c.includes(`<${i.name}>`)) && !i.prefix && !mentioned(i.name)).forEach(i =>
      notes.push({ level: 'warn', text: `Input "${i.name}" is not used: it has no prefix or position, and no expression reads it.` }));
  }
  const open = node.kind === 'input' || node.kind === 'output' ? [] : node.inputs
    .filter(i => i.from.length === 0 && i.default === undefined && !i.valueFrom && !i.type.endsWith('?'));
  if (open.length > 0) {
    notes.push({ level: 'info', text: `${nested ? 'Set by the parent step or at run time' : 'Set at run time'}: ${open.map(i => i.name).join(', ')}.` });
  }
  return notes;
}

function text(value: any): string | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}
