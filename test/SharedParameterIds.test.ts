import { Input, Output, Tool, Workflow, WorkflowGraph, WorkflowValues } from '../src/lib';
import { Construct } from '../src/lib/ConstructCompat';

describe('An input and an output with the same id', () => {
  const build = (outputFirst: boolean) => {
    const w = new Workflow(new Construct('root'), 'wf');
    const tool = new Tool(w, 'pre');
    const make = [() => Input.fileArray(tool, 'inputFiles'), () => Output.file(tool, 'inputFiles')];
    (outputFirst ? make.reverse() : make).forEach(f => f());
    return { w, tool };
  };

  it.each([false, true])('keeps both ids in the CWL (output first: %s)', outputFirst => {
    const map = build(outputFirst).tool.toMap();
    expect(map.inputs.map((i: any) => i.id)).toEqual(['inputFiles']);
    expect(map.outputs.map((o: any) => o.id)).toEqual(['inputFiles']);
  });

  it('keeps both ids when they are promoted to the workflow', () => {
    const { w, tool } = build(false);
    Input.fromStepInput(w, tool.inputs[0]);
    Output.fromStepOutput(w, tool.outputs[0]);
    expect(w.inputs.map(i => i.id)).toEqual(['inputFiles']);
    expect(w.outputs.map(o => o.id)).toEqual(['inputFiles']);
    expect(WorkflowGraph.of(w).edges).toHaveLength(2);
  });

  it('still rejects two inputs with the same id', () => {
    const { tool } = build(false);
    expect(() => Input.file(tool, 'inputFiles')).toThrow('There is already a Construct');
  });
});

describe('Steps that share a parameter name', () => {
  it('promotes each one to the workflow under its own id', () => {
    const w = new Workflow(new Construct('root'), 'wf');
    const [pre, post] = ['pre', 'post'].map(id => Input.string(new Tool(w, id), 'enabled'));
    Input.fromStepInput(w, Input.string(new Tool(w, 'main'), 'enabled'));
    const values = WorkflowValues.create(w).addInput(pre, 'a').addInput(post, 'b');
    expect(w.inputs.map(i => i.id)).toEqual(['enabled', 'pre.enabled', 'post.enabled']);
    expect(values.toMap()).toEqual({ 'pre.enabled': 'a', 'post.enabled': 'b' });
  });
});
