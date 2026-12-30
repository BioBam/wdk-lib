# Workflow diagrams

`WorkflowGraph` draws the data flow of a workflow from its construct tree. Every
`linkTo()` call is also recorded as a construct dependency (`node.dependencies`),
so the graph shows exactly what the generated CWL wires together.

![RNA-seq workflow](diagrams/rnaseq/rnaseq.graph.svg)

- Parallelograms are workflow inputs (blue) and outputs (green).
- Rounded boxes are command-line tools; hexagons are expression tools.
- Sub-workflows are groups holding their own inputs, steps and outputs.
- A thick or double border marks a scattered step; a dashed border marks a conditional one.
- Arrows leaving a tool carry the name of the tool output they use.

## Getting diagrams

Ask the `App` for them; each workflow directory then also holds a Mermaid
diagram (`<id>.graph.md`, rendered by GitHub) and a Graphviz one (`<id>.graph.dot`):

```ts
const app = new App({ outdir: 'dist', diagrams: true });
new RnaseqWorkflow(app, 'rnaseq');
app.synth();
```

Or build the graph yourself:

```ts
const graph = WorkflowGraph.of(workflow, { collapseParameters: true });
fs.writeFileSync('workflow.dot', graph.toDot());   // dot -Tsvg workflow.dot -o workflow.svg
fs.writeFileSync('workflow.mmd', graph.toMermaid());
```

`collapseParameters` folds the scalar inputs of each workflow into one node,
which keeps workflows with many settings readable:

![CD-HIT workflow, parameters collapsed](diagrams/cdhit/cdhit.compact.graph.svg)

`graph.nodes` and `graph.edges` expose the same graph as data, for other renderers.

The diagrams in `docs/diagrams` are produced by
`npx ts-node --project tsconfig.dev.json examples/render-diagrams.ts`.
