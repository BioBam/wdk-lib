import * as fs from 'fs';
import * as path from 'path';
import { Construct } from './ConstructCompat';
import { RequirementProps } from './Requirement';
import { StepClass } from './ToolClass';
import { Workflow } from './Workflow';
import { WorkflowGraph } from './WorkflowGraph';

/**
 * Configuration for the App.
 */
export interface AppProps {
  readonly outdir?: string;
  readonly defaultRegistry?: string;
  readonly defaultResources?: RequirementProps;
  /**
   * Also write `index.html`, a page to explore all the workflows of the app, and
   * for each workflow a picture (`<id>.svg`) and a Mermaid diagram (`<id>.graph.md`).
   *
   * @default false
   */
  readonly diagrams?: boolean;
}

export interface SynthManifest {
  readonly version: string;
  readonly outdir: string;
  readonly workflows: WorkflowManifestEntry[];
}

export interface WorkflowManifestEntry {
  readonly id: string;
  readonly files: string[];
}

export class App extends Construct {

  private _outdir: string;
  private _defaultRegistry?: string;
  private _defaultResources?: RequirementProps;
  private _diagrams: boolean = false;

  public constructor(props?: AppProps | string) {
    super('app');
    if (typeof props === 'string') {
      this._outdir = props;
    } else {
      this._outdir = props?.outdir ?? 'dist';
      this._defaultRegistry = props?.defaultRegistry;
      this._defaultResources = props?.defaultResources;
      this._diagrams = props?.diagrams ?? false;
    }
  }

  /**
   * Validate the construct tree and synthesize all workflows to CWL files.
   *
   * Each workflow gets its own subdirectory under the output directory.
   * Returns a manifest describing all files written.
   */
  synth(): SynthManifest {
    const workflows = this._nodesOf(Workflow) as Workflow[];
    if (workflows.length === 0) {
      throw new Error('App has no workflows. Add at least one Workflow before calling synth().');
    }

    const errors = this.validate(workflows);
    if (errors.length > 0) {
      throw new Error(`Validation failed:\n${errors.map(e => `  - ${e}`).join('\n')}`);
    }

    const manifest: WorkflowManifestEntry[] = [];
    const graphs: WorkflowGraph[] = [];

    for (const workflow of workflows) {
      const workflowDir = path.join(this._outdir, workflow.id);
      fs.mkdirSync(workflowDir, { recursive: true });
      const files: string[] = [];

      for (const step of workflow.steps) {
        const synthFiles = step.serialize(workflowDir);
        files.push(synthFiles.main);
      }
      if (workflow.steps.length > 1 || workflow.inputs.length > 0 || workflow.outputs.length > 0) {
        const synthFiles = workflow.serialize(workflowDir);
        files.push(synthFiles.main);
      }
      if (this._diagrams) {
        const graph = WorkflowGraph.of(workflow);
        const markdownFile = path.join(workflowDir, `${workflow.id}.graph.md`);
        fs.writeFileSync(markdownFile, `# ${workflow.id}\n\n\`\`\`mermaid\n${graph.toMermaid()}\`\`\`\n`, 'utf8');
        const svgFile = path.join(workflowDir, `${workflow.id}.svg`);
        fs.writeFileSync(svgFile, graph.toSvg(), 'utf8');
        graphs.push(graph);
        files.push(markdownFile, svgFile);
      }
      manifest.push({ id: workflow.id, files });
    }

    if (this._diagrams) {
      fs.writeFileSync(path.join(this._outdir, 'index.html'), WorkflowGraph.page('Workflows', graphs), 'utf8');
    }

    const result: SynthManifest = {
      version: '1.0',
      outdir: this._outdir,
      workflows: manifest,
    };

    const manifestPath = path.join(this._outdir, 'manifest.json');
    fs.mkdirSync(this._outdir, { recursive: true });
    fs.writeFileSync(manifestPath, JSON.stringify(result, null, 2), 'utf8');

    return result;
  }

  private validate(workflows: Workflow[]): string[] {
    // Validations registered with `node.addValidation()` anywhere in the tree.
    const errors: string[] = this.node.findAll()
      .flatMap(c => c.node.validate().map(message => `${c.node.path}: ${message}`));
    for (const workflow of workflows) {
      if (!workflow.id) {
        errors.push('Workflow is missing an id.');
      }
      for (const step of workflow.steps) {
        if (step._toCwlObject && typeof step._toCwlObject === 'function') {
          if ((step as any).stepClass === StepClass.COMMAND_LINE_TOOL) {
            if ((step as any).config?.baseCommand?.length === 0) {
              errors.push(`Tool '${step.id}' in workflow '${workflow.id}' has no baseCommand.`);
            }
          }
        }
      }
    }
    return errors;
  }

  public get outdir(): string {
    return this._outdir;
  }

  public get defaultRegistry(): string | undefined {
    return this._defaultRegistry;
  }

  public get defaultResources(): RequirementProps | undefined {
    return this._defaultResources;
  }

}