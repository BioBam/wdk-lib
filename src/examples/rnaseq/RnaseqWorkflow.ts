/**
 * RNA-seq workflow: quality control, alignment and indexing of each reads file
 * in parallel, followed by a single feature-counting step over all the BAMs.
 *
 * This reproduces `main.cwl` from the Common Workflow Language RNA-seq training
 * workflow (https://github.com/arvados/rnaseq-cwl-training, episode 6).
 */

import { OutputSubdirsTool } from './OutputSubdirsTool';
import { QcAlignIndexPattern } from './QcAlignIndexPattern';
import { FeatureCountsTool } from './tools';
import { Construct, Input, Output, Requirement, Scatter, Workflow } from '../../lib';

export class RnaseqWorkflow extends Workflow {

  /** The reads files to process, one alignment per file. */
  public readonly fq: Input;
  /** The STAR genome index directory. */
  public readonly genome: Input;
  /** Gene annotations for feature counting. */
  public readonly gtf: Input;

  /** The per-gene count table. */
  public readonly featurecounts: Output;
  /** One directory per sample, holding that sample's BAM and QC report. */
  public readonly dirs: Output;

  public readonly alignment: QcAlignIndexPattern;
  public readonly counts: FeatureCountsTool;
  public readonly subdirs: OutputSubdirsTool;

  constructor(scope: Construct, id: string) {
    super(scope, id);
    Requirement.subworkflowFeature(this);
    Requirement.stepInputExpression(this);

    // One pattern instance, scattered over the reads files.
    this.alignment = new QcAlignIndexPattern(this, 'alignment');
    this.counts = new FeatureCountsTool(this, 'featureCounts');
    this.subdirs = new OutputSubdirsTool(this, 'output-subdirs');

    this.fq = Input.fileArray(this, 'fq');
    this.alignment.fq.linkTo(this.fq);
    Scatter.simple(this, this.alignment, this.alignment.fq);
    this.genome = Input.fromStepInput(this, this.alignment.genome);
    this.gtf = Input.fromStepInput(this, this.counts.gtf);

    // Feature counting consumes every BAM the scatter produced.
    this.counts.countsInputBam.linkTo(this.alignment.bamSortedIndexed);

    // Group each sample's outputs into its own directory.
    this.subdirs.fq.linkTo(this.fq);
    this.subdirs.bams.linkTo(this.alignment.bamSortedIndexed);
    this.subdirs.qc.linkTo(this.alignment.qcHtml);

    this.featurecounts = Output.fromStepOutput(this, this.counts.featurecounts);
    this.dirs = Output.fromStepOutput(this, this.subdirs.dirs);
  }
}
