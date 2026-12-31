import * as yaml from 'js-yaml';
import type { Workflow } from '../Workflow';
import { normalizeCwl } from './cwl';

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
  /** Id of the tool or sub-workflow it runs, when it is not the id of the step. */
  run?: string;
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
  if (type === undefined) {
    return 'any';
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
 * Collects what the viewer shows about a WDK workflow. Everything comes from
 * the generated CWL, so the page documents what actually runs.
 */
export function buildViewerModel(root: Workflow): ViewerModel {
  const model = readCwl(root.toMap(), root.path);
  // An output can be called differently in the code than in the CWL.
  root.outputs.forEach(output => {
    const node = model.nodes.find(n => n.id === `output:${output.id}`);
    if (node) {
      node.path = output.path;
    }
  });
  return model;
}

/**
 * Collects what the viewer shows about a CWL workflow, whoever wrote it.
 *
 * @param document the parsed CWL file
 * @param path where the workflow is defined, shown in front of the path of each step
 */
export function readCwl(document: any, path?: string): ViewerModel {
  const root = normalizeCwl(document);
  if (root.class !== 'Workflow') {
    throw new Error(`Only a CWL workflow can be drawn, and this is a ${root.class}.`);
  }
  const base = path ?? root.id ?? 'main';
  const nodes: ViewerNode[] = [];
  /** Where each value can be read inside a workflow: by the name a source uses. */
  type Scope = Map<string, { node: ViewerNode; port: ViewerPort }>;
  const links: { node: ViewerNode; port: ViewerPort; scope: Scope; sources: string[] }[] = [];
  const sourcesOf = (value: any): string[] => value === undefined || value === null ? [] : [value].flat();
  const link = (node: ViewerNode, port: ViewerPort, scope: Scope, value: any) =>
    links.push({ node, port, scope, sources: sourcesOf(value) });
  const top: Scope = new Map();

  for (const input of root.inputs) {
    const port = inputPort(input);
    const node = parameterNode('input', port, `${base}/${port.name}`);
    nodes.push(node);
    top.set(port.name, { node, port });
  }

  /** What a value read inside a sub-workflow stands for outside of it. */
  const outer = new Map<ViewerPort, { scope: Scope; sources: string[] }>();
  const addSteps = (workflow: any, scope: Scope, parent?: string) => {
    for (const entry of workflow.steps) {
      const node = stepNode(entry, parent, base);
      nodes.push(node);
      node.outputs.forEach(port => scope.set(`${node.name}/${port.name}`, { node, port }));
      for (const port of node.inputs) {
        const wired = entry.in.find((i: any) => i.id === port.name);
        link(node, port, scope, wired?.source);
        outer.set(port, { scope, sources: sourcesOf(wired?.source) });
      }
      if (entry.run.class === 'Workflow') {
        const inner: Scope = new Map(node.inputs.map(port => [port.name, { node, port }]));
        addSteps(entry.run, inner, node.id);
        for (const port of node.outputs) {
          const output = entry.run.outputs.find((o: any) => o.id === port.name);
          link(node, port, inner, output.outputSource);
          outer.set(port, { scope: inner, sources: sourcesOf(output.outputSource) });
        }
      }
    }
  };
  addSteps(root, top);

  for (const output of root.outputs) {
    const port = outputPort(output);
    const node = parameterNode('output', port, `${base}/${port.name}`);
    nodes.push(node);
    link(node, port, top, output.outputSource);
  }

  // Follow the links through sub-workflow parameters to where each value starts.
  const origins = (scope: Scope, sources: string[], seen: Set<ViewerPort>): PortRef[] => {
    const found: PortRef[] = [];
    for (const name of sources) {
      const source = scope.get(name);
      if (!source || seen.has(source.port)) {
        continue;
      }
      seen.add(source.port);
      const further = isGroup(source.node) ? outer.get(source.port) : undefined;
      const refs = further ? origins(further.scope, further.sources, seen) : [{ node: source.node.id, port: source.port.name }];
      refs.filter(r => !found.some(f => f.node === r.node && f.port === r.port)).forEach(r => found.push(r));
    }
    return found;
  };
  const edges: ViewerEdge[] = [];
  for (const { node, port, scope, sources } of links) {
    port.from = origins(scope, sources, new Set([port]));
    if (!isGroup(node)) {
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

  const id = root.id ?? 'main';
  return { id, label: root.label ?? id, cwlVersion: String(root.cwlVersion ?? 'v1.2'), nodes: inRunOrder(nodes, edges), edges };
}

function isGroup(node: ViewerNode): boolean {
  return node.kind === 'workflow' || node.kind === 'service';
}

/** Lists the steps of each workflow in the order the data flows, not in the order they were written. */
export function inRunOrder(nodes: ViewerNode[], edges: ViewerEdge[]): ViewerNode[] {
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

/** A sub-workflow that stands for one containerized service: a single tool, and expressions that prepare its values. */
function serviceTool(run: any): any {
  const tools = run.steps.filter((s: any) => s.run.class !== 'ExpressionTool');
  return tools.length === 1 && run.steps.length > 1 && tools[0].run.class === 'CommandLineTool' ? tools[0].run : undefined;
}

function stepNode(entry: any, parent: string | undefined, base: string): ViewerNode {
  // A tool in another file: only its name and links are known.
  const elsewhere = typeof entry.run === 'string';
  const run = elsewhere ? { inputs: entry.in.map((i: any) => ({ id: i.id })), outputs: entry.out.map((id: string) => ({ id })) } : entry.run;
  const requirements: any[] = [...(run.requirements ?? []), ...(run.hints ?? [])];
  const requirement = (name: string) => requirements.find(r => String(r.class).endsWith(name));
  const isWorkflow = run.class === 'Workflow';
  const inner = isWorkflow ? serviceTool(run) : undefined;
  const id = parent ? `${parent}/${entry.id}` : entry.id;

  const inputs: ViewerPort[] = (run.inputs ?? []).map((input: any) => {
    const port = inputPort(input);
    const wiring = entry.in.find((i: any) => i.id === input.id);
    port.valueFrom = text(wiring?.valueFrom);
    port.pickValue = text(wiring?.pickValue);
    return port;
  });
  const node: ViewerNode = {
    id,
    parent,
    kind: inner ? 'service' : isWorkflow ? 'workflow' : run.class === 'ExpressionTool' ? 'expression' : 'tool',
    name: entry.id,
    // The card of a service shows the container that does the work.
    label: run.label ?? inner?.label ?? entry.label ?? entry.id,
    path: `${base}/${id}`,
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

  if (run.id && run.id !== entry.id) {
    node.run = run.id;
  }
  if (elsewhere) {
    node.notes.push({ level: 'info', text: `The tool is in another file: ${entry.run}.` });
    return node;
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

  const wired: any[] = entry.in;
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
  if (node.kind === 'tool' && node.command) {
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
