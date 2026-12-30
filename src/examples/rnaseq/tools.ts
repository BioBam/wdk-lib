/**
 * Tool constructs for the RNA-seq example.
 *
 * These reproduce the tool descriptions used by the Common Workflow Language
 * RNA-seq training workflow (https://github.com/arvados/rnaseq-cwl-training),
 * which wraps the `bio-cwl-tools` descriptions for FastQC, STAR and samtools.
 */

import { Input, Output, Requirement, Tool, ToolConfig, Workflow } from '../../lib';

/** FastQC: quality-control report for a single reads file. */
export class FastqcTool extends Tool {
  public readsFile: Input;
  public htmlFile: Output;

  constructor(scope: Workflow, id: string) {
    super(scope, id);
    ToolConfig.basic(this).withLabel('FastQC').withBaseCommand(['fastqc']).withArguments(['--outdir', '.']);
    Requirement.docker(this, 'quay.io/biocontainers/fastqc:0.11.9--0');
    this.readsFile = Input.file(this, 'reads_file');
    this.htmlFile = Output.file(this, 'html_file').withGlob('*_fastqc.html');
  }
}

/** STAR: spliced alignment of reads against a genome index directory. */
export class StarAlignTool extends Tool {
  public runThreadN: Input;
  public genomeDir: Input;
  public forwardReads: Input;
  public outFileNamePrefix: Input;
  public alignment: Output;

  constructor(scope: Workflow, id: string) {
    super(scope, id);
    ToolConfig.basic(this).withLabel('STAR aligner').withBaseCommand(['STAR'])
      .withArguments(['--outSAMtype', 'BAM', 'SortedByCoordinate', '--outSAMunmapped', 'Within']);
    Requirement.docker(this, 'quay.io/biocontainers/star:2.7.5c--0');
    // The reference workflow raises STAR's memory well above the default.
    Requirement.resource(this, { ramMin: 9000 });
    this.runThreadN = Input.integer(this, 'RunThreadN').withPrefix('--runThreadN').withDefaultValue(4);
    this.genomeDir = Input.directory(this, 'GenomeDir').withPrefix('--genomeDir');
    this.forwardReads = Input.file(this, 'ForwardReads').withPrefix('--readFilesIn');
    this.outFileNamePrefix = Input.string(this, 'OutFileNamePrefix').withPrefix('--outFileNamePrefix');
    this.alignment = Output.file(this, 'alignment').withGlob('*Aligned*.bam');
  }
}

/** samtools index: index a coordinate-sorted BAM. */
export class SamtoolsIndexTool extends Tool {
  public bamSorted: Input;
  public bamSortedIndexed: Output;

  constructor(scope: Workflow, id: string) {
    super(scope, id);
    ToolConfig.basic(this).withLabel('samtools index').withBaseCommand(['samtools', 'index']);
    Requirement.docker(this, 'quay.io/biocontainers/samtools:1.11--h6270b1f_0');
    this.bamSorted = Input.file(this, 'bam_sorted');
    this.bamSortedIndexed = Output.file(this, 'bam_sorted_indexed').withGlob('*.bam');
  }
}

/** featureCounts: count reads per genomic feature across one or more BAMs. */
export class FeatureCountsTool extends Tool {
  public gtf: Input;
  public countsInputBam: Input;
  public featurecounts: Output;

  constructor(scope: Workflow, id: string) {
    super(scope, id);
    ToolConfig.basic(this).withLabel('featureCounts').withBaseCommand(['featureCounts'])
      .withArguments(['-T', '$(runtime.cores)', '-o', 'featurecounts.tsv']);
    Requirement.docker(this, 'quay.io/biocontainers/subread:1.5.0p3--0');
    Requirement.resource(this, { ramMin: 500 });
    this.gtf = Input.file(this, 'gtf').withPrefix('-a').withPosition(1);
    this.countsInputBam = Input.fileArray(this, 'counts_input_bam').withPosition(2);
    this.featurecounts = Output.file(this, 'featurecounts').withGlob('featurecounts.tsv');
  }
}
