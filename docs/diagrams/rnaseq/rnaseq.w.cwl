id: rnaseq
class: Workflow
inputs:
  - id: fq
    type:
      items: File
      type: array
  - id: genome
    type: Directory
  - id: gtf
    type: File
outputs:
  - id: featurecounts
    outputSource: featureCounts/featurecounts
    type: File
  - id: dirs
    outputSource: output-subdirs/dirs
    type:
      items: Directory
      type: array
requirements:
  - class: SubworkflowFeatureRequirement
  - class: StepInputExpressionRequirement
  - class: ScatterFeatureRequirement
cwlVersion: v1.2
steps:
  - id: alignment
    in:
      - id: fq
        source: fq
      - id: genome
        source: genome
    out:
      - qc_html
      - bam_sorted_indexed
    run:
      id: alignment
      class: Workflow
      inputs:
        - id: fq
          type: File
        - id: genome
          type: Directory
      outputs:
        - id: qc_html
          outputSource: fastqc/html_file
          type: File
        - id: bam_sorted_indexed
          outputSource: samtools/bam_sorted_indexed
          type: File
      requirements:
        - class: StepInputExpressionRequirement
      cwlVersion: v1.2
      steps:
        - id: fastqc
          in:
            - id: reads_file
              source: fq
          out:
            - html_file
          run:
            id: fastqc
            class: CommandLineTool
            label: FastQC
            inputs:
              - id: reads_file
                type: File
            outputs:
              - id: html_file
                type: File
                outputBinding:
                  glob: "*_fastqc.html"
            requirements:
              - class: DockerRequirement
                dockerPull: quay.io/biocontainers/fastqc:0.11.9--0
            cwlVersion: v1.2
            baseCommand:
              - fastqc
            arguments:
              - "--outdir"
              - .
        - id: STAR
          in:
            - id: GenomeDir
              source: genome
            - id: ForwardReads
              source: fq
            - id: OutFileNamePrefix
              valueFrom: $(inputs.ForwardReads.nameroot).
          out:
            - alignment
          run:
            id: STAR
            class: CommandLineTool
            label: STAR aligner
            inputs:
              - id: RunThreadN
                default: 4
                type: int
                inputBinding:
                  prefix: "--runThreadN"
              - id: GenomeDir
                type: Directory
                inputBinding:
                  prefix: "--genomeDir"
              - id: ForwardReads
                type: File
                inputBinding:
                  prefix: "--readFilesIn"
              - id: OutFileNamePrefix
                type: string
                inputBinding:
                  prefix: "--outFileNamePrefix"
            outputs:
              - id: alignment
                type: File
                outputBinding:
                  glob: "*Aligned*.bam"
            requirements:
              - class: DockerRequirement
                dockerPull: quay.io/biocontainers/star:2.7.5c--0
              - class: ResourceRequirement
                ramMin: 9000
            cwlVersion: v1.2
            baseCommand:
              - STAR
            arguments:
              - "--outSAMtype"
              - BAM
              - SortedByCoordinate
              - "--outSAMunmapped"
              - Within
        - id: samtools
          in:
            - id: bam_sorted
              source: STAR/alignment
          out:
            - bam_sorted_indexed
          run:
            id: samtools
            class: CommandLineTool
            label: samtools index
            inputs:
              - id: bam_sorted
                type: File
            outputs:
              - id: bam_sorted_indexed
                type: File
                outputBinding:
                  glob: "*.bam"
            requirements:
              - class: DockerRequirement
                dockerPull: quay.io/biocontainers/samtools:1.11--h6270b1f_0
            cwlVersion: v1.2
            baseCommand:
              - samtools
              - index
    scatter: fq
  - id: featureCounts
    in:
      - id: gtf
        source: gtf
      - id: counts_input_bam
        source: alignment/bam_sorted_indexed
    out:
      - featurecounts
    run:
      id: featureCounts
      class: CommandLineTool
      label: featureCounts
      inputs:
        - id: gtf
          type: File
          inputBinding:
            position: 1
            prefix: "-a"
        - id: counts_input_bam
          type:
            items: File
            type: array
          inputBinding:
            position: 2
      outputs:
        - id: featurecounts
          type: File
          outputBinding:
            glob: featurecounts.tsv
      requirements:
        - class: DockerRequirement
          dockerPull: quay.io/biocontainers/subread:1.5.0p3--0
        - class: ResourceRequirement
          ramMin: 500
      cwlVersion: v1.2
      baseCommand:
        - featureCounts
      arguments:
        - "-T"
        - $(runtime.cores)
        - "-o"
        - featurecounts.tsv
  - id: output-subdirs
    in:
      - id: fq
        source: fq
      - id: bams
        source: alignment/bam_sorted_indexed
      - id: qc
        source: alignment/qc_html
    out:
      - dirs
    run:
      id: output-subdirs
      class: ExpressionTool
      inputs:
        - id: fq
          type:
            items: File
            type: array
        - id: bams
          type:
            items: File
            type: array
        - id: qc
          type:
            items: File
            type: array
      outputs:
        - id: dirs
          type:
            items: Directory
            type: array
      requirements:
        - class: InlineJavascriptRequirement
      cwlVersion: v1.2
      expression: |
        ${
        var dirs = [];
        for (var i = 0; i < inputs.bams.length; i++) {
          dirs.push({
            "class": "Directory",
            "basename": inputs.fq[i].nameroot,
            "listing": [inputs.bams[i], inputs.qc[i]]
          });
        }
        return {"dirs": dirs};
        }
