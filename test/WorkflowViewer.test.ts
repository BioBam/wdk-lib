import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as yaml from 'js-yaml';
import * as ts from 'typescript';
import { CdHitWorkflow } from '../src/examples/CdHitWorkflow';
import { RnaseqWorkflow } from '../src/examples/rnaseq';
import { Input, Output, Tool, ToolConfig, Workflow, WorkflowGraph } from '../src/lib';
import { Construct } from '../src/lib/ConstructCompat';
import { compareWorkflows, openCwl } from '../src/lib/viewer/browser';
import { loadElk } from '../src/lib/viewer/elk';
import { createMetro } from '../src/lib/viewer/metro';
import { buildViewerModel, readCwl, ViewerModel } from '../src/lib/viewer/model';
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

describe('Reading CWL', () => {
  const text = (workflow: Workflow) => yaml.dump(workflow.toMap(), { noRefs: true });
  /** The same two steps in the ways that CWL allows. */
  const tool = { class: 'CommandLineTool', baseCommand: 'cp', inputs: { a: 'File' }, outputs: { b: 'stdout' } };
  const short = {
    cwlVersion: 'v1.2',
    class: 'Workflow',
    id: 'two',
    inputs: { reads: 'File' },
    outputs: { result: { type: 'File', outputSource: 'second/b' } },
    steps: { first: { run: tool, in: { a: 'reads' }, out: ['b'] }, second: { run: tool, in: { a: { source: 'first/b' } }, out: [{ id: 'b' }] } },
  };
  const wiring = (model: ViewerModel) => model.edges.map(e => `${e.from.node}.${e.from.port} > ${e.to.node}.${e.to.port}`).sort();

  it.each([['rnaseq', rnaseq], ['chain', chain], ['cdhit', () => new CdHitWorkflow(new Construct('root'), 'cdhit')]])(
    'finds in the exported file what the WDK knows (%s)', (_, make) => {
      const paths = ({ nodes, ...model }: ViewerModel) => ({ ...model, nodes: nodes.map(n => ({ ...n, path: undefined })) });

      expect(paths(openCwl(text(make())))).toEqual(paths(buildViewerModel(make())));
    });

  it('reads maps, lists and packed files alike', () => {
    const packed = {
      cwlVersion: 'v1.2',
      $graph: [
        { ...tool, id: '#copy.cwl', inputs: [{ id: '#copy.cwl/a', type: 'File' }], outputs: [{ id: '#copy.cwl/b', type: 'File' }] },
        {
          class: 'Workflow',
          id: '#main',
          inputs: [{ id: '#main/reads', type: 'File' }],
          outputs: [{ id: '#main/result', type: 'File', outputSource: '#main/second/b' }],
          steps: [
            { id: '#main/first', run: '#copy.cwl', in: [{ id: '#main/first/a', source: '#main/reads' }], out: ['#main/first/b'] },
            { id: '#main/second', run: '#copy.cwl', in: [{ id: '#main/second/a', source: '#main/first/b' }], out: ['#main/second/b'] },
          ],
        },
      ],
    };
    const links = ['first.b > second.a', 'input:reads.reads > first.a', 'second.b > output:result.result'];

    expect(wiring(readCwl(short))).toEqual(links);
    expect(wiring(readCwl(packed))).toEqual(links);
    expect(node(readCwl(packed), 'first').run).toBe('copy.cwl');
  });

  it('draws a step whose tool is in another file', () => {
    const model = readCwl({ ...short, steps: { ...short.steps, first: { ...short.steps.first, run: 'tools/copy.cwl' } } });

    expect(wiring(model)).toContain('first.b > second.a');
    expect(node(model, 'first').notes).toEqual([{ level: 'info', text: 'The tool is in another file: tools/copy.cwl.' }]);
  });

  it('refuses what it can not draw', () => {
    const loop = { $graph: [{ class: 'Workflow', id: '#main', inputs: [], outputs: [], steps: [{ id: 'again', run: '#main', in: [], out: [] }] }] };

    expect(() => readCwl(loop)).toThrow('The CWL process "main" runs itself.');
    expect(() => readCwl(tool)).toThrow('Only a CWL workflow can be drawn, and this is a CommandLineTool.');
    expect(() => readCwl('text')).toThrow('This is not a CWL document');
  });
});

describe('Map of a run', () => {
  const metroOnly = createRenderer(undefined, createMetro);
  const draw = (model: ViewerModel, run: any) => metroOnly.draw(model, { ...metroOnly.initialState(model), metro: true, run });

  it('shows how each step went', () => {
    const { body } = draw(buildViewerModel(chain()), { first: { state: 'failed', note: 'failed after 6s' }, second: { state: 'waiting', note: 'not reached' } });

    expect(body).toMatch(/class="[^"]*station tool run failed[^"]*" data-id="first"[\s\S]*class="mark"/);
    expect(body).toMatch(/station tool run waiting/);
    expect(body).toContain('failed after 6s');
    // The track to the second step and the one to the file it would have made.
    expect(body.match(/rail off/g)).toHaveLength(2);
  });

  it('colors the steps by a level', () => {
    const { body } = draw(buildViewerModel(chain()), { first: { state: 'level', level: 3, note: '2h 10m' }, second: { state: 'level' } });

    expect(body).toMatch(/station tool run level level-3[^"]*" data-id="first"/);
    expect(body).toMatch(/station tool run level level-0[^"]*" data-id="second"/);
    expect(body).not.toContain('rail off');
  });

  it('shows the files of the inputs and outputs', () => {
    const tool = (inputs: any) => ({ class: 'CommandLineTool', inputs, outputs: { y: 'File' } });
    const model = readCwl({
      class: 'Workflow',
      inputs: { reads: 'File[]', index: 'File', genes: 'File?' },
      outputs: { counts: { type: 'File', outputSource: 'count/y' } },
      steps: {
        trim: { run: tool({ x: 'File[]' }), in: { x: 'reads' }, out: ['y'] },
        count: { run: tool({ x: 'File', i: 'File', g: 'File?' }), in: { x: 'trim/y', i: 'index', g: 'genes' }, out: ['y'] },
      },
    });
    const texts = (files: any, vertical = false) =>
      [...metroOnly.draw(model, { ...metroOnly.initialState(model), metro: true, vertical, files }).body.matchAll(/sub files"[^>]*>([^<]*)</g)].map(m => m[1]);
    const GB = 1024 ** 3;

    expect(texts(undefined)).toEqual([]);
    expect(texts({
      'input:reads': { count: 26, bytes: 71 * GB },
      'input:index': { count: 1, bytes: 1.5 * GB },
      'input:genes': { count: 1, bytes: 0.5 * GB },
      'output:counts': { count: 1, bytes: 38 * 1024 },
    })).toEqual(['26 files · 71.0 GB', '2.0 GB', '38 KB']);
    // One size is not known, so the sum of the two is not either.
    expect(texts({ 'input:reads': { count: 26 }, 'input:index': { count: 1, bytes: 5 }, 'input:genes': { count: 1 } }, true)).toEqual(['26 files']);
    expect(texts({ 'input:index': { count: 1, bytes: 5 }, 'input:genes': { count: 0 }, 'output:counts': { count: 0 } })).toEqual(['1 file · 5 B', 'none']);

    const { body } = metroOnly.draw(model, { ...metroOnly.initialState(model), metro: true });
    const icons = body.match(/class="node depot [^>]*>(<title>[^<]*<\/title>)?<rect class="area"/g) ?? [];
    expect(icons).toHaveLength((body.match(/depot (input|output)/g) ?? []).length);
    expect(icons.length).toBeGreaterThan(0);
  });

  it('needs no layout engine, and says so for the cards', () => {
    const model = buildViewerModel(chain());

    expect(() => metroOnly.draw(model, metroOnly.initialState(model))).toThrow('only metro maps can be drawn');
  });

  it('never writes text of a workflow as HTML', () => {
    const evil = '"><img src=x onerror=alert(1)><script>';
    const cwl = {
      cwlVersion: 'v1.2',
      class: 'Workflow',
      id: evil,
      label: evil,
      inputs: { [`in${evil}`]: { type: 'File', label: evil, doc: evil } },
      outputs: { [`out${evil}`]: { type: 'File', outputSource: `step${evil}/o${evil}` } },
      steps: {
        [`step${evil}`]: {
          run: { class: 'CommandLineTool', label: evil, doc: evil, baseCommand: evil, inputs: { i: { type: evil } }, outputs: { [`o${evil}`]: { type: evil } } },
          in: { i: `in${evil}` },
          out: [`o${evil}`],
          when: evil,
        },
      },
    };
    const model = readCwl(cwl);
    const drawn = draw(model, { [model.nodes.find(n => n.kind === 'tool')!.id]: { state: 'done', note: evil } });

    expect(drawn.body).toContain('&lt;img');
    expect(drawn.body).not.toMatch(/<(img|script)/);
    expect(drawn.body).not.toMatch(/"[^"=<>]*"><img/);
  });

  it('works from the one-file bundle', () => {
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'wdk-viewer-'));
    try {
      const file = path.join(folder, 'viewer.js');
      execFileSync(process.execPath, [path.join(__dirname, '../scripts/viewer-bundle.js'), file]);
      const code = fs.readFileSync(file, 'utf8');
      const bundle: any = { exports: {} };
      new Function('module', code)(bundle);
      const model = bundle.exports.openCwl(yaml.dump(rnaseq().toMap(), { noRefs: true }));

      expect(bundle.exports.renderer.draw(model, { ...bundle.exports.renderer.initialState(model), metro: true }).lines.length).toBeGreaterThan(0);
      // The bundler of the management web reads ES2015 only.
      expect(ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2015, removeComments: true } }).outputText).not.toMatch(/\?\?|\?\.[a-z(\[]/i);
      expect(code).not.toMatch(/ \?\? |\w\?\.[a-z(\[]/i);
    } finally {
      fs.rmSync(folder, { recursive: true });
    }
  });
});

describe('Comparing two versions of a workflow', () => {
  const tool = (image: string, more: any = {}) => ({
    class: 'CommandLineTool',
    baseCommand: 'run',
    inputs: { a: 'File', n: { type: 'int?', default: 1 } },
    outputs: { b: 'stdout' },
    requirements: { DockerRequirement: { dockerPull: image }, ResourceRequirement: { coresMin: 4, ramMin: 8000 }, EnvVarRequirement: { envDef: { FOLDER: 'x' } } },
    ...more,
  });
  const read = (steps: any, last: string, inputs: any = {}) => openCwl(yaml.dump({
    cwlVersion: 'v1.2',
    class: 'Workflow',
    id: 'wf',
    inputs: { reads: 'File', ...inputs },
    outputs: { result: { type: 'File', outputSource: `${last}/b` } },
    steps,
  }, { noRefs: true }));
  const step = (source: string, run: any = tool('t:1'), more: any = {}) => ({ run, in: { a: source }, out: ['b'], ...more });
  const changes = (c: ReturnType<typeof compareWorkflows>) => Object.fromEntries(Object.entries(c.steps).map(([id, s]) => [id, s.change]));
  const links = (model: ViewerModel) => model.edges.map(e => `${e.from.node} > ${e.to.node}`).sort();

  it('finds none between a workflow and itself', () => {
    const model = read({ one: step('reads'), two: step('one/b') }, 'two');
    const result = compareWorkflows(model, model);

    expect(changes(result)).toEqual({ one: 'same', two: 'same' });
    expect(result.settings).toEqual([]);
    expect(result.model).toEqual(model);
  });

  it('keeps removed steps on the map, with their links', () => {
    const before = read({ one: step('reads'), trim: step('one/b'), two: step('trim/b') }, 'two');
    const after = read({ one: step('reads'), two: step('one/b'), extra: step('two/b') }, 'extra');
    const { model, steps } = compareWorkflows(before, after);

    expect(Object.fromEntries(Object.entries(steps).map(([id, s]) => [id, s.change]))).toEqual({ one: 'same', trim: 'removed', two: 'changed', extra: 'added' });
    expect(steps.two.differences).toEqual([{ what: 'source of a', before: 'trim/b', after: 'one/b' }]);
    expect(links(model)).toEqual(['extra > output:result', 'input:reads > one', 'one > trim', 'one > two', 'trim > two', 'two > extra']);
    expect(model.nodes.map(n => n.id)).toEqual(['input:reads', 'one', 'trim', 'two', 'extra', 'output:result']);
  });

  it('tells what is different in a step', () => {
    const before = read({ one: step('reads') }, 'one');
    const after = read({
      one: step('reads', tool('t:2', {
        baseCommand: 'run2',
        requirements: { DockerRequirement: { dockerPull: 't:2' }, ResourceRequirement: { coresMin: 8, ramMin: 8000 }, EnvVarRequirement: { envDef: { FOLDER: 'y', MODE: 'fast' } } },
      }), { when: '$(inputs.n > 0)' }),
    }, 'one');
    const { differences } = compareWorkflows(before, after, { ignoreEnv: ['FOLDER'] }).steps.one;

    expect(differences).toEqual([
      { what: 'image', before: 't:1', after: 't:2' },
      { what: 'cores', before: '4', after: '8' },
      { what: 'command', before: 'run', after: 'run2' },
      { what: 'condition', before: undefined, after: '$(inputs.n > 0)' },
      { what: 'variable MODE', before: undefined, after: 'fast' },
    ]);
  });

  it('lists default values as settings, not as changes', () => {
    const before = read({ one: step('reads') }, 'one', { evalue: { type: 'float', default: 0.001 } });
    const after = read({ one: step('reads', tool('t:1', { inputs: { a: 'File', n: { type: 'int?', default: 5 } } })) }, 'one', { evalue: { type: 'float', default: 0.1 } });
    const result = compareWorkflows(before, after);

    expect(changes(result)).toEqual({ one: 'same' });
    expect(result.settings).toEqual([
      { step: undefined, name: 'evalue', before: '0.001', after: '0.1' },
      { step: 'one', name: 'n', before: '1', after: '5' },
    ]);
  });

  it('marks a sub-workflow when a step inside it changed', () => {
    const inner = (image: string) => ({
      class: 'Workflow',
      inputs: { a: 'File' },
      outputs: { b: { type: 'File', outputSource: 'y/b' } },
      steps: { x: step('a'), y: step('x/b', tool(image)) },
    });
    const wrap = (image: string) => read({ sub: { run: inner(image), in: { a: 'reads' }, out: ['b'] }, after: step('sub/b') }, 'after');
    const { steps } = compareWorkflows(wrap('t:1'), wrap('t:2'));

    expect(Object.fromEntries(Object.entries(steps).map(([id, s]) => [id, s.change]))).toEqual({ 'sub': 'changed', 'sub/x': 'same', 'sub/y': 'changed', 'after': 'same' });
    expect(steps.sub.differences).toEqual([]);
  });

  it('draws steps that swapped places without going round', () => {
    const before = read({ one: step('reads'), old: step('one/b'), two: step('old/b') }, 'two');
    const after = read({ two: step('reads'), one: step('two/b') }, 'one');
    const { model } = compareWorkflows(before, after);
    const kit = createRenderer(undefined, createMetro);
    const run = Object.fromEntries(['one', 'old', 'two'].map(id => [id, { state: 'removed' as const }]));

    expect(links(model)).toContain('one > old');
    expect(links(model)).not.toContain('old > two');
    expect(kit.draw(model, { ...kit.initialState(model), metro: true, run }).body).toContain('run removed');
  });
});
