# cdhit

```mermaid
flowchart LR
  n_input_fasta[/"input_fasta<br/><i>File</i>"/]
  n_CdhitParameters_lengthDifferenceCutoff[/"CdhitParameters.lengthDifferenceCutoff<br/><i>string</i>"/]
  n_CdhitParameters_bandWidth[/"CdhitParameters.bandWidth<br/><i>string</i>"/]
  n_CdhitParameters_sequenceIdentityType[/"CdhitParameters.sequenceIdentityType<br/><i>string</i>"/]
  n_CdhitParameters_sequenceIdentity[/"CdhitParameters.sequenceIdentity<br/><i>string</i>"/]
  n_CdhitParameters_maxUnmatchedPercentageLonger[/"CdhitParameters.maxUnmatchedPercentageLonger<br/><i>string</i>"/]
  n_CdhitParameters_accurateMode[/"CdhitParameters.accurateMode<br/><i>string</i>"/]
  n_CdhitParameters_alignmentCoverageShorter[/"CdhitParameters.alignmentCoverageShorter<br/><i>string</i>"/]
  n_CdhitParameters_maxUnmatchedPercentageShorter[/"CdhitParameters.maxUnmatchedPercentageShorter<br/><i>string</i>"/]
  n_CdhitParameters_alignmentPositionConstrains[/"CdhitParameters.alignmentPositionConstrains<br/><i>string</i>"/]
  n_CdhitParameters_wordLength[/"CdhitParameters.wordLength<br/><i>string</i>"/]
  n_CdhitParameters_strand[/"CdhitParameters.strand<br/><i>string</i>"/]
  n_CdhitParameters_lengthCutoff[/"CdhitParameters.lengthCutoff<br/><i>string</i>"/]
  n_CdhitParameters_alignmentCoverageLonger[/"CdhitParameters.alignmentCoverageLonger<br/><i>string</i>"/]
  n_cdhit_service_parameters{{"cdhit-service-parameters"}}
  n_cdhit_service("CDHit")
  n_cdhit_post("OmicsBox CD-HIT-Post Tool")
  n_parameters_file[\"parameters_file<br/><i>File</i>"\]
  n_clustered_fasta_file[\"clustered_fasta_file<br/><i>File</i>"\]
  n_cluster_file[\"cluster_file<br/><i>File</i>"\]
  n_output_chart_file[\"output_chart_file<br/><i>File</i>"\]
  n_output_report_file[\"output_report_file<br/><i>File</i>"\]
  n_input_fasta --> n_cdhit_service_parameters
  n_CdhitParameters_lengthDifferenceCutoff --> n_cdhit_service_parameters
  n_CdhitParameters_bandWidth --> n_cdhit_service_parameters
  n_CdhitParameters_sequenceIdentityType --> n_cdhit_service_parameters
  n_CdhitParameters_sequenceIdentity --> n_cdhit_service_parameters
  n_CdhitParameters_maxUnmatchedPercentageLonger --> n_cdhit_service_parameters
  n_CdhitParameters_accurateMode --> n_cdhit_service_parameters
  n_CdhitParameters_alignmentCoverageShorter --> n_cdhit_service_parameters
  n_CdhitParameters_maxUnmatchedPercentageShorter --> n_cdhit_service_parameters
  n_CdhitParameters_alignmentPositionConstrains --> n_cdhit_service_parameters
  n_CdhitParameters_wordLength --> n_cdhit_service_parameters
  n_CdhitParameters_strand --> n_cdhit_service_parameters
  n_CdhitParameters_lengthCutoff --> n_cdhit_service_parameters
  n_CdhitParameters_alignmentCoverageLonger --> n_cdhit_service_parameters
  n_cdhit_service_parameters -->|"parameters_file"| n_cdhit_service
  n_input_fasta --> n_cdhit_service
  n_cdhit_service -->|"cluster_file, clusteredFasta"| n_cdhit_post
  n_cdhit_service_parameters --> n_parameters_file
  n_cdhit_service -->|"clusteredFasta"| n_clustered_fasta_file
  n_cdhit_service --> n_cluster_file
  n_cdhit_post --> n_output_chart_file
  n_cdhit_post --> n_output_report_file
  classDef input fill:#e3f2fd,stroke:#1e88e5,color:#0d47a1
  classDef parameters fill:#f3e5f5,stroke:#8e24aa,color:#4a148c
  classDef output fill:#e8f5e9,stroke:#43a047,color:#1b5e20
  classDef tool fill:#fafafa,stroke:#546e7a,color:#263238
  classDef expression fill:#fff8e1,stroke:#f9a825,color:#4e342e
  classDef workflow fill:#f7f9fb,stroke:#90a4ae,color:#37474f
  classDef scattered stroke-width:3px
  classDef conditional stroke-dasharray:6 3
  class n_input_fasta,n_CdhitParameters_lengthDifferenceCutoff,n_CdhitParameters_bandWidth,n_CdhitParameters_sequenceIdentityType,n_CdhitParameters_sequenceIdentity,n_CdhitParameters_maxUnmatchedPercentageLonger,n_CdhitParameters_accurateMode,n_CdhitParameters_alignmentCoverageShorter,n_CdhitParameters_maxUnmatchedPercentageShorter,n_CdhitParameters_alignmentPositionConstrains,n_CdhitParameters_wordLength,n_CdhitParameters_strand,n_CdhitParameters_lengthCutoff,n_CdhitParameters_alignmentCoverageLonger input
  class n_cdhit_service_parameters expression
  class n_cdhit_service,n_cdhit_post tool
  class n_parameters_file,n_clustered_fasta_file,n_cluster_file,n_output_chart_file,n_output_report_file output
```
