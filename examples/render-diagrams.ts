import * as path from 'path';
import { CdHitWorkflow } from '../src/examples/CdHitWorkflow';
import { RnaseqWorkflow } from '../src/examples/rnaseq';
import { App } from '../src/lib';

/**
 * Synthesizes two example workflows with their diagrams into docs/diagrams.
 *
 *   npx ts-node --project tsconfig.dev.json examples/render-diagrams.ts
 *
 * Open docs/diagrams/index.html afterwards to explore both workflows.
 */

// Relative, so that the manifest lists paths that hold on any machine.
const outdir = path.relative(process.cwd(), path.join(__dirname, '..', 'docs', 'diagrams'));
const app = new App({ outdir, diagrams: true });
new RnaseqWorkflow(app, 'rnaseq');
new CdHitWorkflow(app, 'cdhit');

for (const workflow of app.synth().workflows) {
  workflow.files.forEach(file => console.log(file));
}
console.log(path.join(outdir, 'index.html'));
