import * as fs from 'fs';
import * as path from 'path';
import * as ts from 'typescript';
import { CdHitWorkflow } from '../src/examples/CdHitWorkflow';
import { RnaseqWorkflow } from '../src/examples/rnaseq';
import { Input, Output, Tool, ToolConfig, Workflow, WorkflowGraph } from '../src/lib';
import { Construct } from '../src/lib/ConstructCompat';
import { loadElk } from '../src/lib/viewer/elk';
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
    const renderer = createRenderer(loadElk());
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
    const compiled = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS } }).outputText;
    const exported: any = {};
    new Function('exports', compiled)(exported);
    const alone = new Function(`return ${exported.createRenderer.toString()};`)()(loadElk());
    const model = buildViewerModel(rnaseq());

    const same = alone.draw(model, alone.initialState(model)).body === createRenderer(loadElk()).draw(model, alone.initialState(model)).body;
    expect(same).toBe(true);
  });
});
