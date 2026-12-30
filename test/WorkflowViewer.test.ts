import * as fs from 'fs';
import * as path from 'path';
import * as ts from 'typescript';
import { CdHitWorkflow } from '../src/examples/CdHitWorkflow';
import { RnaseqWorkflow } from '../src/examples/rnaseq';
import { Input, Output, Tool, ToolConfig, Workflow, WorkflowGraph } from '../src/lib';
import { Construct } from '../src/lib/ConstructCompat';
import { loadElk } from '../src/lib/viewer/elk';
import { createMetro } from '../src/lib/viewer/metro';
import { buildViewerModel, ViewerModel } from '../src/lib/viewer/model';
import { createRenderer } from '../src/lib/viewer/render';

class CopyTool extends Tool {
  public source: Input;
  public unused: Input;
  public copy: Output;
  constructor(scope: Workflow, id: string, label: string) {
    super(scope, id);
    ToolConfig.basic(this).withLabel(label).withBaseCommand(['cp']);
    this.source = Input.file(this, 'source').withPosition(1);
    this.unused = Input.file(this, 'unused');
    this.copy = Output.file(this, 'copy');
  }
}

/** Two runs of one tool, written in the opposite order to the one they run in. */
function chain(label = 'Copy'): Workflow {
  const workflow = new Workflow(new Construct('root'), 'chain');
  const second = new CopyTool(workflow, 'second', label);
  const first = new CopyTool(workflow, 'first', label);
  first.source.linkTo(Input.file(workflow, 'reads'));
  second.source.linkTo(first.copy);
  Input.file(workflow, 'forgotten');
  Output.fromStepOutput(workflow, second.copy).as('result');
  return workflow;
}

const rnaseq = () => new RnaseqWorkflow(new Construct('root'), 'rnaseq');
const node = (model: ViewerModel, id: string) => model.nodes.find(n => n.id === id)!;

describe('Viewer model', () => {
  it('follows links through sub-workflows to where the value starts', () => {
    const model = buildViewerModel(rnaseq());

    expect(node(model, 'alignment/STAR').inputs.find(i => i.name === 'ForwardReads')!.from).toEqual([{ node: 'input:fq', port: 'fq' }]);
    expect(model.edges.every(e => !['workflow', 'service'].includes(node(model, e.from.node).kind))).toBe(true);
  });

  it('describes how a step runs', () => {
    const star = node(buildViewerModel(rnaseq()), 'alignment/STAR');

    expect(star).toMatchObject({ kind: 'tool', label: 'STAR aligner', image: 'quay.io/biocontainers/star:2.7.5c--0' });
    expect(star.command).toEqual(expect.arrayContaining(['STAR', '--genomeDir <GenomeDir>']));
    expect(star.features).toEqual(expect.arrayContaining(['valueFrom', 'Docker', 'Resource']));
    expect(node(buildViewerModel(rnaseq()), 'alignment').scatter?.over).toEqual(['fq']);
  });

  it('lists steps in the order they run and tells repeated tools apart', () => {
    const model = buildViewerModel(chain());

    expect(model.nodes.map(n => n.label)).toEqual(['reads', 'forgotten', 'first', 'second', 'result']);
  });

  it('points out what has no effect', () => {
    const model = buildViewerModel(chain());
    const warnings = (id: string) => node(model, id).notes.filter(n => n.level === 'warn').map(n => n.text);

    expect(warnings('input:forgotten')).toEqual(['No step uses this workflow input.']);
    expect(warnings('input:reads')).toEqual([]);
    expect(warnings('first')).toEqual([
      'No container image: the command runs on the host.',
      'Input "unused" is not used: it has no prefix or position, and no expression reads it.',
    ]);
  });
});

describe('WorkflowGraph.toSvg', () => {
  it('draws every step and is the same every time', () => {
    const svg = WorkflowGraph.of(rnaseq()).toSvg();

    for (const label of ['STAR aligner', 'FastQC', 'samtools index', 'featureCounts', 'output-subdirs', 'each fq']) {
      expect(svg).toContain(`>${label}</text>`);
    }
    expect(WorkflowGraph.of(rnaseq()).toSvg()).toBe(svg);
  });

  it('can be drawn top to bottom, and dark', () => {
    const size = (svg: string) => /width="(\d+)" height="(\d+)"/.exec(svg)!.slice(1).map(Number);
    const graph = WorkflowGraph.of(rnaseq());
    const [width, height] = size(graph.toSvg());
    const [verticalWidth, verticalHeight] = size(graph.toSvg({ vertical: true, dark: true }));

    expect(width).toBeGreaterThan(height);
    expect(verticalHeight).toBeGreaterThan(verticalWidth);
    expect(graph.toSvg({ dark: true })).not.toBe(graph.toSvg());
  });

  it('escapes labels', () => {
    const svg = WorkflowGraph.of(chain()).toSvg();
    const nasty = new Workflow(new Construct('root'), 'nasty');
    new CopyTool(nasty, 'copy', '<b>"R&D"</b>');

    expect(svg).not.toContain('<b>');
    expect(WorkflowGraph.of(nasty).toSvg()).toContain('&lt;b&gt;&quot;R&amp;D&quot;&lt;/b&gt;');
  });

  it('combines the inputs that go together', () => {
    const cdhit = buildViewerModel(new CdHitWorkflow(new Construct('root'), 'cdhit'));
    const renderer = createRenderer(loadElk(), createMetro);
    const state = renderer.initialState(cdhit);

    expect(renderer.draw(cdhit, state).combined.map(c => c.label)).toEqual(['13 parameters']);
    expect(renderer.draw(cdhit, { ...state, split: true }).combined).toEqual([]);
  });
});

describe('WorkflowGraph.page', () => {
  it('needs nothing from the network', () => {
    const page = WorkflowGraph.page('Examples', [WorkflowGraph.of(rnaseq()), WorkflowGraph.of(chain())]);

    expect(page).toContain('<title>Examples</title>');
    expect(page).not.toMatch(/<(script|link|img)[^>]*(src|href)=/);
    expect(page).not.toMatch(/@import|url\(http/);
  });

  it('keeps labels from ending the script they are stored in', () => {
    const nasty = new Workflow(new Construct('root'), 'nasty');
    new CopyTool(nasty, 'copy', '</script><script>alert(1)</script>');

    expect(WorkflowGraph.of(nasty).toHtml()).not.toContain('<script>alert(1)');
  });

  it('embeds a renderer that works on its own', () => {
    // The page carries the source text of this function: a reference to
    // anything outside it would only fail in the browser.
    const source = fs.readFileSync(path.join(__dirname, '../src/lib/viewer/render.ts'), 'utf8');
    const exported: any = {};
    for (const text of [source, fs.readFileSync(path.join(__dirname, '../src/lib/viewer/metro.ts'), 'utf8')]) {
      const compilerOptions = { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS };
      new Function('exports', ts.transpileModule(text, { compilerOptions }).outputText)(exported);
    }
    const alone = new Function(`return ${exported.createRenderer.toString()};`)()(loadElk(), new Function(`return ${exported.createMetro.toString()};`)());
    const model = buildViewerModel(rnaseq());

    for (const metroMap of [false, true]) {
      const state = { ...alone.initialState(model), metro: metroMap };
      expect(alone.draw(model, state).body === createRenderer(loadElk(), createMetro).draw(model, state).body).toBe(true);
    }
  });
});

describe('Metro map', () => {
  const renderer = createRenderer(loadElk(), createMetro);
  const metro = (model: ViewerModel, options = {}) => renderer.draw(model, { ...renderer.initialState(model), metro: true, ...options });

  /** One start, two parallel branches and one end, plus a direct link from start to end. */
  const diamond = () => {
    const workflow = new Workflow(new Construct('root'), 'diamond');
    const [start, left, right, end] = ['start', 'left', 'right', 'end'].map(id => new CopyTool(workflow, id, id));
    start.source.linkTo(Input.file(workflow, 'reads'));
    left.source.linkTo(start.copy);
    right.source.linkTo(start.copy);
    end.source.linkTo(left.copy);
    end.unused.linkTo(right.copy);
    const extra = Input.file(end, 'extra').withPosition(2);
    extra.linkTo(start.copy);
    Output.fromStepOutput(workflow, end.copy).as('result');
    return buildViewerModel(workflow);
  };

  it('runs one line through each branch, named after it', () => {
    const { lines } = metro(diamond());

    expect(lines.map(l => l.name).sort()).toEqual(['left', 'right']);
    expect(lines.map(l => l.stops.length)).toEqual([3, 3]);
  });

  it('leaves out direct links and says how many, unless asked for them', () => {
    const direct = '[[&quot;start&quot;,&quot;end&quot;]]';
    const [plain, full] = [metro(diamond()), metro(diamond(), { shortcuts: true })];

    expect(plain.shortcuts).toBe(1);
    expect(plain.body).not.toContain(direct);
    expect(full.shortcuts).toBe(0);
    expect(full.body).toContain(direct);
    expect(full.lines).toEqual(plain.lines);
  });

  it.each([{}, { vertical: true }])('draws every station, with sub-workflows open (%j)', options => {
    const model = buildViewerModel(rnaseq());
    const { body } = metro(model, options);

    model.nodes.filter(n => n.kind === 'tool' || n.kind === 'expression').forEach(n => expect(body).toContain(`data-id="${n.id}"`));
    expect(body).not.toMatch(/NaN|undefined|Infinity/);
  });

  it('turns the map when asked', () => {
    const model = diamond();
    const [across, down] = [metro(model, { vertical: false }), metro(model, { vertical: true })];

    expect(across.width).toBeGreaterThan(across.height);
    expect(down.height).toBeGreaterThan(across.height);
    expect(down.lines).toEqual(across.lines);
  });

  it('draws a workflow whose steps are not linked', () => {
    const workflow = new Workflow(new Construct('root'), 'single');
    new CopyTool(workflow, 'copy', 'Copy');

    expect(metro(buildViewerModel(workflow)).lines).toEqual([]);
  });

  it('names the lines in a picture', () => {
    const svg = WorkflowGraph.of(rnaseq()).toSvg({ metro: true });

    expect(svg).toContain('class="line"');
    metro(buildViewerModel(rnaseq())).lines.forEach(l => expect(svg).toContain(`${l.name}</text>`));
  });
});
