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

### Metro map

**Metro** (or `m`) draws the workflow like the maps of the
[nf-core](https://nf-co.re/docs/community/brand/workflow-schematics) pipelines:
steps are stations and every route through the workflow is a coloured line. It
shows the order of the steps and the alternative routes at a glance; the cards
show the details.

![The same workflow as a metro map](diagrams/metro.png)

- The lines are worked out from the links: the longest route first, then one more
  for each branch that is not on a line yet, up to eight. A line is named after
  the step or sub-workflow that only it visits. Click its name to see it alone.
- A link between two stations that a line already joins is left out, and the
  legend says how many there are. **All links** draws them in grey.
- Files wait at the first station that needs them. Other values are not drawn.
- A purple station is a sub-workflow, a small one an expression, a dashed one is
  conditional and a double ring runs once per item.

`graph.toSvg({ metro: true })` writes the map as a picture, with its legend.

Shortcuts: `/` searches steps, files and images, `f` fits the diagram to the
window, `d` changes its direction, `m` switches between cards and metro, and
`Esc` clears the selection.

### In other web pages

`node scripts/viewer-bundle.js <file.js>` writes the metro map as one JavaScript
file that needs nothing else. It reads any CWL workflow, not only those of the
WDK, and can show one run of it:

```js
const { openCwl, renderer } = require('./viewer');
const model = openCwl(text);
const run = { align: { state: 'done', note: '12m' }, count: { state: 'running' } };
const { body } = renderer.draw(model, { ...renderer.initialState(model), metro: true, run });
```

The states of a run are `done`, `failed`, `running`, `waiting`, `skipped` and
`unknown`. To color the steps by a number over many runs, such as their typical
time, use `{ state: 'level', level: 0 }` up to level 4.

With `files: { 'input:reads': { count: 2, bytes: 6442450944 } }` next to `run`, the
map also writes the number of files and their size below the inputs and outputs.
Leave out `bytes` when it is not known.

`compareWorkflows(before, after)` puts two versions on one map:

```js
const { model, steps, settings } = compareWorkflows(openCwl(old), openCwl(text));
steps.align;  // { change: 'changed', differences: [{ what: 'image', before: 'star:1', after: 'star:2' }] }
const run = Object.fromEntries(Object.entries(steps).map(([id, step]) => [id, { state: step.change }]));
```

Each step is `added`, `removed`, `changed` or `same`. Default values are listed
apart, in `settings`: they also differ between two runs of the same workflow.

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
