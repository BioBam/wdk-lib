id: cdhit-post
class: CommandLineTool
label: OmicsBox CD-HIT-Post Tool
inputs:
  - id: cluster_path
    type: File
    inputBinding:
      position: 1
      prefix: '-clusterPath'
  - id: input_fasta
    type: File
    inputBinding:
      position: 2
      prefix: '-inputFasta'
  - id: extra_input
    type: File
    inputBinding:
      position: 2
      prefix: '-extraInput'
  - id: output_chart
    default: chart.box
    type: string
    inputBinding:
      position: 3
      prefix: '-outputChart'
  - id: output_report
    default: report.box
    type: string
    inputBinding:
      prefix: '-outputReport'
outputs:
  - id: output_chart_file
    type: File
    outputBinding:
      glob: $(inputs.output_chart)
  - id: output_report_file
    type: File
    outputBinding:
      glob: $(inputs.output_report)
requirements:
  - class: DockerRequirement
    dockerPull: your-registry.example.com/omicsbox
cwlVersion: v1.2
baseCommand:
  - java
  - '-Dapp.custom.vmoptions=/opt/app/custom.vmoptions'
  - '-jar'
  - /opt/app/omicsbox.jar
arguments:
  - cdhitpost
