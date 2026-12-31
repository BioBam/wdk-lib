import type { createMetro } from './metro';
import type { ViewerModel, ViewerNode } from './model';

/** What the metro map shows about a step: how it went in a run, how it compares, or what became of it. */
export interface StepRun {
  /**
   * How it went in one run: `unknown` when the run left no trace of the step.
   * Between two versions of the workflow: `added`, `removed`, `changed` or `same`.
   * Over many runs: `level`, colored by its `level`.
   */
  state: 'done' | 'failed' | 'running' | 'waiting' | 'skipped' | 'unknown' | 'added' | 'removed' | 'changed' | 'same' | 'level';
  /** From 0 (little) to 4 (much), for the state `level`. */
  level?: number;
  /** Written under the name of the station, e.g. how long it took. */
  note?: string;
}

/** The files a run had for one input or output of the workflow. */
export interface RunFiles {
  count: number;
  /** All of them together; left out when it is not known. */
  bytes?: number;
}

/** What the diagram currently shows. */
export interface ViewState {
  /** Ids of the sub-workflows drawn open. */
  expanded: string[];
  /** Draw every workflow input and output on its own instead of combining those that go together. */
  split: boolean;
  /** Name the outputs that travel along each connection. */
  labels: boolean;
  /** Draw the steps from top to bottom instead of left to right. */
  vertical: boolean;
  /** Draw a metro map instead of cards. */
  metro: boolean;
  /** On the metro map, also draw direct links between stations that a line already joins. */
  shortcuts: boolean;
  /** What to show about each step on the metro map, by its id. */
  run?: { [id: string]: StepRun };
  /** The files of a run to show below the inputs and outputs of the metro map, by their id. */
  files?: { [id: string]: RunFiles };
}

/** What one connection of the diagram stands for. */
export interface Link {
  id: string;
  from: string;
  to: string;
  names: string[];
  data: boolean;
  starts: string[];
  ends: string[];
}

export interface MetroLine {
  name: string;
  color: string;
  /** Ids of the stations it calls at. */
  stops: string[];
}

export interface Drawing {
  width: number;
  height: number;
  body: string;
  /** Cards that stand for several inputs or outputs. */
  combined: ViewerNode[];
  links: Link[];
  /** Lines of the metro map; none for cards. */
  lines: MetroLine[];
  /** How many direct links the metro map leaves out. */
  shortcuts: number;
}

export interface Renderer {
  icons: { [name: string]: string };
  css: string;
  light: string;
  dark: string;
  escape(text: any): string;
  icon(name: string, size: number): string;
  iconOf(node: ViewerNode): string;
  isData(type?: string): boolean;
  shortImage(image: string): string;
  resources(node: ViewerNode): string;
  initialState(model: ViewerModel): ViewState;
  /** The diagram as SVG elements plus its size. */
  draw(model: ViewerModel, state: ViewState): Drawing;
}

/**
 * Lays out and draws a workflow as SVG.
 *
 * The page embeds this function through its source text, so it must not refer
 * to anything outside its own body.
 *
 * @param ElkWorker places the cards; without it only metro maps can be drawn
 */
export function createRenderer(ElkWorker: any, metroMap: typeof createMetro): Renderer {
  const worker = ElkWorker ? new ElkWorker() : {};
  let reply: any;
  worker.onmessage = (event: any) => { reply = event.data; };
  const elk = (message: any) => {
    if (!ElkWorker) {
      throw new Error('Cards need the ELK layout engine; only metro maps can be drawn without it.');
    }
    reply = undefined;
    // Straight to the dispatcher: `postMessage` would answer asynchronously.
    worker.dispatcher.saveDispatch({ data: message });
    if (reply?.error) {
      throw new Error(`Diagram layout failed: ${reply.error.message ?? reply.error}`);
    }
    return reply?.data;
  };
  if (ElkWorker) {
    elk({ id: 0, cmd: 'register', algorithms: ['layered'] });
  }

  // 24x24 line icons.
  const icons: { [name: string]: string } = {
    tool: '<path d="M5 7l5 5-5 5M12.5 17H19"/>',
    service: '<path d="M7 18.5a4 4 0 0 1-.6-7.95 5.6 5.6 0 0 1 10.9-1.1A4.6 4.6 0 0 1 17.4 18.5z"/>',
    expression: '<path d="M9 4.5c-2.5 0-2.5 1.6-2.5 3.6S6.5 12 4.5 12c2 0 2 1.9 2 3.9s0 3.6 2.5 3.6M15 4.5c2.5 0 2.5 1.6 2.5 3.6S17.5 12 19.5 12c-2 0-2 1.9-2 3.9s0 3.6-2.5 3.6"/>',
    workflow: '<rect x="3.5" y="4" width="6.5" height="6" rx="1.5"/><rect x="14" y="14" width="6.5" height="6" rx="1.5"/><path d="M6.75 10v4.5a2.5 2.5 0 0 0 2.5 2.5H14"/>',
    file: '<path d="M7 3.5h6.5L18 8v12.5H7zM13.5 3.5V8H18"/>',
    folder: '<path d="M3.5 6.5h6l2 2.5h9v10h-17z"/>',
    value: '<path d="M5 7h14M5 12h14M5 17h8"/>',
    sliders: '<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',
    scatter: '<path d="M4 12h5M9 12l6-6h5M9 12h11M9 12l6 6h5"/>',
    when: '<path d="M12 3.5l8.5 8.5-8.5 8.5L3.5 12zM12 8.5v4M12 15.3v.2"/>',
    cpu: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/>',
    box: '<path d="M12 3.5l8 4.3v8.4l-8 4.3-8-4.3V7.8zM4 7.8l8 4.3 8-4.3M12 12.1v8.4"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17"/>',
    warn: '<path d="M12 4l9 16H3zM12 10v4.5M12 17.2v.2"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    theme: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor"/>',
    turn: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M14.5 5.5h2a2.5 2.5 0 0 1 2.5 2.5v2M17 8.5l2 2 2-2"/>',
    fit: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    download: '<path d="M12 4v11M7.5 11l4.5 4.5L16.5 11M4.5 19.5h15"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
  };

  const css = `
.wdk{font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
.wdk text{fill:var(--ink)}
.wdk .sub{fill:var(--muted)}
.wdk .ico{fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.wdk .tile{color:#fff}
.wdk .card{fill:var(--card);stroke:var(--line);stroke-width:1}
.wdk .main{filter:drop-shadow(0 1px 2px rgba(16,24,40,.08))}
.wdk .maybe .main{stroke:var(--ink-2);stroke-dasharray:5 4}
.wdk .group>.card{fill:var(--group);stroke:var(--group-line);filter:none}
.wdk .group.maybe>.main{stroke:var(--ink-2)}
.wdk .item rect{fill:transparent}
.wdk .strip{fill:var(--group)}
.wdk .pill{fill:var(--chip)}
.wdk .chip{fill:var(--ink-2)}
.wdk .chip-ico{color:var(--ink-2)}
.wdk .toggle rect{fill:var(--card);stroke:var(--line)}
.wdk .toggle{color:var(--ink-2)}
.wdk .edge path{fill:none;stroke:var(--edge);stroke-width:1.6}
.wdk .edge.soft path{stroke:var(--edge-soft);stroke-width:1.2}
.wdk .edge .tip{fill:var(--edge);stroke:none}
.wdk .edge.soft .tip{fill:var(--edge-soft)}
.wdk .edge .hit{stroke:transparent;stroke-width:12}
.wdk .rail .line{stroke-width:5}
.wdk .rail .other{stroke:var(--edge-soft);stroke-width:2.5}
.wdk .area{fill:transparent}
.wdk .station .main{fill:var(--card);stroke:var(--ink);stroke-width:2.2}
.wdk .station.workflow .main{stroke:#7d3fe6;stroke-width:3}
.wdk .station.maybe .main{stroke-dasharray:3.5 2.5}
.wdk .station .ring{fill:var(--card);stroke:var(--ink-2);stroke-width:1.2}
.wdk .station.run .main{stroke-dasharray:none;stroke:var(--ink)}
.wdk .station.workflow.run .main{stroke:#7d3fe6}
.wdk .station.run .ring{fill:var(--card)}
.wdk .station.done .main{fill:#2da44e}
.wdk .station.failed .main{fill:#d1242f}
.wdk .station.running .main{fill:#0a7bd1}
.wdk .station.added .main{fill:#2da44e}
.wdk .station.removed .main{fill:var(--card);stroke:#d1242f;stroke-dasharray:3 2}
.wdk .station.changed .main{fill:#e0a100}
.wdk .station.removed .stop{fill:#d1242f;text-decoration:line-through}
.wdk .station.removed .sub{text-decoration:none}
.wdk .station.same .stop{fill:var(--muted);font-weight:400}
.wdk .station.level-0 .main{fill:#fdebd3}
.wdk .station.level-1 .main{fill:#fbc583}
.wdk .station.level-2 .main{fill:#f28e3c}
.wdk .station.level-3 .main{fill:#cf5510}
.wdk .station.level-4 .main{fill:#7f2704}
.wdk .station.running .main{animation:wdk-pulse 1.4s ease-in-out infinite}
.wdk .station.failed .sub{fill:#d1242f;font-weight:600}
.wdk .station.waiting .main,.wdk .station.skipped .main,.wdk .station.unknown .main{stroke:var(--edge);stroke-width:1.6}
.wdk .station.skipped .main{stroke-dasharray:3.5 2.5}
.wdk .station.waiting .stop,.wdk .station.skipped .stop,.wdk .station.unknown .stop{fill:var(--muted);font-weight:400}
.wdk .mark{fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round}
.wdk .rail.off .line{opacity:.25}
@keyframes wdk-pulse{50%{fill-opacity:.35}}
@media (prefers-reduced-motion:reduce){.wdk .station.running .main{animation:none}}
.wdk .stop{paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round}
.wdk .depot .main{filter:none}
.wdk .name{fill:var(--muted);paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round}
.wdk .in-group .name{stroke:var(--group)}
`;
  const light = '--bg:#fbfcfd;--card:#fff;--group:#f5f7fa;--group-line:#cfd6e0;--line:#dde2ea;--ink:#16191f;--ink-2:#475467;--muted:#697586;--chip:#eef1f5;--edge:#7d8998;--edge-soft:#c3cad4;--accent:#0972d3;--accent-bg:#e9f3fe;--warn:#b45309;--warn-bg:#fef6e7;--dot:#e3e7ed;--code:#f5f7fa';
  const dark = '--bg:#0f141a;--card:#1b232d;--group:#151c24;--group-line:#3a4656;--line:#313d4b;--ink:#e9edf2;--ink-2:#b6c0cd;--muted:#8c99a8;--chip:#26303c;--edge:#8593a3;--edge-soft:#4a5767;--accent:#4aa3ff;--accent-bg:#12304d;--warn:#f0b35a;--warn-bg:#33270f;--dot:#1d2530;--code:#141a21';

  const TILES: { [kind: string]: [string, string] } = {
    tool: ['#f58536', '#d45b07'],
    service: ['#f58536', '#d45b07'],
    expression: ['#ee3b8c', '#b0084d'],
    workflow: ['#9a63ff', '#6a2fd6'],
    input: ['#3f8cff', '#1d5fd0'],
    output: ['#6cae3e', '#3f8624'],
  };
  const PARAMETERS = 'input:*';

  const escape = (value: any) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const icon = (name: string, size: number) =>
    `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
  const isData = (type?: string) => /File|Directory/.test(type ?? '');
  const iconOf = (node: ViewerNode) => node.kind !== 'input' && node.kind !== 'output' ? node.kind
    : node.id === PARAMETERS ? 'sliders' : /Directory/.test(node.type ?? '') ? 'folder' : isData(node.type) ? 'file' : 'value';
  const shortImage = (image: string) => {
    const name = image.split('/').pop()!;
    return name.replace(/@sha256:([0-9a-f]{8})[0-9a-f]*/, '@$1').replace(/--[^:@]*$/, '');
  };
  const resources = (node: ViewerNode) => {
    const amount = (value: string, unit: string) => /^[\d.]+$/.test(value) ? `${value} ${unit}` : `dynamic ${unit}`;
    const memory = (value: string) => {
      const mib = Number(value);
      return Number.isNaN(mib) ? 'dynamic memory' : mib < 1000 ? `${mib} MiB` : `${Number((mib / 1024).toFixed(1))} GiB`;
    };
    return [node.cores && amount(node.cores, 'CPU'), node.gpu && amount(node.gpu, 'GPU'), node.ram && memory(node.ram)].filter(Boolean).join(' · ');
  };

  // Text is measured from average glyph widths: there is no DOM when the SVG is written to disk.
  const measure = (value: string, size: number, bold = false) => {
    let width = 0;
    for (const c of value) {
      width += /[iljtfrI.,:;|!'()[\] ]/.test(c) ? 0.32 : /[mwMW@]/.test(c) ? 0.88 : /[A-Z]/.test(c) ? 0.68 : 0.565;
    }
    return width * size * (bold ? 1.05 : 1);
  };
  const clip = (value: string, room: number, size: number, bold = false) => {
    if (measure(value, size, bold) <= room) {
      return value;
    }
    let end = value.length;
    while (end > 1 && measure(value.slice(0, end) + '…', size, bold) > room) {
      end--;
    }
    return value.slice(0, end) + '…';
  };

  const initialState = (model: ViewerModel): ViewState => {
    // Services stay closed, since their card already tells what they run. Other
    // sub-workflows open unless that would make the first view crowded.
    const steps = model.nodes.filter(n => n.kind !== 'input' && n.kind !== 'output');
    const open = steps.filter(n => n.kind === 'workflow');
    return { expanded: steps.length <= 24 ? open.map(n => n.id) : [], split: false, labels: true, vertical: false, metro: false, shortcuts: false };
  };

  /** Nodes and connections left once closed sub-workflows hide what they contain. */
  const visible = (model: ViewerModel, state: ViewState) => {
    const byId = new Map(model.nodes.map(n => [n.id, n]));
    const shownAs = (id: string) => {
      let shown = id;
      for (let up = byId.get(id)?.parent; up; up = byId.get(up)!.parent) {
        if (!state.expanded.includes(up)) {
          shown = up;
        }
      }
      return shown;
    };
    const combined: ViewerNode[] = [];
    const combine = (id: string, kind: 'input' | 'output', label: string, members: ViewerNode[]) =>
      combined.push({ id, kind, name: label, label, path: '', type: members[0].type, inputs: [], outputs: [], features: [], notes: [], members });
    if (!state.split) {
      const scalars = model.nodes.filter(n => n.kind === 'input' && !isData(n.type));
      if (scalars.length > 1) {
        combine(PARAMETERS, 'input', `${scalars.length} parameters`, scalars);
      }
      // Files that all come from, or go to, the same steps share one card.
      for (const kind of ['input', 'output'] as const) {
        const together = new Map<string, ViewerNode[]>();
        for (const n of model.nodes.filter(x => x.kind === kind && !scalars.includes(x))) {
          const others = model.edges.filter(e => (kind === 'input' ? e.from : e.to).node === n.id).map(e => shownAs((kind === 'input' ? e.to : e.from).node));
          const key = [...new Set(others)].sort().join(' ');
          together.set(key, [...together.get(key) ?? [], n]);
        }
        [...together.values()].filter(members => members.length > 2).forEach(members =>
          combine(`${kind}:*${members[0].name}`, kind, `${members.length} ${kind}s`, members));
      }
    }
    const cardOf = (id: string) => combined.find(c => c.members!.some(m => m.id === id))?.id ?? shownAs(id);
    const nodes = [
      ...combined.filter(c => c.kind === 'input'),
      ...model.nodes.filter(n => cardOf(n.id) === n.id),
      ...combined.filter(c => c.kind === 'output'),
    ];
    const links = new Map<string, Link>();
    for (const edge of model.edges) {
      const [from, to] = [cardOf(edge.from.node), cardOf(edge.to.node)];
      if (from === to || to.startsWith(`${from}/`) || from.startsWith(`${to}/`)) {
        continue;
      }
      const id = `${from}>${to}`;
      const link = links.get(id) ?? { id, from, to, names: [], data: false, starts: [], ends: [] };
      links.set(id, link);
      link.data = link.data || isData(edge.type);
      link.starts.push(edge.from.node);
      link.ends.push(edge.to.node);
      if (!link.names.includes(edge.from.port)) {
        link.names.push(edge.from.port);
      }
    }
    return { nodes, links: [...links.values()], combined };
  };

  const chipsOf = (node: ViewerNode) => {
    const chips: { icon: string; text: string }[] = [];
    if (node.scatter) {
      const { over } = node.scatter;
      chips.push({ icon: 'scatter', text: over.length > 1 ? `each item of ${over.length} inputs` : `each ${over[0].split('.').pop()}` });
    }
    if (node.when) {
      chips.push({ icon: 'when', text: 'conditional' });
    }
    const size = resources(node);
    if (size) {
      chips.push({ icon: 'cpu', text: size });
    }
    return chips.map(c => ({ ...c, text: clip(c.text, 170, 10.5), width: 0 })).map(c => ({ ...c, width: measure(c.text, 10.5) + 28 }));
  };
  const subtitle = (node: ViewerNode, childCount: number) => {
    if (node.kind === 'input' || node.kind === 'output') {
      return node.id === PARAMETERS ? 'strings, numbers and flags' : node.members ? 'files and folders' : node.type ?? '';
    }
    return node.image ? shortImage(node.image)
      : node.kind === 'expression' ? 'JavaScript expression'
        : node.kind === 'workflow' ? `${childCount} step${childCount === 1 ? '' : 's'}`
          : node.command?.[0] ?? node.name;
  };

  const drawCards = (model: ViewerModel, state: ViewState): Drawing => {
    const { nodes, links, combined } = visible(model, state);
    const childrenOf = (id?: string) => nodes.filter(n => n.parent === id);
    const stepsIn = (id: string) => model.nodes.filter(n => n.parent === id).length;
    const isOpen = (n: ViewerNode) => (n.kind === 'workflow' || n.kind === 'service') && state.expanded.includes(n.id);
    const isSmall = (n: ViewerNode) => n.kind === 'input' || n.kind === 'output';

    const rowsOf = (n: ViewerNode) => n.id === PARAMETERS ? [] : n.members ?? [];

    const size = (n: ViewerNode) => {
      const chips = chipsOf(n);
      const toggle = n.kind === 'workflow' || n.kind === 'service' ? 26 : 0;
      const textWidth = Math.max(measure(n.label, 13, true), measure(subtitle(n, stepsIn(n.id)), 11));
      if (rowsOf(n).length > 0) {
        const widest = Math.max(...rowsOf(n).map(m => measure(m.label, 11.5) + measure(m.type ?? '', 10.5) + 38));
        return { width: Math.round(Math.min(300, Math.max(150, widest, textWidth + 58))), height: 52 + rowsOf(n).length * 22 };
      }
      if (isSmall(n)) {
        return { width: Math.round(Math.min(230, Math.max(120, textWidth + 58))), height: 46 };
      }
      const chipWidth = chips.reduce((sum, c) => sum + c.width + 6, 18);
      return { width: Math.round(Math.min(320, Math.max(190, textWidth + 74 + toggle, chipWidth))), height: chips.length > 0 ? 92 : 62 };
    };

    const toElk = (n: ViewerNode): any => isOpen(n) ? {
      id: n.id,
      children: childrenOf(n.id).map(toElk),
      layoutOptions: {
        'elk.padding': '[top=62,left=24,bottom=24,right=24]',
        'elk.nodeSize.constraints': 'MINIMUM_SIZE',
        'elk.nodeSize.minimum': `(${Math.round(measure(n.label, 13, true) + chipsOf(n).reduce((sum, c) => sum + c.width + 6, 0) + 110)}, 100)`,
      },
    } : {
      id: n.id,
      ...size(n),
      layoutOptions: n.kind === 'output' ? { 'elk.layered.layering.layerConstraint': 'LAST' } : n.kind === 'input' ? { 'elk.layered.layering.layerConstraint': 'FIRST' } : {},
    };
    const labelOf = (link: Link) => {
      const source = nodes.find(n => n.id === link.from)!;
      const target = nodes.find(n => n.id === link.to)!;
      if (!state.labels || source.kind === 'input' || target.members || (target.kind === 'output' && link.names.length === 1 && link.names[0] === target.name)) {
        return '';
      }
      return link.names.length > 1 ? `${link.names.length} outputs` : clip(link.names[0].split('.').pop()!, 130, 10.5);
    };
    const laid = elk({
      id: 1,
      cmd: 'layout',
      layoutOptions: {},
      options: {},
      graph: {
        id: 'root',
        layoutOptions: {
          'elk.algorithm': 'layered',
          'elk.direction': state.vertical ? 'DOWN' : 'RIGHT',
          'elk.hierarchyHandling': 'INCLUDE_CHILDREN',
          'elk.edgeRouting': 'ORTHOGONAL',
          'elk.json.shapeCoords': 'ROOT',
          'elk.json.edgeCoords': 'ROOT',
          'elk.layered.mergeEdges': 'true',
          'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
          'elk.layered.spacing.nodeNodeBetweenLayers': '46',
          'elk.layered.spacing.edgeNodeBetweenLayers': '20',
          'elk.layered.spacing.edgeEdgeBetweenLayers': '14',
          'elk.spacing.nodeNode': '28',
          'elk.spacing.edgeNode': '20',
          'elk.spacing.edgeEdge': '14',
          'elk.spacing.componentComponent': '40',
          'elk.padding': '[top=28,left=28,bottom=28,right=28]',
        },
        children: childrenOf().map(toElk),
        edges: links.map(l => {
          const name = labelOf(l);
          return {
            id: l.id,
            sources: [l.from],
            targets: [l.to],
            labels: name ? [{ text: name, width: measure(name, 10.5) + 8, height: 16 }] : [],
          };
        }),
      },
    });

    const boxes = new Map<string, any>();
    const collect = (box: any) => (box.children ?? []).forEach((child: any) => { boxes.set(child.id, child); collect(child); });
    collect(laid);

    const chipRow = (n: ViewerNode, x: number, y: number, room: number) => {
      let at = x;
      return chipsOf(n).filter(c => { const fits = at + c.width <= x + room; at += c.width + 6; return fits; }).reduce((state2, c) => {
        const piece = `<rect class="pill" x="${state2.at}" y="${y}" width="${c.width}" height="20" rx="6"/>` +
          `<g class="chip-ico" transform="translate(${state2.at + 6} ${y + 4})">${icon(c.icon, 12)}</g>` +
          `<text class="chip" x="${state2.at + 21}" y="${y + 14}" font-size="10.5">${escape(c.text)}</text>`;
        return { at: state2.at + c.width + 6, out: state2.out + piece };
      }, { at: x, out: '' }).out;
    };
    const tile = (n: ViewerNode, x: number, y: number, side: number) =>
      `<rect x="${x}" y="${y}" width="${side}" height="${side}" rx="${side / 4.5}" fill="url(#wdk-${n.kind})"/>` +
      `<g class="tile" transform="translate(${x + side * 0.18} ${y + side * 0.18})">${icon(iconOf(n), side * 0.64)}</g>`;
    const toggle = (n: ViewerNode, x: number, y: number) =>
      `<g class="toggle" data-toggle="${escape(n.id)}" transform="translate(${x} ${y})"><rect width="20" height="20" rx="6"/>` +
      `<g transform="translate(4 4)">${icon(isOpen(n) ? 'minus' : 'plus', 12)}</g></g>`;
    const frame = (n: ViewerNode, box: any, radius: number) => {
      const card = (d: number, name: string) => `<rect class="card${name}" x="${d}" y="${d}" width="${box.width}" height="${box.height}" rx="${radius}"/>`;
      // A scattered step runs many times: draw it as a stack.
      return (n.scatter ? card(8, '') + card(4, '') : '') + card(0, ' main');
    };

    const drawNode = (n: ViewerNode, part?: 'title') => {
      const box = boxes.get(n.id);
      const open = isOpen(n);
      const classes = ['node', n.kind, open ? 'group' : '', n.when ? 'maybe' : ''].filter(Boolean).join(' ');
      let inside: string;
      if (open) {
        const titleWidth = Math.min(measure(n.label, 13, true), box.width - 100);
        const chipsWidth = chipsOf(n).reduce((sum, c) => sum + c.width + 6, 0);
        // The opaque strip keeps the title readable where a connection enters from above.
        const title = `<rect class="strip" x="10" y="10" width="${Math.min(titleWidth + chipsWidth + 62, box.width - 50)}" height="36" rx="8"/>` +
          tile(n, 14, 14, 28) +
          `<text x="52" y="33" font-size="13" font-weight="600">${escape(clip(n.label, box.width - 100, 13, true))}</text>` +
          chipRow(n, 64 + titleWidth, 18, box.width - titleWidth - 104) + toggle(n, box.width - 32, 16);
        if (part === 'title') {
          return `<g class="title" data-id="${escape(n.id)}" transform="translate(${box.x} ${box.y})">${title}</g>`;
        }
        inside = frame(n, box, 14);
      } else if (isSmall(n)) {
        const room = box.width - 50;
        inside = frame(n, box, 10) + tile(n, 8, 9, 28) +
          `<text x="44" y="20.5" font-size="12" font-weight="600">${escape(clip(n.label, room, 12, true))}</text>` +
          `<text class="sub" x="44" y="35" font-size="10.5">${escape(clip(subtitle(n, 0), room, 10.5))}</text>` +
          rowsOf(n).map((m, i) => {
            const typeWidth = measure(m.type ?? '', 10.5);
            return `<g class="item" data-go="${escape(m.id)}" transform="translate(6 ${46 + i * 22})"><title>${escape(m.doc ?? m.label)}</title>` +
              `<rect width="${box.width - 12}" height="22" rx="6"/><text x="8" y="15" font-size="11.5">${escape(clip(m.label, box.width - typeWidth - 36, 11.5))}</text>` +
              `<text class="sub" x="${box.width - 20}" y="15" font-size="10.5" text-anchor="end">${escape(m.type)}</text></g>`;
          }).join('');
      } else {
        const closed = n.kind === 'workflow' || n.kind === 'service';
        const room = box.width - 66 - (closed ? 30 : 0);
        inside = frame(n, box, 12) + tile(n, 12, 12, 38) +
          `<text x="60" y="28.5" font-size="13" font-weight="600">${escape(clip(n.label, room, 13, true))}</text>` +
          `<text class="sub" x="60" y="45" font-size="11">${escape(clip(subtitle(n, stepsIn(n.id)), room, 11))}</text>` +
          chipRow(n, 12, 62, box.width - 18) + (closed ? toggle(n, box.width - 30, 10) : '');
      }
      return `<g class="${classes}" data-id="${escape(n.id)}"${n.members ? ` data-members="${escape(JSON.stringify(n.members.map(m => m.id)))}"` : ''} tabindex="0" role="button" aria-label="${escape(`${n.kind} ${n.label}`)}" ` +
        `transform="translate(${box.x} ${box.y})"><title>${escape(n.doc ?? n.label)}</title>${inside}</g>`;
    };

    const drawEdge = (link: Link) => {
      const edge = laid.edges.find((e: any) => e.id === link.id);
      const section = edge?.sections?.[0];
      if (!section) {
        return '';
      }
      const points = [section.startPoint, ...(section.bendPoints ?? []), section.endPoint];
      let path = `M${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length - 1; i++) {
        const [a, b, c] = [points[i - 1], points[i], points[i + 1]];
        const reach = (p: any) => Math.min(8, Math.hypot(p.x - b.x, p.y - b.y) / 2);
        const toward = (p: any) => { const d = Math.hypot(p.x - b.x, p.y - b.y) || 1; return `${b.x + (p.x - b.x) * reach(p) / d} ${b.y + (p.y - b.y) * reach(p) / d}`; };
        path += `L${toward(a)}Q${b.x} ${b.y} ${toward(c)}`;
      }
      const end = points[points.length - 1];
      path += state.vertical ? `L${end.x} ${end.y - 5}` : `L${end.x - 5} ${end.y}`;
      const label = edge.labels?.[0];
      const grouped = nodes.some(n => isOpen(n) && link.from.startsWith(`${n.id}/`) && link.to.startsWith(`${n.id}/`));
      return `<g class="edge${link.data ? '' : ' soft'}${grouped ? ' in-group' : ''}" data-from="${escape(link.from)}" data-to="${escape(link.to)}" ` +
        `data-starts="${escape(JSON.stringify(link.starts))}" data-ends="${escape(JSON.stringify(link.ends))}">` +
        `<title>${escape(link.names.join(', '))}</title><path class="hit" d="${path}"/><path d="${path}"/>` +
        `<path class="tip" d="M${end.x} ${end.y}${state.vertical ? 'l-4 -7h8z' : 'l-7 -4v8z'}"/>` +
        (label ? `<text class="name" x="${label.x + 4}" y="${label.y + 12}" font-size="10.5">${escape(label.text)}</text>` : '') + '</g>';
    };

    // Groups go first so that connections run over them, but under titles and cards.
    const groups = nodes.filter(isOpen);
    return {
      width: Math.ceil(laid.width),
      height: Math.ceil(laid.height),
      combined,
      links,
      lines: [],
      shortcuts: 0,
      body: `${groups.map(n => drawNode(n)).join('')}${[...links].sort((a, b) => Number(a.data) - Number(b.data)).map(drawEdge).join('')}` +
        groups.map(n => drawNode(n, 'title')).join('') + nodes.filter(n => !isOpen(n)).map(n => drawNode(n)).join(''),
    };
  };

  const gradients = Object.entries(TILES).map(([kind, [from, to]]) =>
    `<linearGradient id="wdk-${kind}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`).join('');
  const metro = metroMap({ escape, icon, iconOf, isData, measure, clip, visible });
  const draw = (model: ViewerModel, state: ViewState): Drawing => {
    const drawing = state.metro ? metro.draw(model, state) : drawCards(model, state);
    return { ...drawing, body: `<defs>${gradients}</defs>${drawing.body}` };
  };

  return { icons, escape, icon, iconOf, isData, shortImage, resources, initialState, draw, css, light, dark };
}
