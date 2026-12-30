/**
 * An L3 pattern construct: quality control, alignment and indexing of one
 * reads file, as a single reusable sub-workflow.
 *
 * Reproduces `alignment.cwl` from the CWL RNA-seq training workflow.
 */

import { FastqcTool, SamtoolsIndexTool, StarAlignTool } from './tools';
import { Construct, Input, Output, Requirement, Workflow } from '../../lib';

export class QcAlignIndexPattern extends Workflow {

  /** The reads file to process. */
  public readonly fq: Input;
  /** The STAR genome index directory. */
  public readonly genome: Input;

  /** FastQC's HTML report. */
  public readonly qcHtml: Output;
  /** The coordinate-sorted, indexed BAM. */
  public readonly bamSortedIndexed: Output;

  public readonly fastqc: FastqcTool;
  public readonly star: StarAlignTool;
  public readonly samtools: SamtoolsIndexTool;

  constructor(scope: Construct, id: string) {
    super(scope, id);
    Requirement.stepInputExpression(this);

    this.fastqc = new FastqcTool(this, 'fastqc');
    this.star = new StarAlignTool(this, 'STAR');
    this.samtools = new SamtoolsIndexTool(this, 'samtools');

    // One reads file feeds both quality control and alignment.
    this.fq = Input.fromStepInput(this, this.fastqc.readsFile).as('fq');
    this.star.forwardReads.linkTo(this.fq);
    this.genome = Input.fromStepInput(this, this.star.genomeDir).as('genome');

    // Name STAR's output after the reads file, as the reference workflow does.
    this.star.outFileNamePrefix.valueFrom = '$(inputs.ForwardReads.nameroot).';

    // The aligned BAM is what gets indexed.
    this.samtools.bamSorted.linkTo(this.star.alignment);

    this.qcHtml = Output.fromStepOutput(this, this.fastqc.htmlFile).as('qc_html');
    this.bamSortedIndexed = Output.fromStepOutput(this, this.samtools.bamSortedIndexed).as('bam_sorted_indexed');
  }
}
