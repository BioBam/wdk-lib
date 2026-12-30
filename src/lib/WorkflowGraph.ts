import { IConstruct } from 'constructs';
import { Output } from './Output';
import { StepConstruct } from './StepConstruct';
import { StepClass } from './ToolClass';
import { buildViewerModel, typeName, ViewerModel } from './viewer/model';
import { htmlFile, svgFile } from './viewer/page';
import { Workflow } from './Workflow';

/**
 * What a node of a workflow graph stands for.
 */
export enum GraphNodeKind {
  /** An input parameter of a workflow. */
  INPUT = 'input',
  /** An output parameter of a workflow. */
  OUTPUT = 'output',
  /** Several scalar workflow inputs shown as one node, see `collapseParameters`. */
  PARAMETERS = 'parameters',
  /** A CommandLineTool step. */
  TOOL = 'tool',
  /** An ExpressionTool step. */
  EXPRESSION_TOOL = 'expression-tool',
  /** A sub-workflow step, drawn as a group holding its own nodes. */
  WORKFLOW = 'workflow',
}

/**
 * A node of a workflow graph.
 */
export interface GraphNode {
  /** Identifier of the node in the graph, stable across synth runs. */
  readonly id: string;
  /** Text shown for the node: the step label, or the step or parameter id. */
  readonly label: string;
  readonly kind: GraphNodeKind;
  /** Construct path of the step or parameter this node stands for. */
  readonly path: string;
  /** Id of the sub-workflow node that contains this node; absent at the top level. */
  readonly parent?: string;
  /** Data type of an input or output, e.g. `File[]`. */
  readonly dataType?: string;
  /** Whether the step is scattered. */
  readonly scattered?: boolean;
  /** Whether the step only runs when a condition holds. */
  readonly conditional?: boolean;
}

/**
 * A data link between two nodes of a workflow graph.
 */
export interface GraphEdge {
  readonly source: string;
  readonly target: string;
  /** Names of the step outputs carried along this edge. */
  readonly label?: string;
}

export interface WorkflowGraphOptions {
  /**
   * Show the scalar inputs of each workflow (anything but File and Directory)
   * as a single node, which keeps workflows with many settings readable.
   *
   * @default false
   */
  readonly collapseParameters?: boolean;
}

export interface WorkflowSvgOptions {
  /**
   * Draw the content of every sub-workflow and service.
   *
   * @default false
   */
  readonly expandAll?: boolean;

  /**
   * Draw the steps from top to bottom instead of left to right.
   *
   * @default false
   */
  readonly vertical?: boolean;

  /**
   * Draw a metro map: steps are stations, and each route through the workflow is a coloured line.
   *
   * @default false
   */
  readonly metro?: boolean;

  /**
   * Use the dark colors.
   *
   * @default false
   */
  readonly dark?: boolean;
}

/**
 * The data flow of a workflow, built from its construct tree.
 *
 * Steps and parameters come from the tree, and edges from the construct
 * dependencies that `linkTo()` records, so the graph shows what the generated
 * CWL wires together. Sub-workflows are nested groups.
 *
 * @example
 * const graph = WorkflowGraph.of(myWorkflow);
 * fs.writeFileSync('workflow.html', graph.toHtml()); // interactive page
 * fs.writeFileSync('workflow.svg', graph.toSvg()); // picture for a document
 */
export class WorkflowGraph {

  public static of(workflow: Workflow, options?: WorkflowGraphOptions): WorkflowGraph {
    return new WorkflowGraph(workflow, options ?? {});
  }

  /**
   * One interactive page to explore several workflows. The page is a single
   * file that works offline.
   *
   * @param title Shown at the top of the page.
   * @param graphs The workflows to include.
   */
  public static page(title: string, graphs: WorkflowGraph[]): string {
    return htmlFile(graphs.map(graph => graph.model), title);
  }

  private readonly _nodes: GraphNode[] = [];
  private readonly _edges: GraphEdge[] = [];
  /** The graph node each Input and Output construct belongs to. */
  private readonly ports = new Map<IConstruct, GraphNode>();
  private readonly rootPath: string;
  private readonly model: ViewerModel;

  private constructor(private readonly root: Workflow, private readonly options: WorkflowGraphOptions) {
    this.rootPath = root.path;
    // Generates the CWL first: some links are only made at that point.
    this.model = buildViewerModel(root);
    this.addWorkflow(root, undefined);
    this.addEdges();
  }

  public get nodes(): GraphNode[] {
    return this._nodes;
  }

  public get edges(): GraphEdge[] {
    return this._edges;
  }

  /**
   * An interactive page: open and close sub-workflows, search, follow the data
   * and read how each step runs, down to the generated CWL. It is a single file
   * that works offline.
   */
  public toHtml(): string {
    return htmlFile([this.model], this.model.label);
  }

  /**
   * The same diagram as a picture, for a README or a manual. Needs no other program.
   */
  public toSvg(options?: WorkflowSvgOptions): string {
    return svgFile(this.model, options ?? {});
  }

  /**
   * Render the graph as a Mermaid flowchart, which GitHub and many Markdown
   * viewers draw from a fenced `mermaid` code block.
   */
  public toMermaid(): string {
    const lines = ['flowchart LR'];
    const addNodes = (parent: string | undefined, indent: string) => {
      for (const node of this._nodes.filter(n => n.parent === parent)) {
        if (node.kind === GraphNodeKind.WORKFLOW) {
          lines.push(`${indent}subgraph ${node.id}["${mermaidLabel(node)}"]`);
          addNodes(node.id, indent + '  ');
          lines.push(`${indent}end`);
        } else {
          const [open, close] = MERMAID_SHAPES[node.kind];
          lines.push(`${indent}${node.id}${open}"${mermaidLabel(node)}"${close}`);
        }
      }
    };
    addNodes(undefined, '  ');

    for (const edge of this._edges) {
      const label = edge.label ? `|"${mermaidText(edge.label)}"|` : '';
      lines.push(`  ${edge.source} -->${label} ${edge.target}`);
    }

    for (const [className, style] of Object.entries(MERMAID_CLASSES)) {
      lines.push(`  classDef ${className} ${style}`);
    }
    const classes = new Map<string, string[]>();
    for (const node of this._nodes) {
      for (const className of nodeClasses(node)) {
        classes.set(className, [...(classes.get(className) ?? []), node.id]);
      }
    }
    for (const [className, ids] of classes) {
      lines.push(`  class ${ids.join(',')} ${className}`);
    }
    return lines.join('\n') + '\n';
  }

  /**
   * Render the graph in the Graphviz DOT language, to turn into SVG or PNG
   * with `dot -Tsvg workflow.dot -o workflow.svg`.
   */
  public toDot(): string {
    const lines = [
      `digraph "${dotText(this.root.id)}" {`,
      '  rankdir=LR;',
      `  graph [fontname="${FONT}", fontsize=12, nodesep=0.3, ranksep=0.6];`,
      `  node [fontname="${FONT}", fontsize=11, style="filled", penwidth=1.2];`,
      `  edge [fontname="${FONT}", fontsize=9, color="#78909c", fontcolor="#546e7a"];`,
    ];
    const addNodes = (parent: string | undefined, indent: string) => {
      for (const node of this._nodes.filter(n => n.parent === parent)) {
        const style = DOT_STYLES[node.kind];
        const lineStyle = node.conditional ? ',dashed' : '';
        if (node.kind === GraphNodeKind.WORKFLOW) {
          lines.push(`${indent}subgraph "cluster_${node.id}" {`);
          lines.push(`${indent}  label=<${dotLabel(node)}>; style="${style.style}${lineStyle}"; ` +
            `fillcolor="${style.fill}"; color="${style.stroke}"; penwidth=${node.scattered ? 2.5 : 1.2};`);
          addNodes(node.id, indent + '  ');
          lines.push(`${indent}}`);
        } else {
          lines.push(`${indent}"${node.id}" [label=<${dotLabel(node)}>, shape=${style.shape}, ` +
            `style="${style.style}${lineStyle}", fillcolor="${style.fill}", color="${style.stroke}"` +
            `${node.scattered ? ', peripheries=2' : ''}];`);
        }
      }
    };
    addNodes(undefined, '  ');

    for (const edge of this._edges) {
      const label = edge.label ? ` [label="${dotText(edge.label)}"]` : '';
      lines.push(`  "${edge.source}" -> "${edge.target}"${label};`);
    }
    lines.push('}');
    return lines.join('\n') + '\n';
  }

  private addWorkflow(workflow: Workflow, parent: GraphNode | undefined) {
    const parameters = this.options.collapseParameters
      ? workflow.inputs.filter(input => !input.containsFileOrDirectory())
      : [];
    if (parameters.length > 1) {
      const node = this.addNode({
        kind: GraphNodeKind.PARAMETERS,
        label: `${parameters.length} parameters`,
        path: `${workflow.path}/parameters`,
        parent: parent?.id,
      });
      parameters.forEach(input => this.ports.set(input, node));
    }

    for (const input of workflow.inputs.filter(i => !this.ports.has(i))) {
      this.ports.set(input, this.addNode({
        kind: GraphNodeKind.INPUT,
        label: input.id,
        path: input.path,
        parent: parent?.id,
        dataType: typeName(input._type) + (input.optional ? '?' : ''),
      }));
    }

    for (const step of workflow.steps) {
      if (!(step instanceof StepConstruct)) {
        continue;
      }
      const common = {
        label: step.label ?? step.id,
        path: step.path,
        parent: parent?.id,
        scattered: step.scatter !== undefined,
        conditional: step.conditional?._expression !== undefined,
      };
      if (step instanceof Workflow) {
        this.addWorkflow(step, this.addNode({ kind: GraphNodeKind.WORKFLOW, ...common }));
      } else {
        const kind = step.stepClass === StepClass.EXPRESSION_TOOL ? GraphNodeKind.EXPRESSION_TOOL : GraphNodeKind.TOOL;
        const node = this.addNode({ kind, ...common });
        [...step.inputs, ...step.outputs].forEach(port => this.ports.set(port, node));
      }
    }

    for (const output of workflow.outputs) {
      this.ports.set(output, this.addNode({
        kind: GraphNodeKind.OUTPUT,
        label: output.id,
        path: output.path,
        parent: parent?.id,
        dataType: typeName(output._type),
      }));
    }
  }

  private addNode(props: Omit<GraphNode, 'id'>): GraphNode {
    // Ids derive from the construct path below the root workflow, so they stay
    // stable and readable as the workflow changes.
    const relative = props.path === this.rootPath ? 'root' : props.path.substring(this.rootPath.length + 1);
    const base = `n_${relative.replace(/[^A-Za-z0-9]/g, '_')}`;
    let id = base;
    for (let n = 2; this._nodes.some(node => node.id === id); n++) {
      id = `${base}_${n}`;
    }
    const node: GraphNode = { id, ...props };
    this._nodes.push(node);
    return node;
  }

  private addEdges() {
    const edges = new Map<string, { source: GraphNode; target: GraphNode; labels: string[] }>();
    for (const [port, target] of this.ports) {
      for (const dependency of port.node.dependencies) {
        const source = this.ports.get(dependency);
        if (!source || source === target) {
          continue;
        }
        const key = `${source.id} ${target.id}`;
        let edge = edges.get(key);
        if (!edge) {
          edge = { source, target, labels: [] };
          edges.set(key, edge);
        }
        // Name the step outputs the data comes from; workflow parameters are
        // nodes of their own, and an output of the same name needs no label.
        const fromStep = source.kind === GraphNodeKind.TOOL || source.kind === GraphNodeKind.EXPRESSION_TOOL;
        if (!fromStep || !(dependency instanceof Output)) {
          continue;
        }
        const sameAsTarget = target.kind === GraphNodeKind.OUTPUT && target.label === dependency.id;
        if (!sameAsTarget && !edge.labels.includes(dependency.id)) {
          edge.labels.push(dependency.id);
        }
      }
    }
    for (const { source, target, labels } of edges.values()) {
      this._edges.push({ source: source.id, target: target.id, label: labels.length > 0 ? labels.join(', ') : undefined });
    }
  }
}

function details(node: GraphNode): string[] {
  const lines = node.dataType ? [node.dataType] : [];
  if (node.scattered) {
    lines.push('scatter');
  }
  if (node.conditional) {
    lines.push('conditional');
  }
  return lines;
}

function nodeClasses(node: GraphNode): string[] {
  const classes = [MERMAID_CLASS_OF[node.kind]];
  if (node.scattered) {
    classes.push('scattered');
  }
  if (node.conditional) {
    classes.push('conditional');
  }
  return classes;
}

function mermaidText(text: string): string {
  return text.replace(/"/g, '#quot;').replace(/</g, '#lt;').replace(/>/g, '#gt;');
}

function mermaidLabel(node: GraphNode): string {
  return [mermaidText(node.label), ...details(node).map(d => `<i>${mermaidText(d)}</i>`)].join('<br/>');
}

function dotText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function dotHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function dotLabel(node: GraphNode): string {
  const extra = details(node).map(d => `<BR/><FONT POINT-SIZE="9" COLOR="#607d8b">${dotHtml(d)}</FONT>`);
  return `${dotHtml(node.label)}${extra.join('')}`;
}

const FONT = 'Helvetica,Arial,sans-serif';

const MERMAID_SHAPES: { [kind: string]: [string, string] } = {
  [GraphNodeKind.INPUT]: ['[/', '/]'],
  [GraphNodeKind.PARAMETERS]: ['[/', '/]'],
  [GraphNodeKind.OUTPUT]: ['[\\', '\\]'],
  [GraphNodeKind.TOOL]: ['(', ')'],
  [GraphNodeKind.EXPRESSION_TOOL]: ['{{', '}}'],
};

const MERMAID_CLASS_OF: { [kind: string]: string } = {
  [GraphNodeKind.INPUT]: 'input',
  [GraphNodeKind.PARAMETERS]: 'parameters',
  [GraphNodeKind.OUTPUT]: 'output',
  [GraphNodeKind.TOOL]: 'tool',
  [GraphNodeKind.EXPRESSION_TOOL]: 'expression',
  [GraphNodeKind.WORKFLOW]: 'workflow',
};

const MERMAID_CLASSES: { [className: string]: string } = {
  input: 'fill:#e3f2fd,stroke:#1e88e5,color:#0d47a1',
  parameters: 'fill:#f3e5f5,stroke:#8e24aa,color:#4a148c',
  output: 'fill:#e8f5e9,stroke:#43a047,color:#1b5e20',
  tool: 'fill:#fafafa,stroke:#546e7a,color:#263238',
  expression: 'fill:#fff8e1,stroke:#f9a825,color:#4e342e',
  workflow: 'fill:#f7f9fb,stroke:#90a4ae,color:#37474f',
  scattered: 'stroke-width:3px',
  conditional: 'stroke-dasharray:6 3',
};

const DOT_STYLES: { [kind: string]: { shape: string; style: string; fill: string; stroke: string } } = {
  [GraphNodeKind.INPUT]: { shape: 'parallelogram', style: 'filled', fill: '#e3f2fd', stroke: '#1e88e5' },
  [GraphNodeKind.PARAMETERS]: { shape: 'parallelogram', style: 'filled', fill: '#f3e5f5', stroke: '#8e24aa' },
  [GraphNodeKind.OUTPUT]: { shape: 'parallelogram', style: 'filled', fill: '#e8f5e9', stroke: '#43a047' },
  [GraphNodeKind.TOOL]: { shape: 'box', style: 'rounded,filled', fill: '#fafafa', stroke: '#546e7a' },
  [GraphNodeKind.EXPRESSION_TOOL]: { shape: 'hexagon', style: 'filled', fill: '#fff8e1', stroke: '#f9a825' },
  [GraphNodeKind.WORKFLOW]: { shape: 'box', style: 'rounded,filled', fill: '#f7f9fb', stroke: '#90a4ae' },
};
