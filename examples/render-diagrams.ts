import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';
import { CdHitWorkflow } from '../src/examples/CdHitWorkflow';
import { RnaseqWorkflow } from '../src/examples/rnaseq';
import { App, WorkflowGraph } from '../src/lib';

/**
 * Synthesizes two example workflows with their diagrams into docs/diagrams.
 *
 *   npx ts-node --project tsconfig.dev.json examples/render-diagrams.ts
 *
 * `App` writes the CWL plus a Mermaid (.graph.md) and a Graphviz (.graph.dot)
 * diagram per workflow. When Graphviz is installed, the DOT files are also
 * rendered to SVG.
 */

// Relative, so that the manifest lists paths that hold on any machine.
const outdir = path.relative(process.cwd(), path.join(__dirname, '..', 'docs', 'diagrams'));
const app = new App({ outdir, diagrams: true });
new RnaseqWorkflow(app, 'rnaseq');
const cdhit = new CdHitWorkflow(app, 'cdhit');
const manifest = app.synth();

// The same graph can be built directly, e.g. to fold CD-HIT's 13 string
// settings into a single node.
const compact = WorkflowGraph.of(cdhit, { collapseParameters: true });
const compactDot = path.join(outdir, 'cdhit', 'cdhit.compact.graph.dot');
fs.writeFileSync(compactDot, compact.toDot(), 'utf8');

const dotFiles = [...manifest.workflows.flatMap(w => w.files.filter(f => f.endsWith('.dot'))), compactDot];
try {
  for (const dotFile of dotFiles) {
    execFileSync('dot', ['-Tsvg', dotFile, '-o', dotFile.replace(/\.dot$/, '.svg')]);
  }
} catch {
  console.warn('Graphviz `dot` not found: skipped rendering SVG files.');
}

for (const file of [...manifest.workflows.flatMap(w => w.files), ...dotFiles.map(f => f.replace(/\.dot$/, '.svg'))]) {
  console.log(file);
}
