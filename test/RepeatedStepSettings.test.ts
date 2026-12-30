import { Conditional, Input, Tool, ToolConfig, Workflow } from '../src/lib';
import { Construct } from '../src/lib/ConstructCompat';

describe('Settings applied twice to a step', () => {
  it('keeps the first condition', () => {
    const tool = new Tool(new Workflow(new Construct('root'), 'wf'), 't');
    const [a, b] = [Input.bool(tool, 'a'), Input.bool(tool, 'b')];
    Conditional.step(tool).whenBooleanInputIs(a, true);
    Conditional.step(tool).whenBooleanInputIs(b, true);
    expect(tool.conditional?._expression).toBe('$(inputs.a == true)');
  });

  it('replaces the tool configuration', () => {
    const tool = new Tool(new Workflow(new Construct('root'), 'wf'), 't');
    ToolConfig.basic(tool).withBaseCommand(['x']).withLabel('first');
    ToolConfig.basic(tool).withLabel('second');
    expect(tool.toMap().baseCommand).toBeUndefined();
    expect(tool.label).toBe('second');
  });
});
