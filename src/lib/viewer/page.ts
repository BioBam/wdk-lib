import { elkSource, loadElk } from './elk';
import { createMetro } from './metro';
import type { PortRef, ViewerModel, ViewerNode, ViewerPort } from './model';
import { createRenderer, Drawing, Renderer, ViewState } from './render';

let shared: Renderer | undefined;

function renderer(): Renderer {
  shared = shared ?? createRenderer(loadElk(), createMetro);
  return shared;
}

/** A metro map outside the page carries the names of its lines. */
function withLegend(draw: Renderer, drawing: Drawing): Drawing {
  const entries = drawing.lines.length > 1 ? drawing.lines : [];
  const rows = entries.map((line, i) => `<path d="M28 ${drawing.height + 12 + i * 22}h26" stroke="${line.color}" stroke-width="5" stroke-linecap="round"/>` +
    `<text x="64" y="${drawing.height + 16 + i * 22}" font-size="12">${draw.escape(line.name)}</text>`);
  return { ...drawing, height: drawing.height + (rows.length > 0 ? rows.length * 22 + 14 : 0), body: drawing.body + rows.join('') };
}

/** The diagram alone, as a standalone SVG file. */
export function svgFile(model: ViewerModel, options: { expandAll?: boolean; vertical?: boolean; dark?: boolean; metro?: boolean }): string {
  const draw = renderer();
  const state = { ...draw.initialState(model), vertical: options.vertical ?? false, metro: options.metro ?? false };
  if (options.expandAll) {
    state.expanded = model.nodes.filter(n => n.kind === 'workflow' || n.kind === 'service').map(n => n.id);
  }
  const { width, height, body } = withLegend(draw, draw.draw(model, state));
  return `<svg xmlns="http://www.w3.org/2000/svg" class="wdk" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" ` +
    `role="img" aria-label="${draw.escape(model.label)}">\n<style>.wdk{${options.dark ? draw.dark : draw.light}}${draw.css}</style>\n` +
    `<rect width="${width}" height="${height}" rx="12" fill="var(--bg)"/>\n${body}\n</svg>\n`;
}

/** A self-contained page to explore one or more workflows; it loads nothing from the network. */
export function htmlFile(models: ViewerModel[], title: string): string {
  const draw = renderer();
  const inline = (script: string) => script.replace(/<\/script/gi, '<\\/script');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${draw.escape(title)}</title>
<style>
:root{color-scheme:light;${draw.light}}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;${draw.dark}}}
:root[data-theme=dark]{color-scheme:dark;${draw.dark}}
${draw.css}${PAGE_CSS}</style>
</head>
<body class="wdk">
<div id="app"></div>
<!-- Layout by ELK, https://eclipse.dev/elk, as packaged in elkjs (EPL-2.0) -->
<script>var WdkElk = (function () { var module = { exports: {} }, exports = module.exports;
${inline(elkSource())}
return module.exports.Worker || module.exports; })();</script>
<script type="application/json" id="data">${JSON.stringify({ title, models }).replace(/</g, '\\u003c')}</script>
<script>${inline(`(${viewerPage.toString()})((${createRenderer.toString()})(WdkElk, ${createMetro.toString()}), ${withLegend.toString()});`)}</script>
</body>
</html>
`;
}

declare const document: any;
declare const window: any;
declare const localStorage: any;
declare const location: any;
declare const history: any;
declare const navigator: any;
declare const Blob: any;
declare const URL: any;

/**
 * Runs in the browser. Like `createRenderer`, it is embedded through its source
 * text and must not refer to anything outside its own body.
 */
function viewerPage(draw: Renderer, legendInside: typeof withLegend) {
  const { title, models }: { title: string; models: ViewerModel[] } = JSON.parse(document.getElementById('data').textContent);
  const { escape, icon } = draw;
  const states = new Map<string, ViewState>(models.map(m => [m.id, draw.initialState(m)]));
  let model = models[0];
  let selected: string | undefined;
  let zoom = { x: 0, y: 0, k: 1 };
  let drawn: Drawing = { width: 0, height: 0, body: '', combined: [], links: [], lines: [], shortcuts: 0 };
  const state = () => states.get(model.id)!;
  const node = (id?: string) => model.nodes.find(n => n.id === id);
  const isStep = (n: ViewerNode) => n.kind !== 'input' && n.kind !== 'output';
  const isGroup = (n: ViewerNode) => n.kind === 'workflow' || n.kind === 'service';
  const button = (action: string, name: string, label: string) =>
    `<button data-action="${action}" title="${label}" aria-label="${label}">${icon(name, 17)}</button>`;

  document.getElementById('app').innerHTML = `
<header><div class="brand"><span class="mark tool">${icon('workflow', 17)}</span><b>${escape(title)}</b></div>
<label class="search">${icon('search', 15)}<input id="search" type="search" placeholder="Find a step, file or image" aria-label="Find a step, file or image"><kbd>/</kbd></label>
<div class="tools"><label class="switch card-only"><input type="checkbox" id="split">Separate inputs and outputs</label><label class="switch card-only"><input type="checkbox" id="labels">Output names</label>
<label class="switch metro-only"><input type="checkbox" id="shortcuts">All links</label>
<div class="views" role="group" aria-label="View"><button data-action="cards">Cards</button><button data-action="metro" title="Metro map (m)">Metro</button></div>
<button data-action="expand" class="wide">Expand all</button><button data-action="collapse" class="wide">Collapse all</button>
${button('svg', 'download', 'Download as SVG')}${button('theme', 'theme', 'Switch light and dark')}</div></header>
<nav id="nav"></nav>
<main id="canvas"><svg id="diagram"></svg><div class="zoom">${button('in', 'plus', 'Zoom in')}${button('out', 'minus', 'Zoom out')}${button('fit', 'fit', 'Fit to screen (f)')}${button('turn', 'turn', 'Change direction (d)')}</div>
<div class="legend" id="legend"></div></main>
<aside id="panel" tabindex="-1"></aside>`;
  const $ = (id: string) => document.getElementById(id);
  const canvas = $('canvas');
  const diagram = $('diagram');

  const legend = () => {
    const direct = drawn.shortcuts === 1 ? '1 direct link' : `${drawn.shortcuts} direct links`;
    $('legend').innerHTML = !state().metro
      ? '<span><i class="solid"></i>files</span><span><i class="soft"></i>values</span><span><i class="stack"></i>runs once per item</span><span><i class="dashed"></i>conditional</span>'
      : drawn.lines.map((l, i) => `<button data-line="${i}" title="Show only this line"><i style="border-color:${l.color}"></i>${escape(l.name)}</button>`).join('') +
        (drawn.shortcuts > 0 ? `<span title="They join stations that a line already joins. Turn on All links to see them.">${direct} not drawn</span>` : '');
  };
  const solo = (line?: string) => {
    const on = line !== undefined && !$('legend').querySelector(`[data-line="${line}"]`).classList.contains('on');
    diagram.classList.toggle('solo', on);
    $('legend').querySelectorAll('button').forEach((e: any) => e.classList.toggle('on', on && e.dataset.line === line));
    diagram.querySelectorAll('.line').forEach((e: any) => e.classList.toggle('lit', on && e.dataset.line === line));
    diagram.querySelectorAll('.station').forEach((e: any) => e.classList.toggle('lit', on && drawn.lines[Number(line)].stops.includes(e.dataset.id)));
  };
  const place = () => {
    diagram.firstElementChild?.setAttribute('transform', `translate(${zoom.x} ${zoom.y}) scale(${zoom.k})`);
    canvas.style.backgroundPosition = `${zoom.x}px ${zoom.y}px`;
    canvas.style.backgroundSize = `${22 * zoom.k}px ${22 * zoom.k}px`;
  };
  const fit = () => {
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    // Leave the strip with the legend free.
    const k = Math.min(1.15, (w - 24) / drawn.width, (h - 64) / drawn.height);
    zoom = { k, x: (w - drawn.width * k) / 2, y: Math.max(8, (h - 48 - drawn.height * k) / 2) };
    place();
  };
  const zoomBy = (factor: number, x = canvas.clientWidth / 2, y = canvas.clientHeight / 2) => {
    const k = Math.min(3, Math.max(0.08, zoom.k * factor));
    zoom = { k, x: x - (x - zoom.x) * k / zoom.k, y: y - (y - zoom.y) * k / zoom.k };
    place();
  };

  /** Bring a step chosen from a list into view, at a size that can be read. */
  const reveal = () => {
    const box = diagram.querySelector('.node.selected')?.getBoundingClientRect();
    if (!box) {
      return;
    }
    const area = canvas.getBoundingClientRect();
    const inside = box.left >= area.left && box.right <= area.right && box.top >= area.top && box.bottom <= area.bottom - 40;
    if (inside && zoom.k >= 0.6) {
      return;
    }
    const [x, y] = [(box.left + box.right) / 2 - area.left, (box.top + box.bottom) / 2 - area.top];
    const k = Math.max(zoom.k, 0.85);
    zoom = { k, x: canvas.clientWidth / 2 - (x - zoom.x) * k / zoom.k, y: canvas.clientHeight / 2 - (y - zoom.y) * k / zoom.k };
    place();
  };

  /** Dim everything the given node does not feed or depend on. */
  const highlight = (id?: string) => {
    const list = (e: any, name: string): string[] => JSON.parse(e.dataset[name] ?? '[]');
    const shape = id && [...diagram.querySelectorAll('.node')].find((e: any) => e.dataset.id === id || list(e, 'members').includes(id));
    diagram.querySelectorAll('.item').forEach((e: any) => e.classList.toggle('picked', e.dataset.go === id));
    diagram.classList.toggle('focus', Boolean(shape));
    diagram.querySelectorAll('.on,.selected').forEach((e: any) => e.classList.remove('on', 'selected'));
    if (!shape) {
      return;
    }
    shape.classList.add('on', 'selected');
    const members = list(shape, 'members');
    // One row of a combined card: follow only what that row feeds or receives.
    const row = !state().metro && members.includes(id!);
    const begin = state().metro && members.length > 0 ? (members.includes(id!) ? [id!] : members) : [shape.dataset.id as string];
    const within = (inner: string, outer: string) => inner === outer || inner.startsWith(`${outer}/`);
    const related = new Set<string>(begin);
    const passed = new Set<string>();
    const walk = (near: 'from' | 'to', far: 'from' | 'to', ends: 'starts' | 'ends') => {
      const seen = new Set<string>(begin);
      const queue = [...begin];
      while (queue.length > 0) {
        const at = queue.pop()!;
        drawn.links.filter(l => within(l[near], at) && (!row || at !== begin[0] || l[ends].includes(id!))).forEach(l => {
          passed.add(`${l.from}>${l.to}`);
          related.add(l[far]);
          if (!seen.has(l[far])) {
            seen.add(l[far]);
            queue.push(l[far]);
          }
        });
      }
    };
    walk('from', 'to', 'starts');
    walk('to', 'from', 'ends');
    diagram.querySelectorAll('.edge').forEach((e: any) => {
      const links: string[][] = e.dataset.links ? JSON.parse(e.dataset.links) : [[e.dataset.from, e.dataset.to]];
      e.classList.toggle('on', links.some(([from, to]) => passed.has(`${from}>${to}`)));
    });
    diagram.querySelectorAll('.node,.title').forEach((e: any) => {
      if ([...related].some(r => within(r, e.dataset.id) || within(e.dataset.id, r)) || list(e, 'members').some(m => related.has(m))) {
        e.classList.add('on');
      }
    });
  };

  const code = (value: string) => `<pre><code>${escape(value)}</code></pre>`;
  const section = (name: string, body: string) => body ? `<section><h3>${name}</h3>${body}</section>` : '';
  const facts = (rows: [string, string | undefined][]) => {
    const kept = rows.filter(([, value]) => value);
    return kept.length > 0 ? `<dl>${kept.map(([name, value]) => `<dt>${name}</dt><dd>${value}</dd>`).join('')}</dl>` : '';
  };
  const link = (ref: PortRef) => {
    const n = node(ref.node)!;
    return `<a href="#" data-go="${escape(ref.node)}">${isStep(n) ? `${escape(n.label)}<span class="faint"> · ${escape(ref.port)}</span>` : escape(n.label)}</a>`;
  };
  const chips = (names: string[]) => `<div class="chips">${names.map(f => `<span title="${escape(HELP[f] ?? '')}">${escape(f)}</span>`).join('')}</div>`;
  const HELP: { [feature: string]: string } = {
    'scatter': 'Runs once for each item of an array, in parallel where possible',
    'when': 'Runs only if the condition is true; its outputs are null otherwise',
    'valueFrom': 'An expression computes or changes the value passed to an input',
    'pickValue': 'Chooses among several sources, skipping the null ones',
    'multiple sources': 'An input collects values from more than one source',
    'Docker': 'Runs in a container image',
    'Resource': 'Requests CPU, memory or disk',
    'InlineJavascript': 'Uses JavaScript expressions',
    'SubworkflowFeature': 'Contains workflows used as steps',
    'ScatterFeature': 'Contains scattered steps',
    'StepInputExpression': 'Contains steps whose inputs use valueFrom',
    'MultipleInputFeature': 'Contains inputs with several sources',
    'NetworkAccess': 'May open network connections',
    'InitialWorkDir': 'Places files in the working directory before it starts',
    'EnvVar': 'Sets environment variables',
    'CUDA': 'Needs a GPU',
  };
  const notes = (n: ViewerNode) => n.notes.map(note => `<p class="note ${note.level}">${icon(note.level, 15)}<span>${escape(note.text)}</span></p>`).join('');
  const ports = (n: ViewerNode, list: ViewerPort[], direction: 'in' | 'out') => list.map(p => {
    let route: string;
    if (direction === 'in') {
      route = p.from.length > 0 ? `from ${p.from.map(link).join(', ')}`
        : p.valueFrom ? 'computed' : p.default !== undefined ? `default <code>${escape(p.default)}</code>` : p.type.endsWith('?') ? 'optional, not set' : 'set at run time';
    } else {
      const inner = isGroup(n) && p.from.length > 0 ? `from ${p.from.map(link).join(', ')}` : '';
      const users = model.edges.filter(e => e.from.node === n.id && e.from.port === p.name).map(e => link(e.to));
      route = inner || (users.length > 0 ? `to ${users.join(', ')}` : 'not used by another step');
    }
    const extra = [p.prefix && `<code>${escape(p.prefix)}</code>`, p.glob && `<code>${escape(p.glob)}</code>`, p.pickValue && `picks ${escape(p.pickValue)}`].filter(Boolean).join(' ');
    return `<li><div><b>${escape(p.name.split('.').pop())}</b><span class="type">${escape(p.type)}</span>${extra}</div><div class="route">${route}</div>` +
      `${p.valueFrom ? `<div class="route">value <code>${escape(p.valueFrom)}</code></div>` : ''}${p.doc ? `<div class="faint">${escape(p.doc)}</div>` : ''}</li>`;
  }).join('');
  const portSection = (name: string, n: ViewerNode, list: ViewerPort[], direction: 'in' | 'out') =>
    section(`${name} <em>${list.length}</em>`, list.length > 0 ? `<ul class="ports">${ports(n, list, direction)}</ul>` : '<p class="faint">None</p>');

  const describe = (n: ViewerNode) => {
    const kind: any = { tool: 'Command-line tool', service: 'Service', expression: 'Expression', workflow: 'Sub-workflow', input: 'Workflow input', output: 'Workflow output' };
    const head = `<div class="head"><span class="mark ${n.kind}">${icon(draw.iconOf(n), 24)}</span><div><h2>${escape(n.label)}</h2><p>${kind[n.kind]} · <code>${escape(n.name)}</code></p></div>` +
      `<button data-action="clear" aria-label="Close details">${icon('close', 16)}</button></div>${n.doc ? `<p>${escape(n.doc)}</p>` : ''}${notes(n)}`;
    if (!isStep(n)) {
      const users = model.edges.filter(e => e.from.node === n.id).map(e => link(e.to));
      const port = n.inputs[0] ?? n.outputs[0];
      return head + section('Details', facts([['Type', `<code>${escape(n.type)}</code>`], ['Default', port.default && `<code>${escape(port.default)}</code>`],
        [n.kind === 'input' ? 'Used by' : 'From', (n.kind === 'input' ? users : n.inputs[0].from.map(link)).join('<br>') || 'nothing']]));
    }
    const runs = facts([
      ['Scatter', n.scatter && `once per item of <code>${escape(n.scatter.over.join(', '))}</code>${n.scatter.method && n.scatter.over.length > 1 ? ` (${escape(n.scatter.method)})` : ''}`],
      ['Condition', n.when && `<code>${escape(n.when)}</code>`],
      ['Image', n.image && `<code>${escape(n.image)}</code>`],
      ['Resources', escape([draw.resources(n), n.disk && `${n.disk} MiB temporary disk`].filter(Boolean).join(' · '))],
      ['Network', n.network ? 'allowed' : undefined],
      ['Staged files', n.staged?.map(s => `<code>${escape(s)}</code>`).join('<br>')],
    ]);
    return head + section('How it runs', runs + (n.command && n.command.length > 0 ? `<h4>Command</h4>${code(n.command.map((part, i) => (i === 0 ? '' : part.startsWith('-') || part.startsWith('<') ? ' \\\n  ' : ' ') + part).join(''))}` : '')) +
      portSection('Inputs', n, n.inputs, 'in') + portSection('Outputs', n, n.outputs, 'out') +
      section('CWL features', n.features.length > 0 ? chips(n.features) : '') +
      (n.env ? `<details><summary>Environment <em>${Object.keys(n.env).length}</em></summary>${code(Object.entries(n.env).map(([k, v]) => `${k}=${v}`).join('\n'))}</details>` : '') +
      (n.expression ? `<details><summary>Expression</summary>${code(n.expression)}</details>` : '') +
      `<details><summary>Generated CWL</summary><button class="copy" data-action="copy">Copy</button>${code(n.cwl ?? '')}</details>` +
      `<p class="faint path">Construct path <code>${escape(n.path)}</code></p>`;
  };

  const describeCard = (card: ViewerNode) => {
    const [role, side] = card.kind === 'input' ? ['Workflow inputs', 'to'] : ['Workflow outputs', 'from'];
    const rows = card.members!.map(m => {
      const others = card.kind === 'input' ? model.edges.filter(e => e.from.node === m.id).map(e => link(e.to)) : m.inputs[0].from.map(link);
      const value = m.outputs[0]?.default;
      return `<li><div><a href="#" data-go="${escape(m.id)}"><b>${escape(m.label)}</b></a><span class="type">${escape(m.type)}</span>` +
        `${value === undefined ? '' : `<span class="faint">default</span> <code>${escape(value)}</code>`}</div>` +
        `<div class="route">${others.length > 0 ? `${side} ${others.join(', ')}` : 'not connected'}</div>${m.doc ? `<div class="faint">${escape(m.doc)}</div>` : ''}</li>`;
    }).join('');
    return `<div class="head"><span class="mark ${card.kind}">${icon(draw.iconOf(card), 24)}</span><div><h2>${escape(card.label)}</h2><p>${role}</p></div>` +
      `<button data-action="clear" aria-label="Close details">${icon('close', 16)}</button></div><ul class="ports">${rows}</ul>`;
  };

  const overview = () => {
    const steps = model.nodes.filter(isStep);
    const tools = steps.filter(n => n.kind === 'tool');
    const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
    const list = (nodes: ViewerNode[]) => nodes.map(n => `<li><div><a href="#" data-go="${escape(n.id)}"><b>${escape(n.label)}</b></a><span class="type">${escape(n.type)}</span></div>${n.doc ? `<div class="faint">${escape(n.doc)}</div>` : ''}</li>`).join('');
    const images = [...new Set(tools.map(t => t.image).filter(Boolean))] as string[];
    const features = [...new Set(steps.flatMap(n => n.features))];
    const inputs = model.nodes.filter(n => n.kind === 'input');
    const [files, values] = [inputs.filter(n => draw.isData(n.type)), inputs.filter(n => !draw.isData(n.type))];
    const outputs = model.nodes.filter(n => n.kind === 'output');
    // The same remark about the same tool in several places is shown once.
    const warnings = new Map<string, { text: string; steps: ViewerNode[] }>();
    model.nodes.forEach(n => n.notes.filter(note => note.level === 'warn').forEach(note => {
      const key = isStep(n) ? `${n.image} ${n.cwl?.length} ${note.text}` : n.id;
      const entry = warnings.get(key) ?? { text: note.text, steps: [] };
      warnings.set(key, entry);
      entry.steps.push(n);
    }));
    const whereabouts = (n: ViewerNode, many: boolean) => `<a href="#" data-go="${escape(n.id)}">${escape(many && n.parent ? n.id : n.label)}</a>`;
    return `<div class="head"><span class="mark workflow">${icon('workflow', 24)}</span><div><h2>${escape(model.label)}</h2><p>CWL ${escape(model.cwlVersion)} · <code>${escape(model.id)}</code></p></div></div>
<div class="stats"><div><b>${steps.filter(n => !isGroup(n)).length}</b>steps</div><div><b>${images.length}</b>images</div><div><b>${steps.filter(n => n.scatter).length}</b>scattered</div><div><b>${steps.filter(n => n.when).length}</b>conditional</div></div>` +
      section(`To check <em>${warnings.size}</em>`, [...warnings.values()].map(w =>
        `<p class="note warn">${icon('warn', 15)}<span>${w.steps.map(n => whereabouts(n, w.steps.length > 1)).join(', ')}: ${escape(w.text)}</span></p>`).join('')) +
      section(`Files in <em>${files.length}</em>`, files.length > 0 ? `<ul class="ports">${list(files)}</ul>` : '') +
      section(`Files and values out <em>${outputs.length}</em>`, outputs.length > 0 ? `<ul class="ports">${list(outputs)}</ul>` : '') +
      (values.length > 0 ? `<details><summary>${count(values.length, 'parameter')}</summary><ul class="ports">${list(values)}</ul></details>` : '') +
      section('Container images', images.map(i => `<p class="image">${icon('box', 15)}<code>${escape(i)}</code></p>`).join('')) +
      section('CWL features', features.length > 0 ? chips(features) : '');
  };

  const navigation = () => {
    const query = $('search').value.trim().toLowerCase();
    const matches = (n: ViewerNode) => [n.label, n.name, n.image, n.type, ...[...n.inputs, ...n.outputs].map(p => p.name)]
      .some(t => t?.toLowerCase().includes(query));
    const row = (n: ViewerNode, depth: number) => `<a href="#" class="row${n.id === selected ? ' current' : ''}" data-go="${escape(n.id)}" style="padding-left:${10 + depth * 16}px">` +
      `<span class="mark ${n.kind}">${icon(draw.iconOf(n), 13)}</span><span>${escape(n.label)}</span>${n.notes.some(x => x.level === 'warn') ? `<i title="Something to check">${icon('warn', 13)}</i>` : ''}</a>`;
    const tree = (parent: string | undefined, depth: number): string => model.nodes.filter(n => isStep(n) && n.parent === parent).map(n => row(n, depth) + tree(n.id, depth + 1)).join('');
    const found = query ? model.nodes.filter(matches) : [];
    const others = [...models].sort((a, b) => a.label.localeCompare(b.label))
      .filter(m => !query || m.label.toLowerCase().includes(query) || m.nodes.some(matches));
    $('nav').innerHTML = (models.length > 1 ? `<h3>Workflows</h3><div class="flows">${others.map(m =>
      `<a href="#" class="row${m === model ? ' current' : ''}" data-open="${escape(m.id)}"><span>${escape(m.label)}</span><em>${m.nodes.filter(n => isStep(n) && !isGroup(n)).length}</em></a>`).join('')}</div>` : '') +
      `<h3>${query ? 'Matches' : 'Steps'}</h3><div>${query ? found.map(n => row(n, 0)).join('') || '<p class="faint">Nothing found</p>' : tree(undefined, 0)}</div>`;
  };

  const remember = () => {
    try {
      history.replaceState(null, '', `#${encodeURIComponent(model.id)}${selected ? `/${selected.split('/').map(encodeURIComponent).join('/')}` : ''}`);
    } catch { /* some viewers do not allow changing the address */ }
  };
  const details = () => {
    const n = node(selected);
    const card = drawn.combined.find(c => c.id === selected);
    $('panel').innerHTML = n ? describe(n) : card ? describeCard(card) : overview();
    $('panel').scrollTop = 0;
    navigation();
    highlight(selected);
    remember();
  };
  const turned = new Set<string>();
  const render = (refit = true) => {
    drawn = draw.draw(model, state());
    const first = `${model.id} ${state().metro}`;
    if (!turned.has(first)) {
      // First view of this workflow: keep the direction that shows it larger.
      turned.add(first);
      const scale = (d: { width: number; height: number }) => Math.min(1.15, canvas.clientWidth / d.width, canvas.clientHeight / d.height);
      const other = draw.draw(model, { ...state(), vertical: !state().vertical });
      if (scale(other) > scale(drawn) * 1.1) {
        state().vertical = !state().vertical;
        drawn = other;
      }
    }
    legend();
    document.body.classList.toggle('metro', state().metro);
    $('shortcuts').checked = state().shortcuts;
    diagram.innerHTML = `<g>${drawn.body}</g>`;
    $('split').checked = state().split;
    $('labels').checked = state().labels;
    if (refit) {
      fit();
    } else {
      place();
    }
    if (selected && !node(selected) && !drawn.combined.some(c => c.id === selected)) {
      selected = undefined;
      details();
    }
    highlight(selected);
  };
  const select = (id?: string) => {
    const n = node(id);
    if (n) {
      // Open the groups around it so that it can be seen.
      const closed: string[] = [];
      for (let up = n.parent; up; up = node(up)!.parent) {
        if (!state().expanded.includes(up)) {
          closed.push(up);
        }
      }
      if (closed.length > 0) {
        state().expanded.push(...closed);
        selected = n.id;
        render();
      }
    }
    selected = n?.id ?? drawn.combined.find(c => c.id === id)?.id;
    details();
  };
  const toggle = (id: string) => {
    const open = state().expanded;
    state().expanded = open.includes(id) ? open.filter(e => e !== id && !e.startsWith(`${id}/`)) : [...open, id];
    if (selected?.startsWith(`${id}/`)) {
      selected = id;
      details();
    }
    render();
  };
  const show = (id: string) => {
    model = models.find(m => m.id === id) ?? models[0];
    selected = undefined;
    render();
    details();
  };

  const css = [...document.styleSheets].flatMap((s: any) => [...s.cssRules]).map((r: any) => r.cssText).filter((t: string) => t.startsWith('.wdk')).join('\n');
  const view = (metro: boolean) => { states.forEach(s => { s.metro = metro; }); render(); };
  const actions: { [name: string]: (target: any) => void } = {
    cards: () => view(false),
    metro: () => view(true),
    fit,
    in: () => zoomBy(1.25),
    out: () => zoomBy(0.8),
    turn: () => { state().vertical = !state().vertical; render(); },
    clear: () => select(undefined),
    expand: () => { state().expanded = model.nodes.filter(isGroup).map(n => n.id); render(); },
    collapse: () => { state().expanded = []; select(node(selected)?.parent ? undefined : selected); render(); },
    theme: () => {
      const root = document.documentElement;
      const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = isDark ? 'light' : 'dark';
      try { localStorage.setItem('wdk-theme', root.dataset.theme); } catch { /* private browsing */ }
    },
    svg: () => {
      const isDark = window.getComputedStyle(document.documentElement).colorScheme === 'dark';
      const { width, height, body } = legendInside(draw, drawn);
      const file = `<svg xmlns="http://www.w3.org/2000/svg" class="wdk" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><style>.wdk{${isDark ? draw.dark : draw.light}}${css}</style><rect width="100%" height="100%" fill="var(--bg)"/>${body}</svg>`;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([file], { type: 'image/svg+xml' }));
      a.download = `${model.id}.svg`;
      a.click();
      URL.revokeObjectURL(a.href);
    },
    copy: (target) => {
      navigator.clipboard?.writeText(node(selected)?.cwl ?? '').then(() => { target.textContent = 'Copied'; }, () => { target.textContent = 'Not allowed'; });
    },
  };

  let moved = false;
  document.addEventListener('click', (event: any) => {
    const target = event.target.closest('#legend [data-line],[data-toggle],[data-action],[data-go],[data-open],.node,.title');
    if (!target) {
      if (event.target.closest('#canvas') && !moved) {
        select(undefined);
      }
      return;
    }
    const { toggle: group, action, go, open, id } = target.dataset;
    if (go || open) {
      event.preventDefault();
    }
    if (target.dataset.line && target.closest('#legend')) {
      solo(target.dataset.line);
    } else if (group) {
      toggle(group);
    } else if (action) {
      actions[action](target);
    } else if (open) {
      show(open);
    } else if (!moved || !event.target.closest('#canvas')) {
      select(go ?? id);
      if (go && !target.closest('#canvas')) {
        reveal();
      }
    }
  });
  diagram.addEventListener('dblclick', (event: any) => {
    const n = node(event.target.closest('.node,.title')?.dataset.id);
    if (n && isGroup(n) && !event.target.closest('[data-toggle]')) {
      toggle(n.id);
    }
  });
  canvas.addEventListener('wheel', (event: any) => {
    event.preventDefault();
    const box = canvas.getBoundingClientRect();
    if (event.ctrlKey || event.metaKey) {
      zoomBy(Math.exp(-event.deltaY * 0.01), event.clientX - box.left, event.clientY - box.top);
    } else {
      zoom.x -= event.deltaX;
      zoom.y -= event.deltaY;
      place();
    }
  }, { passive: false });
  let drag: { x: number; y: number } | undefined;
  canvas.addEventListener('pointerdown', (event: any) => {
    moved = false;
    if (event.button === 0 && !event.target.closest('button')) {
      drag = { x: event.clientX - zoom.x, y: event.clientY - zoom.y };
    }
  });
  window.addEventListener('pointermove', (event: any) => {
    if (drag && (moved || Math.hypot(event.clientX - drag.x - zoom.x, event.clientY - drag.y - zoom.y) > 4)) {
      moved = true;
      zoom.x = event.clientX - drag.x;
      zoom.y = event.clientY - drag.y;
      canvas.classList.add('dragging');
      place();
    }
  });
  window.addEventListener('pointerup', () => { drag = undefined; canvas.classList.remove('dragging'); });
  $('search').addEventListener('input', navigation);
  $('shortcuts').addEventListener('change', (event: any) => { state().shortcuts = event.target.checked; render(); });
  $('split').addEventListener('change', (event: any) => { state().split = event.target.checked; render(); });
  $('labels').addEventListener('change', (event: any) => { state().labels = event.target.checked; render(); });
  document.addEventListener('keydown', (event: any) => {
    const typing = event.target.matches('input');
    if (event.key === 'Escape') {
      if (typing) {
        event.target.value = '';
        event.target.blur();
        navigation();
      } else {
        select(undefined);
      }
    } else if (typing || event.ctrlKey || event.metaKey || event.altKey) {
      return;
    } else if (event.key === '/') {
      event.preventDefault();
      $('search').focus();
    } else if (event.key === 'f') {
      fit();
    } else if (event.key === 'm') {
      view(!state().metro);
    } else if (event.key === 'd') {
      actions.turn(undefined);
    } else if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.node')) {
      event.preventDefault();
      select(event.target.dataset.id);
    }
  });
  window.addEventListener('resize', fit);

  try {
    const theme = localStorage.getItem('wdk-theme');
    if (theme) {
      document.documentElement.dataset.theme = theme;
    }
  } catch { /* private browsing */ }
  const [first, ...rest] = location.hash.slice(1).split('/').map(decodeURIComponent);
  show(first);
  if (rest.length > 0) {
    select(rest.join('/'));
    reveal();
  }
}

const PAGE_CSS = `
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-size:13px;line-height:1.5}
#app{display:grid;grid-template:56px minmax(0,1fr)/248px minmax(0,1fr) 372px;height:100vh}
header{grid-column:1/-1;display:flex;align-items:center;gap:20px;padding:0 16px;background:var(--card);border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:10px;font-size:14px;white-space:nowrap}
.mark{display:inline-grid;place-items:center;flex:none;color:#fff;border-radius:22%;width:1.95em;height:1.95em}
.mark.tool,.mark.service{background:linear-gradient(135deg,#f58536,#d45b07)}.mark.expression{background:linear-gradient(135deg,#ee3b8c,#b0084d)}
.mark.workflow{background:linear-gradient(135deg,#9a63ff,#6a2fd6)}.mark.input{background:linear-gradient(135deg,#3f8cff,#1d5fd0)}.mark.output{background:linear-gradient(135deg,#6cae3e,#3f8624)}
.search{flex:1;max-width:420px;display:flex;align-items:center;gap:8px;height:34px;padding:0 10px;color:var(--muted);background:var(--bg);border:1px solid var(--line);border-radius:8px}
.search:focus-within{border-color:var(--accent)}
.search input{flex:1;min-width:0;border:0;outline:0;background:none;color:var(--ink);font:inherit}
kbd{font:11px ui-monospace,Menlo,monospace;padding:0 5px;border:1px solid var(--line);border-radius:4px}
.tools{margin-left:auto;display:flex;align-items:center;gap:8px}
.switch{display:flex;align-items:center;gap:6px;color:var(--ink-2);margin-right:6px;white-space:nowrap;cursor:pointer}.switch input{accent-color:var(--accent);margin:0}
button{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0;font:inherit;color:var(--ink-2);background:var(--card);border:1px solid var(--line);border-radius:8px;cursor:pointer}
button.wide{padding:0 11px;white-space:nowrap}button:hover{color:var(--accent);border-color:var(--accent)}
:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
nav,aside{overflow:auto;background:var(--card);padding:14px 10px}nav{border-right:1px solid var(--line)}aside{border-left:1px solid var(--line);padding:18px;outline:0}
h3{margin:0 0 6px;font-size:12px;font-weight:600;color:var(--ink-2)}nav h3{padding:0 8px;margin-top:4px}
em{font-style:normal;font-weight:400;color:var(--muted)}
.flows{max-height:38vh;overflow:auto;margin-bottom:18px}
.row{display:flex;align-items:center;gap:8px;padding:5px 10px;border-radius:7px;color:var(--ink);text-decoration:none}
.row:hover{background:var(--chip)}.row.current{background:var(--accent-bg);color:var(--accent)}
.row>span:not(.mark){flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.row .mark{font-size:10px}.row i{color:var(--warn);display:flex}
main{position:relative;overflow:hidden;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;background-image:radial-gradient(var(--dot) 1px,transparent 1px);background-size:22px 22px}
main.dragging{cursor:grabbing}#diagram{width:100%;height:100%;display:block}
.node,.title{cursor:pointer;outline:none}.wdk .item:hover rect{fill:var(--chip)}.wdk .item.picked rect{fill:var(--accent-bg)}.wdk .item.picked text{fill:var(--accent)}.node:hover>.main,.node:focus-visible>.main{stroke:var(--accent)}
.toggle:hover{color:var(--accent)}.wdk .toggle:hover rect{stroke:var(--accent)}
.focus .edge:not(.on),.focus .node:not(.on),.focus .title:not(.on){opacity:.25}
.wdk .selected>.main{stroke:var(--accent);stroke-width:2}
.wdk .focus .edge.on path:not(.hit),.wdk .edge:hover path:not(.hit){stroke:var(--accent)}.wdk .focus .edge.on .tip,.wdk .edge:hover .tip{fill:var(--accent)}
.zoom{position:absolute;right:14px;bottom:14px;display:grid;gap:6px}
.legend{position:absolute;left:14px;bottom:14px;display:flex;gap:16px;padding:7px 12px;font-size:11.5px;color:var(--ink-2);background:var(--card);border:1px solid var(--line);border-radius:8px}
.solo .line:not(.lit){opacity:.12}.solo .station:not(.lit),.solo .depot{opacity:.25}
.focus .edge.rail:not(.on){opacity:.12}
.views{display:flex}.views button{padding:0 12px}.views button:first-child{border-radius:8px 0 0 8px;border-right:0}.views button:last-child{border-radius:0 8px 8px 0}
body:not(.metro) .views [data-action=cards],.metro .views [data-action=metro]{background:var(--accent-bg);color:var(--accent)}
.metro .card-only,body:not(.metro) .metro-only{display:none}
.legend{flex-wrap:wrap;max-width:calc(100% - 80px);gap:6px 16px}.legend button{display:flex;align-items:center;gap:7px;height:auto;padding:0;border:0;background:none;color:inherit}.legend button i{border-top-width:5px;border-radius:3px}.legend button.on{color:var(--accent);font-weight:600}
.legend span{display:flex;align-items:center;gap:7px}.legend i{display:block;width:18px;border-top:2px solid var(--edge)}.legend .soft{border-color:var(--edge-soft)}
.legend .stack,.legend .dashed{width:15px;height:11px;border:1px solid var(--ink-2);border-radius:3px}.legend .stack{box-shadow:2px 2px 0 -.5px var(--card),2px 2px 0 .5px var(--ink-2)}.legend .dashed{border-style:dashed}
.head{display:flex;gap:12px;align-items:center;margin-bottom:12px}.head>div{flex:1;min-width:0}.head .mark{width:42px;height:42px}.head button{align-self:start;border:0}
h2{margin:0;font-size:16px;line-height:1.3;overflow-wrap:anywhere}.head p{margin:2px 0 0;color:var(--muted);font-size:12px}
section{margin-top:20px}h4{margin:12px 0 6px;font-size:12px;font-weight:500;color:var(--muted)}
dl{display:grid;grid-template-columns:88px minmax(0,1fr);gap:7px 10px;margin:0}dt{color:var(--muted)}dd{margin:0;overflow-wrap:anywhere}
code{font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere}
pre{margin:6px 0 0;padding:11px 12px;overflow:auto;max-height:340px;background:var(--code);border:1px solid var(--line);border-radius:8px}pre code{overflow-wrap:normal}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}.row:hover{text-decoration:none}
.ports{list-style:none;margin:0;padding:0}.ports li{padding:8px 0;border-top:1px solid var(--line)}.ports li:first-child{border-top:0;padding-top:2px}
.ports li>div:first-child{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}.ports b{font-weight:600;overflow-wrap:anywhere}
.type{color:var(--muted);font:11.5px ui-monospace,Menlo,monospace}.route{color:var(--ink-2)}.faint{color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chips span{padding:2px 9px;background:var(--chip);color:var(--ink-2);border-radius:6px;font-size:12px}
.note{display:flex;gap:8px;margin:8px 0 0;padding:8px 10px;border-radius:8px;background:var(--chip);color:var(--ink-2);overflow-wrap:anywhere}.note svg{flex:none;margin-top:2px}.note.warn{background:var(--warn-bg);color:var(--warn)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line);border-radius:10px}.stats div{padding:9px 4px;text-align:center;color:var(--muted);font-size:11.5px}.stats div+div{border-left:1px solid var(--line)}.stats b{display:block;font-size:18px;line-height:1.25;color:var(--ink)}
details{margin-top:16px;position:relative}summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--ink-2)}.copy{position:absolute;right:0;top:-6px;height:26px;padding:0 9px;font-size:12px}
.image{display:flex;gap:8px;margin:6px 0;color:var(--ink-2)}.image svg{flex:none;margin-top:1px}.path{margin-top:20px;font-size:12px}
@media (max-width:1180px){#app{grid-template-columns:0 minmax(0,1fr) 320px}nav{display:none}main{grid-column:1/3}.switch{display:none}}
@media (max-width:760px){#app{grid-template:56px minmax(0,1fr) 45vh/minmax(0,1fr)}main,aside{grid-column:1}aside{border-left:0;border-top:1px solid var(--line)}.wide,.legend,.brand b{display:none}}
`;
