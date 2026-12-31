import type { ViewerEdge, ViewerModel, ViewerNode, ViewerPort } from './model';
import { inRunOrder } from './model';

/** One thing that is different in a step, as text; undefined where it is not set. */
export interface StepDifference {
  what: string;
  before?: string;
  after?: string;
}

export interface StepChange {
  change: 'added' | 'removed' | 'changed' | 'same';
  /** What is different in the step itself; empty unless it is `changed`. */
  differences: StepDifference[];
}

/** A value that is set differently: a default of a workflow input or of a step. */
export interface SettingChange {
  /** The step it belongs to; none for an input of the workflow. */
  step?: string;
  name: string;
  before?: string;
  after?: string;
}

/** Two versions of a workflow on one map. */
export interface Comparison {
  /** The steps and links of the later version, and what only the earlier one had. */
  model: ViewerModel;
  /** By the id of the step; sub-workflows too, which are `changed` when something inside them is. */
  steps: { [id: string]: StepChange };
  /** Values rather than structure: they differ between two runs of the same workflow. */
  settings: SettingChange[];
}

export interface CompareOptions {
  /** Environment variables whose value is different in every run, such as the folder of a job. */
  ignoreEnv?: string[];
}

const isStep = (node: ViewerNode) => node.kind !== 'input' && node.kind !== 'output';
const isGroup = (node: ViewerNode) => node.kind === 'workflow' || node.kind === 'service';

/**
 * Puts two versions of a workflow on one map and tells what became of each
 * step. Steps are matched by their id, so a renamed one counts as removed and
 * added. Texts that change nothing (labels, documentation) are left out, and
 * default values are listed apart, as settings.
 */
export function compareWorkflows(before: ViewerModel, after: ViewerModel, options: CompareOptions = {}): Comparison {
  const old = new Map(before.nodes.map(n => [n.id, n]));
  const now = new Map(after.nodes.map(n => [n.id, n]));
  const removed = before.nodes.filter(n => !now.has(n.id));
  const gone = new Set(removed.map(n => n.id));

  // A removed step keeps the links it had, unless the new order of the steps would make them go round.
  const edges: ViewerEdge[] = [...after.edges];
  const reaches = (from: string, to: string, seen = new Set<string>()): boolean => from === to || edges
    .filter(e => e.from.node === from && !seen.has(e.to.node))
    .some(e => { seen.add(e.to.node); return reaches(e.to.node, to, seen); });
  before.edges.filter(e => gone.has(e.from.node) || gone.has(e.to.node))
    .filter(e => [e.from.node, e.to.node].every(id => now.has(id) || gone.has(id)))
    .forEach(e => { if (!reaches(e.to.node, e.from.node)) { edges.push(e); } });
  const model: ViewerModel = { ...after, nodes: inRunOrder([...after.nodes, ...removed], edges), edges };

  const steps: { [id: string]: StepChange } = {};
  for (const node of model.nodes.filter(isStep)) {
    const [a, b] = [old.get(node.id), now.get(node.id)];
    const differences = a && b ? differencesOf(a, b, options) : [];
    steps[node.id] = { change: !a ? 'added' : !b ? 'removed' : differences.length > 0 ? 'changed' : 'same', differences };
  }
  // From the inside out: a sub-workflow is changed when one of its steps is.
  [...model.nodes].reverse().filter(isGroup).filter(n => steps[n.id].change === 'same').forEach(group => {
    if (model.nodes.some(n => n.id.startsWith(`${group.id}/`) && steps[n.id].change !== 'same')) {
      steps[group.id].change = 'changed';
    }
  });
  return { model, steps, settings: settingsOf(before, after) };
}

function differencesOf(before: ViewerNode, after: ViewerNode, options: CompareOptions): StepDifference[] {
  const found: StepDifference[] = [];
  const add = (what: string, a: string | undefined, b: string | undefined) => {
    if ((a ?? '') !== (b ?? '')) {
      found.push({ what, before: a || undefined, after: b || undefined });
    }
  };
  /** Values listed by name, of which only the different ones are shown. */
  const addEach = (what: string, a: Map<string, string>, b: Map<string, string>) =>
    [...new Set([...a.keys(), ...b.keys()])].filter(name => a.get(name) !== b.get(name)).forEach(name => add(`${what} ${name}`, a.get(name), b.get(name)));

  add('kind', before.kind, after.kind);
  // What a service runs is the difference of the step inside it.
  if (!isGroup(before) || !isGroup(after)) {
    add('image', before.image, after.image);
    add('cores', before.cores, after.cores);
    add('memory', before.ram, after.ram);
    add('disk', before.disk, after.disk);
    add('GPU', before.gpu, after.gpu);
    add('network', before.network ? 'yes' : undefined, after.network ? 'yes' : undefined);
  }
  add('command', before.command?.join(' '), after.command?.join(' '));
  add('expression', before.expression, after.expression);
  add('condition', before.when, after.when);
  add('runs once per', scatterOf(before), scatterOf(after));
  const env = (node: ViewerNode) => new Map(Object.entries(node.env ?? {}).filter(([name]) => !options.ignoreEnv?.includes(name)));
  addEach('variable', env(before), env(after));
  add('staged files', before.staged?.join('\n'), after.staged?.join('\n'));
  const ports = (list: ViewerPort[], of: (port: ViewerPort) => string | undefined) =>
    new Map(list.map(p => [p.name, of(p)] as [string, string | undefined]).filter((e): e is [string, string] => e[1] !== undefined));
  addEach('input', ports(before.inputs, p => p.type), ports(after.inputs, p => p.type));
  addEach('output', ports(before.outputs, p => p.type), ports(after.outputs, p => p.type));
  // Only for the ports both have: the others are listed already.
  const both = (list: ViewerPort[], other: ViewerPort[]) => list.filter(p => other.some(o => o.name === p.name));
  const source = (p: ViewerPort) => p.from.map(f => f.node.startsWith('input:') ? f.port : `${f.node}/${f.port}`).sort().join(', ') || undefined;
  addEach('source of', ports(both(before.inputs, after.inputs), source), ports(both(after.inputs, before.inputs), source));
  addEach('value of', ports(both(before.inputs, after.inputs), p => p.valueFrom), ports(both(after.inputs, before.inputs), p => p.valueFrom));
  return found;
}

function scatterOf(node: ViewerNode): string | undefined {
  return node.scatter ? node.scatter.over.join(', ') + (node.scatter.method ? ` (${node.scatter.method})` : '') : undefined;
}

function settingsOf(before: ViewerModel, after: ViewerModel): SettingChange[] {
  const defaults = (model: ViewerModel) => new Map(model.nodes.flatMap(node => (node.kind === 'input' ? node.outputs : node.kind === 'output' ? [] : node.inputs)
    .map(port => [`${node.id}\n${port.name}`, { step: node.kind === 'input' ? undefined : node.id, name: port.name, value: port.default }] as const)));
  const [a, b] = [defaults(before), defaults(after)];
  return [...new Set([...a.keys(), ...b.keys()])]
    .filter(key => a.get(key)?.value !== b.get(key)?.value)
    .map(key => {
      const { step, name } = (b.get(key) ?? a.get(key))!;
      return { step, name, before: a.get(key)?.value, after: b.get(key)?.value };
    });
}
