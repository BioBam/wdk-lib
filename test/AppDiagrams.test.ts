import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { RnaseqWorkflow } from '../src/examples/rnaseq';
import { App } from '../src/lib';

describe('App.synth', () => {
  let outdir: string;

  beforeEach(() => {
    outdir = fs.mkdtempSync(path.join(os.tmpdir(), 'wdk-app-'));
  });

  afterEach(() => {
    fs.rmSync(outdir, { recursive: true, force: true });
  });

  it('writes each workflow and a manifest', () => {
    const app = new App({ outdir });
    new RnaseqWorkflow(app, 'rnaseq');

    const manifest = app.synth();

    const cwlFile = path.join(outdir, 'rnaseq', 'rnaseq.w.cwl');
    expect(manifest.workflows[0].files).toContain(cwlFile);
    expect(fs.readFileSync(cwlFile, 'utf8')).toContain('scatter: fq');
    expect(JSON.parse(fs.readFileSync(path.join(outdir, 'manifest.json'), 'utf8'))).toEqual(manifest);
  });

  it('writes diagrams when asked to', () => {
    const app = new App({ outdir, diagrams: true });
    new RnaseqWorkflow(app, 'rnaseq');

    const files = app.synth().workflows[0].files.map(f => path.basename(f));

    expect(files).toEqual(expect.arrayContaining(['rnaseq.w.cwl', 'rnaseq.graph.md', 'rnaseq.svg']));
    expect(fs.readFileSync(path.join(outdir, 'rnaseq', 'rnaseq.graph.md'), 'utf8')).toContain('```mermaid\nflowchart LR');
    expect(fs.readFileSync(path.join(outdir, 'rnaseq', 'rnaseq.svg'), 'utf8')).toContain('STAR aligner');
    expect(fs.readFileSync(path.join(outdir, 'index.html'), 'utf8')).toContain('<title>Workflows</title>');
  });

  it('fails on validation errors registered in the tree', () => {
    const app = new App({ outdir });
    const wf = new RnaseqWorkflow(app, 'rnaseq');
    wf.alignment.star.node.addValidation({ validate: () => ['pin the image by digest'] });

    expect(() => app.synth()).toThrow('app/rnaseq/alignment/STAR: pin the image by digest');
  });

  it('requires at least one workflow', () => {
    expect(() => new App({ outdir }).synth()).toThrow('App has no workflows');
  });
});
