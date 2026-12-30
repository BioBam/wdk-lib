id: featureCounts
class: CommandLineTool
label: featureCounts
inputs:
  - id: gtf
    type: File
    inputBinding:
      position: 1
      prefix: '-a'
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
  - '-T'
  - $(runtime.cores)
  - '-o'
  - featurecounts.tsv
