import * as fs from 'fs';
import * as path from 'path';
import { Construct } from './ConstructCompat';
import { Workflow } from './Workflow';
import { WorkflowGraph } from './WorkflowGraph';

/**
 * Configuration for the App.
 */
export interface AppProps {
  /**
   * Directory where the synthesized files are written.
   *
   * @default 'dist'
   */
  readonly outdir?: string;

  /**
   * Also write a diagram of each workflow next to its CWL document: a Mermaid
   * diagram in `<id>.graph.md` and a Graphviz one in `<id>.graph.dot`.
   *
   * @default false
   */
  readonly diagrams?: boolean;
}

export interface SynthManifest {
  readonly outdir: string;
  readonly workflows: WorkflowManifestEntry[];
}

export interface WorkflowManifestEntry {
  readonly id: string;
  readonly files: string[];
}

export class App extends Construct {

  private _outdir: string;
  private _diagrams: boolean;

  public constructor(props?: AppProps) {
    super('app');
    this._outdir = props?.outdir ?? 'dist';
    this._diagrams = props?.diagrams ?? false;
  }

  public get outdir(): string {
    return this._outdir;
  }

  /**
   * Validate the construct tree and synthesize all workflows to CWL files.
   *
   * Each workflow gets its own subdirectory under the output directory.
   * Returns a manifest describing all files written, also saved as `manifest.json`.
   */
  synth(): SynthManifest {
    const workflows = this._nodesOf(Workflow) as Workflow[];
    if (workflows.length === 0) {
      throw new Error('App has no workflows. Add at least one Workflow before calling synth().');
    }

    // Validations registered with `node.addValidation()` anywhere in the tree.
    const errors = this.node.findAll()
      .flatMap(c => c.node.validate().map(message => `${c.node.path}: ${message}`));
    if (errors.length > 0) {
      throw new Error(`Validation failed:\n${errors.map(e => `  - ${e}`).join('\n')}`);
    }

    const manifest: WorkflowManifestEntry[] = [];
    for (const workflow of workflows) {
      const workflowDir = path.join(this._outdir, workflow.id);
      fs.mkdirSync(workflowDir, { recursive: true });
      const files = [workflow.serialize(workflowDir).main];

      if (this._diagrams) {
        const graph = WorkflowGraph.of(workflow);
        const markdownFile = path.join(workflowDir, `${workflow.id}.graph.md`);
        fs.writeFileSync(markdownFile, `# ${workflow.id}\n\n\`\`\`mermaid\n${graph.toMermaid()}\`\`\`\n`, 'utf8');
        const dotFile = path.join(workflowDir, `${workflow.id}.graph.dot`);
        fs.writeFileSync(dotFile, graph.toDot(), 'utf8');
        files.push(markdownFile, dotFile);
      }

      manifest.push({ id: workflow.id, files });
    }

    const result: SynthManifest = {
      outdir: this._outdir,
      workflows: manifest,
    };
    fs.writeFileSync(path.join(this._outdir, 'manifest.json'), JSON.stringify(result, null, 2), 'utf8');
    return result;
  }

}
