import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { CwlStep, Input, Output, Tool, ToolConfig, TypeOut, Workflow } from '../src/lib';

/** A tool as someone else may have written it: older CWL, with fields that the WDK has no classes for. */
const INDEX = `
cwlVersion: v1.0
class: CommandLineTool
label: Index a BAM file
$namespaces: { edam: "http://edamontology.org/", s: "https://schema.org/" }
s:license: MIT
baseCommand: [samtools, index]
stdout: index.log
successCodes: [0, 2]
hints:
  DockerRequirement: { dockerPull: "quay.io/biocontainers/samtools:1.14--hb421002_0" }
  SoftwareRequirement: { packages: { samtools: { version: ["1.14"] } } }
inputs:
  bam: { type: File, format: edam:format_2572, secondaryFiles: .csi, inputBinding: { position: 2 } }
  threads: { type: int?, inputBinding: { prefix: -@ } }
  level: { type: int, default: 6 }
outputs:
  indexed: { type: File, secondaryFiles: [.bai, .log?], outputBinding: { glob: $(inputs.bam.basename) } }
  log: stdout
`;
const PIPELINE = {
  cwlVersion: 'v1.2',
  class: 'Workflow',
  id: 'pipeline',
  requirements: { InlineJavascriptRequirement: {}, ScatterFeatureRequirement: {}, ResourceRequirement: { ramMin: 100 } },
  inputs: { reads: 'File[]' },
  outputs: { sorted: { type: 'File[]', outputSource: 'sort/bam' } },
  steps: {
    sort: {
      run: {
        class: 'CommandLineTool',
        baseCommand: 'sort',
        requirements: { ResourceRequirement: { ramMin: 900 } },
        inputs: { sam: 'File' },
        outputs: { bam: { type: 'File', outputBinding: { glob: '*.bam' } } },
      },
      scatter: 'sam',
      in: { sam: 'reads' },
      out: ['bam'],
    },
  },
};

/** A workflow with one step of its own, for the imported one to link to. */
function workflowWithSort(): { workflow: Workflow; bam: Output; bams: Output } {
  const workflow = Workflow.create('demo');
  const sort = new Tool(workflow, 'sort');
  ToolConfig.basic(sort).withBaseCommand(['samtools', 'sort']);
  return { workflow, bam: Output.file(sort, 'bam').withGlob('*.bam'), bams: Output.fileArray(sort, 'bams').withGlob('*.bam') };
}

describe('CwlStep', () => {
  let folder: string;
  let index: string;
  beforeAll(() => {
    folder = fs.mkdtempSync(path.join(os.tmpdir(), 'wdk-cwl-'));
    index = path.join(folder, 'index.cwl');
    fs.writeFileSync(index, INDEX);
  });
  afterAll(() => fs.rmSync(folder, { recursive: true }));

  it('links like any other step and keeps the CWL', () => {
    const { workflow, bam } = workflowWithSort();
    const step = CwlStep.fromFile(workflow, 'index', index);
    step.input('bam').linkTo(bam);
    Output.fromStepOutput(workflow, step.output('indexed'));

    const { steps, outputs } = workflow.toMap();
    expect(steps[1]).toMatchObject({ id: 'index', in: [{ id: 'bam', source: 'sort/bam' }], out: ['indexed'] });
    expect(steps[1].run).toMatchObject({ id: 'index', baseCommand: ['samtools', 'index'], stdout: 'index.log', successCodes: [0, 2] });
    expect(steps[1].run.hints.map((h: any) => h.class)).toEqual(expect.arrayContaining(['DockerRequirement', 'SoftwareRequirement']));
    expect(outputs[0]).toMatchObject({ outputSource: 'index/indexed', type: 'File', secondaryFiles: [{ pattern: '.bai' }, { pattern: '.log', required: false }] });
  });

  it('leaves out what only works in the original file', () => {
    const { run } = (() => {
      const { workflow } = workflowWithSort();
      CwlStep.fromFile(workflow, 'index', index);
      return workflow.toMap().steps[1];
    })();

    expect(Object.keys(run).filter(k => /[:$]|cwlVersion/.test(k))).toEqual([]);
    // Files of WDK steps have no format, and an input with a format would refuse them.
    expect(run.inputs[0].format).toBeUndefined();
  });

  it('keeps the network and the directory listings that a CWL v1.0 tool has', () => {
    const hints = (cwlVersion: string) => {
      const { workflow } = workflowWithSort();
      return CwlStep.fromMap(workflow, 'x', { cwlVersion, class: 'CommandLineTool', baseCommand: 'ls', inputs: [], outputs: [] }).toMap().hints;
    };

    expect(hints('v1.0')).toEqual([{ class: 'NetworkAccess', networkAccess: true }, { class: 'LoadListingRequirement', loadListing: 'deep_listing' }]);
    expect(hints('v1.2')).toBeUndefined();
    expect(() => hints('v2.0')).toThrow('CWL v2.0 is not supported');
  });

  it('hands its inputs on to the workflow with everything that belongs to them', () => {
    const { workflow } = workflowWithSort();
    const step = CwlStep.fromFile(workflow, 'index', index);
    ['bam', 'threads', 'level'].forEach(id => Input.fromStepInput(workflow, step.input(id)));

    expect(workflow.toMap().inputs).toEqual([
      { id: 'bam', type: 'File', secondaryFiles: [{ pattern: '.csi', required: true }] },
      { id: 'threads', type: ['null', 'int'] },
      { id: 'level', type: 'int', default: 6 },
    ]);
  });

  it('writes named types where they are used', () => {
    const { workflow } = workflowWithSort();
    const strand = { name: '#types.yml/Strand', type: 'enum', symbols: ['#types.yml/Strand/forward', '#types.yml/Strand/reverse'] };
    const reads = { name: '#types.yml/Reads', type: 'record', fields: [{ name: '#types.yml/Reads/fq', type: 'File' }, { name: '#types.yml/Reads/strand', type: '#types.yml/Strand' }] };
    const step = CwlStep.fromMap(workflow, 'align', {
      cwlVersion: 'v1.2',
      class: 'CommandLineTool',
      requirements: [{ class: 'SchemaDefRequirement', types: [strand, reads] }],
      inputs: [{ id: '#main/reads', type: { type: 'array', items: '#types.yml/Reads' } }, { id: '#main/strand', type: ['null', '#types.yml/Strand'] }],
      outputs: [],
    });
    step.inputs.forEach(i => Input.fromStepInput(workflow, i));

    const choice = { type: 'enum', symbols: ['forward', 'reverse'] };
    const { inputs, steps } = workflow.toMap();
    expect(inputs.map((i: any) => i.type)).toMatchObject([
      { type: 'array', items: { type: 'record', fields: [{ name: 'fq', type: 'File' }, { name: 'strand', type: choice }] } },
      ['null', choice],
    ]);
    expect(steps[1].run.requirements).toEqual([]);
  });

  it('takes one step out of a workflow, with the requirements it had there', () => {
    const { workflow } = workflowWithSort();
    const run = CwlStep.fromMap(workflow, 'mine', PIPELINE, { step: 'sort' }).toMap();

    expect(run).toMatchObject({ id: 'mine', class: 'CommandLineTool', baseCommand: 'sort' });
    expect(run.requirements).toEqual([{ class: 'ResourceRequirement', ramMin: 900 }, { class: 'InlineJavascriptRequirement' }]);
    expect(() => CwlStep.fromMap(workflow, 'other', PIPELINE, { step: 'merge' })).toThrow('no step of "pipeline" called "merge". There is: sort.');
  });

  it('says what is wrong with a name or a file', () => {
    const { workflow } = workflowWithSort();
    const step = CwlStep.fromFile(workflow, 'index', index);

    expect(() => step.input('sam')).toThrow('There is no input of "index" called "sam". There is: bam, threads, level.');
    expect(() => step.output('bai')).toThrow('There is: indexed, log.');
    expect(() => CwlStep.fromMap(workflow, 'far', { ...PIPELINE, steps: { a: { run: 'other.cwl', in: {}, out: [] } } })).toThrow('scripts/import-cwl.js');
    expect(workflow.steps.map(s => s.id)).toEqual(['sort', 'index']);
  });
});

describe('Parameters with several types', () => {
  it('can be inputs and outputs of a workflow', () => {
    const { workflow } = workflowWithSort();
    const step = CwlStep.fromMap(workflow, 'x', {
      cwlVersion: 'v1.2', class: 'CommandLineTool', baseCommand: 'ls', inputs: { value: ['null', 'string', 'File[]'], needed: ['int', 'float'] }, outputs: [],
    });
    step.inputs.forEach(i => Input.fromStepInput(workflow, i));
    Output.custom(workflow, 'result', TypeOut.string().combineWith(TypeOut.int())).makeOptional(true);

    const first = workflow.toMap();
    expect(first.inputs.map((i: any) => i.type)).toEqual([['string', { type: 'array', items: 'File' }, 'null'], ['int', 'float']]);
    expect(first.outputs[0].type).toEqual(['string', 'int', 'null']);
    // Exporting does not change the workflow.
    expect(workflow.toMap()).toEqual(first);
  });
});

describe('checkLinks', () => {
  /** Links the output of a step to an input of the given type. */
  const check = (type: any, from: 'bam' | 'bams' = 'bam', change: (step: any, sort: any) => void = () => undefined) => {
    const { workflow, ...outputs } = workflowWithSort();
    const step = CwlStep.fromMap(workflow, 'use', { cwlVersion: 'v1.2', class: 'CommandLineTool', baseCommand: 'ls', inputs: { x: type }, outputs: {} });
    step.input('x').linkTo(outputs[from]);
    const original = workflow.toMap.bind(workflow);
    workflow.toMap = () => {
      const map = original();
      change(map.steps[1], map.steps[0]);
      return map;
    };
    return workflow.checkLinks();
  };

  it.each<[string, any, 'bam' | 'bams', ((step: any, sort: any) => void) | undefined]>([
    ['the same type', 'File', 'bam', undefined],
    ['an optional input', 'File?', 'bam', undefined],
    ['one of several types', ['string', 'File'], 'bam', undefined],
    ['anything', 'Any', 'bams', undefined],
    ['a list', 'File[]', 'bams', undefined],
    ['a scatter over a list', 'File', 'bams', step => { step.scatter = 'x'; }],
    ['the results of a scatter', 'File[]', 'bam', (_, sort) => { sort.scatter = 'y'; }],
    ['a skipped step with an optional input', 'File?', 'bam', (_, sort) => { sort.when = '$(inputs.y)'; }],
    ['one of several sources', 'File', 'bam', step => { step.in[0] = { id: 'x', source: ['sort/bam', 'sort/bam'], pickValue: 'first_non_null' }; }],
    ['a value from an expression', 'int', 'bam', step => { step.in[0].valueFrom = '$(self.size)'; }],
  ])('accepts %s', (_, type, from, change) => {
    expect(check(type, from, change)).toEqual([]);
  });

  it.each<[string, any, 'bam' | 'bams', ((step: any, sort: any) => void) | undefined, string]>([
    ['another type', 'int', 'bam', undefined, 'error: use/x: It needs int, but sort/bam is File.'],
    ['a list for one file', 'File', 'bams', undefined,
      'error: use/x: It needs File, but sort/bams is a list of File. A scatter over this input runs the step once per item.'],
    ['one file for a list', 'File[]', 'bam', undefined, 'error: use/x: It needs a list of File, but sort/bam is File.'],
    ['a scatter over one file', 'File', 'bam', step => { step.scatter = 'x'; },
      'error: use/x: The step runs once per item, which needs a list, but sort/bam is File.'],
    ['a step that may be skipped', 'File', 'bam', (_, sort) => { sort.when = '$(inputs.y)'; },
      'warning: use/x: It needs File, but sort/bam is File or nothing. It may be missing.'],
    ['several sources for one file', 'File', 'bam', step => { step.in[0] = { id: 'x', source: ['sort/bam', 'sort/bam'] }; },
      'error: use/x: It needs File, but sort/bam, sort/bam is a list of File. A scatter over this input runs the step once per item.'],
    ['a list with empty places', 'File[]', 'bam', (_, sort) => { sort.scatter = 'y'; sort.when = '$(inputs.y)'; sort.run.outputs[0].type = 'File?'; },
      'warning: use/x: It needs a list of File, but sort/bam is a list of File with empty places or nothing.'],
    ['a missing index', { type: 'File', secondaryFiles: ['.bai', '.log?'] }, 'bam', undefined,
      'warning: use/x: It needs .bai next to the file, but sort/bam does not say that it brings it.'],
    ['no connection', 'File', 'bam', step => { step.in = []; }, 'error: use/x: It needs File, but it is not connected.'],
    ['an unknown source', 'File', 'bam', step => { step.in[0].source = 'sort/sam'; }, 'error: use/x: There is no "sort/sam".'],
  ])('reports %s', (_, type, from, change, message) => {
    expect(check(type, from, change)).toEqual([message]);
  });

  it('looks into sub-workflows and at the outputs of the workflow', () => {
    const { workflow, bam } = workflowWithSort();
    const step = CwlStep.fromMap(workflow, 'pipeline', { ...PIPELINE, steps: { sort: { ...PIPELINE.steps.sort, scatter: undefined } } });
    step.input('reads').linkTo(bam);
    Output.string(workflow, 'text').linkTo(bam);

    expect(workflow.checkLinks().map(p => p.split(': ').slice(0, 2).join(' '))).toEqual(
      ['error pipeline/reads', 'error pipeline/sort/sam', 'error pipeline/sorted', 'error text']);
  });
});
