/**
 * Brings a CWL document into the one form the rest of the viewer reads: lists
 * instead of maps, short ids, sub-workflows and tools in place, and sources
 * written as `input` or `step/output`.
 *
 * CWL allows several ways to write the same thing (see "Map types" and
 * "Identifiers" in the specification). Documents exported by the WDK are
 * already in this form and come back unchanged.
 *
 * Tools in other files are not fetched: `run` stays the reference it was.
 */
export function normalizeCwl(document: any): any {
  const graph: any[] | undefined = document?.$graph;
  const inGraph = new Map<string, any>((graph ?? []).map(entry => [bare(entry.id), entry]));
  const main = graph
    ? inGraph.get('main') ?? graph.find(entry => entry.class === 'Workflow') ?? graph[0]
    : document;
  if (!main?.class) {
    throw new Error('This is not a CWL document: it has no class.');
  }
  // A process may run another one several times, but never itself.
  const normalize = (process: any, inside: any[]): any => {
    if (inside.includes(process)) {
      throw new Error(`The CWL process "${bare(process.id)}" runs itself.`);
    }
    const result = {
      ...process,
      inputs: list(process.inputs, 'type').map(i => ({ ...i, id: last(i.id) })),
      outputs: list(process.outputs, 'type').map(o => ({ ...o, id: last(o.id) })),
    };
    if (process.id !== undefined) {
      result.id = last(process.id);
    }
    for (const field of ['requirements', 'hints']) {
      if (process[field]) {
        result[field] = list(process[field], undefined, 'class');
      }
    }
    if (process.class !== 'Workflow') {
      return result;
    }
    const entries = list(process.steps);
    const stepIds = new Set(entries.map(s => last(s.id)));
    const source = (ref: any): any => {
      if (Array.isArray(ref)) {
        return ref.map(source);
      }
      if (typeof ref !== 'string') {
        return ref;
      }
      // `#main/step/output`, `file.cwl#step/output` and `step/output` are the same source.
      const parts = bare(ref).split('/');
      return stepIds.has(parts[parts.length - 2]) ? parts.slice(-2).join('/') : parts[parts.length - 1];
    };
    result.outputs = list(process.outputs, 'type').map(o => ({ ...o, id: last(o.id), ...o.outputSource && { outputSource: source(o.outputSource) } }));
    result.steps = entries.map(step => {
      const run = typeof step.run === 'string' ? inGraph.get(bare(step.run)) ?? step.run : step.run;
      const entry = {
        ...step,
        id: last(step.id),
        in: list(step.in, 'source').map(i => ({ ...i, id: last(i.id), ...i.source && { source: source(i.source) } })),
        out: (step.out ?? []).map((o: any) => last(typeof o === 'string' ? o : o.id)),
        run: typeof run === 'string' ? run : normalize(run, [...inside, process]),
      };
      if (step.scatter) {
        entry.scatter = Array.isArray(step.scatter) ? step.scatter.map(last) : last(step.scatter);
      }
      return entry;
    });
    return result;
  };
  const result = normalize(main, []);
  return graph && result.cwlVersion === undefined ? { ...result, cwlVersion: document.cwlVersion } : result;
}

/** A field that is a list, or a map from each entry's id to the entry or to its most important value. */
function list(value: any, predicate?: string, key = 'id'): any[] {
  if (!value) {
    return [];
  }
  if (Array.isArray(value)) {
    return value;
  }
  return Object.entries<any>(value).map(([id, entry]) =>
    entry !== null && typeof entry === 'object' && !Array.isArray(entry) && !(predicate === 'type' && isSchema(entry))
      ? { [key]: id, ...entry }
      : { [key]: id, ...predicate && entry !== null && { [predicate]: entry } });
}

/** `{ type: array, items: File }` given directly as the type of a parameter. */
function isSchema(entry: any): boolean {
  return ['array', 'enum', 'record'].includes(entry.type) && (entry.items || entry.symbols || entry.fields) !== undefined;
}

/** An id without the document it is in: `file.cwl#main/step` is `main/step`. */
export function bare(id: any): string {
  return String(id ?? '').replace(/^.*#/, '');
}

export function last(id: any): string {
  return bare(id).split('/').pop()!;
}
