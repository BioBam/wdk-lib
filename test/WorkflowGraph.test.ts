import { CdHitWorkflow } from '../src/examples/CdHitWorkflow';
import { RnaseqWorkflow } from '../src/examples/rnaseq';
import { Conditional, GraphNodeKind, Input, Output, Tool, Workflow, WorkflowGraph } from '../src/lib';
import { Construct } from '../src/lib/ConstructCompat';

class ProducerTool extends Tool {
  public fileOut: Output;
  constructor(scope: Workflow, id: string) {
    super(scope, id);
    this.fileOut = Output.file(this, 'fileOut');
  }
}

class ConsumerTool extends Tool {
  public fileIn: Input;
  public enabled: Input;
  constructor(scope: Workflow, id: string) {
    super(scope, id);
    this.fileIn = Input.file(this, 'fileIn');
    this.enabled = Input.bool(this, 'enabled');
  }
}

describe('Links in the construct tree', () => {

  it('records each link as a construct dependency, consumer on producer', () => {
    const w = new Workflow(new Construct('root'), 'wf');
    const producer = new ProducerTool(w, 'producer');
    const consumer = new ConsumerTool(w, 'consumer');
    consumer.fileIn.linkTo(producer.fileOut);

    expect(consumer.fileIn.node.dependencies).toEqual([producer.fileOut]);
    expect(producer.fileOut.node.dependencies).toEqual([]);
  });

  it('renames with as() without changing the construct path', () => {
    const w = new Workflow(new Construct('root'), 'wf');
    const producer = new ProducerTool(w, 'producer');
    const output = Output.fromStepOutput(w, producer.fileOut).as('result');

    expect(output.id).toBe('result');
    expect(output.node.id).toBe('fileOut');
    expect(output.path).toBe('root/wf/fileOut');
  });

  it('suffixes ids deterministically when the scope already uses them', () => {
    const w = new Workflow(new Construct('root'), 'wf');
    const producer = new ProducerTool(w, 'producer');
    const first = Output.fromStepOutput(w, producer.fileOut);
    const second = Output.fromStepOutput(w, producer.fileOut);

    expect([first.id, second.id]).toEqual(['fileOut', 'fileOut_2']);
  });

  it('generates the same CWL every time', () => {
    const build = () => new RnaseqWorkflow(new Construct('root'), 'rnaseq').toMap();
    expect(build()).toEqual(build());
  });
});

describe('WorkflowGraph', () => {

  it('draws steps, nested sub-workflows and data links', () => {
    const wf = new RnaseqWorkflow(new Construct('root'), 'rnaseq');
    const graph = WorkflowGraph.of(wf);
    const node = (label: string) => graph.nodes.find(n => n.label === label)!;
    const edge = (from: string, to: string) => graph.edges.find(e => e.source === node(from).id && e.target === node(to).id);

    const alignment = node('alignment');
    expect(alignment.kind).toBe(GraphNodeKind.WORKFLOW);
    expect(alignment.scattered).toBe(true);
    expect(node('STAR aligner').parent).toBe(alignment.id);
    expect(node('output-subdirs').kind).toBe(GraphNodeKind.EXPRESSION_TOOL);
    expect(node('gtf').dataType).toBe('File');
    expect(node('dirs').dataType).toBe('Directory[]');

    expect(edge('STAR aligner', 'samtools index')?.label).toBe('alignment');
    expect(edge('gtf', 'featureCounts')).toBeDefined();
    // The output has the step output's name, so the edge needs no label.
    expect(edge('featureCounts', 'featurecounts')?.label).toBeUndefined();
  });

  it('renders Mermaid and DOT', () => {
    const graph = WorkflowGraph.of(new RnaseqWorkflow(new Construct('root'), 'rnaseq'));
    expect(graph.toMermaid()).toMatchSnapshot();
    expect(graph.toDot()).toMatchSnapshot();
  });

  it('can fold scalar workflow inputs into one node', () => {
    const wf = new CdHitWorkflow(new Construct('root'), 'cdhit');
    const graph = WorkflowGraph.of(wf, { collapseParameters: true });

    const parameters = graph.nodes.filter(n => n.kind === GraphNodeKind.PARAMETERS);
    expect(parameters.map(n => n.label)).toEqual(['13 parameters']);
    expect(graph.nodes.filter(n => n.kind === GraphNodeKind.INPUT).map(n => n.label)).toEqual(['input_fasta']);
    expect(WorkflowGraph.of(wf).nodes.filter(n => n.kind === GraphNodeKind.INPUT)).toHaveLength(14);
  });

  it('marks conditional steps', () => {
    const w = new Workflow(new Construct('root'), 'wf');
    const enabled = Input.bool(w, 'enabled');
    const consumer = new ConsumerTool(w, 'consumer');
    consumer.enabled.linkTo(enabled);
    Conditional.step(consumer).whenBooleanInputIs(consumer.enabled, true);

    const graph = WorkflowGraph.of(w);
    expect(graph.nodes.find(n => n.label === 'consumer')?.conditional).toBe(true);
    expect(graph.toMermaid()).toContain('class n_consumer conditional');
    expect(graph.toDot()).toContain('style="rounded,filled,dashed"');
  });
});
