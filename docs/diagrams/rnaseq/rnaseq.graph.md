# rnaseq

```mermaid
flowchart LR
  n_fq[/"fq<br/><i>File[]</i>"/]
  n_genome[/"genome<br/><i>Directory</i>"/]
  n_gtf[/"gtf<br/><i>File</i>"/]
  subgraph n_alignment["alignment<br/><i>scatter</i>"]
    n_alignment_reads_file[/"fq<br/><i>File</i>"/]
    n_alignment_GenomeDir[/"genome<br/><i>Directory</i>"/]
    n_alignment_fastqc("FastQC")
    n_alignment_STAR("STAR aligner")
    n_alignment_samtools("samtools index")
    n_alignment_html_file[\"qc_html<br/><i>File</i>"\]
    n_alignment_bam_sorted_indexed[\"bam_sorted_indexed<br/><i>File</i>"\]
  end
  n_featureCounts("featureCounts")
  n_output_subdirs{{"output-subdirs"}}
  n_featurecounts[\"featurecounts<br/><i>File</i>"\]
  n_dirs[\"dirs<br/><i>Directory[]</i>"\]
  n_fq --> n_alignment_reads_file
  n_genome --> n_alignment_GenomeDir
  n_alignment_reads_file --> n_alignment_fastqc
  n_alignment_GenomeDir --> n_alignment_STAR
  n_alignment_reads_file --> n_alignment_STAR
  n_alignment_STAR -->|"alignment"| n_alignment_samtools
  n_alignment_fastqc -->|"html_file"| n_alignment_html_file
  n_alignment_samtools --> n_alignment_bam_sorted_indexed
  n_gtf --> n_featureCounts
  n_alignment_bam_sorted_indexed --> n_featureCounts
  n_fq --> n_output_subdirs
  n_alignment_bam_sorted_indexed --> n_output_subdirs
  n_alignment_html_file --> n_output_subdirs
  n_featureCounts --> n_featurecounts
  n_output_subdirs --> n_dirs
  classDef input fill:#e3f2fd,stroke:#1e88e5,color:#0d47a1
  classDef parameters fill:#f3e5f5,stroke:#8e24aa,color:#4a148c
  classDef output fill:#e8f5e9,stroke:#43a047,color:#1b5e20
  classDef tool fill:#fafafa,stroke:#546e7a,color:#263238
  classDef expression fill:#fff8e1,stroke:#f9a825,color:#4e342e
  classDef workflow fill:#f7f9fb,stroke:#90a4ae,color:#37474f
  classDef scattered stroke-width:3px
  classDef conditional stroke-dasharray:6 3
  class n_fq,n_genome,n_gtf,n_alignment_reads_file,n_alignment_GenomeDir input
  class n_alignment workflow
  class n_alignment scattered
  class n_alignment_fastqc,n_alignment_STAR,n_alignment_samtools,n_featureCounts tool
  class n_alignment_html_file,n_alignment_bam_sorted_indexed,n_featurecounts,n_dirs output
  class n_output_subdirs expression
```
