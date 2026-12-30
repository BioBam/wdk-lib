# Workflow diagrams

The WDK draws the workflows you write, from the same constructs that produce the
CWL. It gives you a page to explore them and pictures to put in documents.

![RNA-seq workflow](diagrams/rnaseq/rnaseq.svg)

## Getting them

Ask the `App` for diagrams:

```ts
const app = new App({ outdir: 'dist', diagrams: true });
new RnaseqWorkflow(app, 'rnaseq');
app.synth();
```

| File | What it is |
|---|---|
| `dist/index.html` | One page to explore every workflow of the app |
| `dist/rnaseq/rnaseq.svg` | Picture of the workflow |
| `dist/rnaseq/rnaseq.graph.md` | Mermaid diagram, which GitHub draws in a README |

Or build them for one workflow:

```ts
const graph = WorkflowGraph.of(workflow);
fs.writeFileSync('workflow.html', graph.toHtml());
fs.writeFileSync('workflow.svg', graph.toSvg({ vertical: true }));
```

## The page

The page is a single file that works offline, so it can be sent to someone or
published next to the CWL.

![The page with a step selected](diagrams/page.png)

- **Click a step** to see its command, image, resources, inputs and outputs, the
  CWL features it uses and the CWL generated for it. Everything it depends on or
  feeds stays lit; the rest fades.
- **To check** lists what is probably a mistake: inputs that never reach the
  command, workflow inputs that no step uses, images without a fixed version, and
  tools without an image.
- **Plus and minus** open and close sub-workflows. A `CloudService` starts closed
  and shows the container it runs.
- **Separate inputs and outputs** draws each one on its own. By default the
  parameters share one card, and so do files with the same origin or destination.
- The address changes with the selection, so a link can point at a step.

Shortcuts: `/` searches steps, files and images, `f` fits the diagram to the
window, `d` changes its direction, and `Esc` clears the selection.

## Reading a diagram

| Mark | Meaning |
|---|---|
| Orange, prompt | Command-line tool |
| Orange, cloud | `CloudService` |
| Pink, braces | Expression tool |
| Purple | Sub-workflow |
| Blue, green | Workflow input, workflow output |
| Stacked card | Scattered step: runs once per item |
| Dashed border | Conditional step |
| Dark line, light line | Files, other values |

Repeated runs of one tool show their step id, since their labels are the same.

## Other formats

`graph.nodes` and `graph.edges` expose the graph as data, `graph.toMermaid()`
returns Mermaid and `graph.toDot()` returns Graphviz.

The layout is computed by [ELK](https://eclipse.dev/elk) through the bundled
`elkjs` package (EPL-2.0). `docs/diagrams` is written by
`npx ts-node --project tsconfig.dev.json examples/render-diagrams.ts`.
