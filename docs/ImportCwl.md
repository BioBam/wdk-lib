# Using CWL written elsewhere

`CwlStep` puts a tool or workflow that already exists as CWL into a WDK workflow.
The CWL goes into the exported workflow as it is. Only its inputs and outputs
become WDK objects, so they link like those of any other step.

## 1. Copy the CWL

```sh
pip install cwltool
node scripts/import-cwl.js \
  https://raw.githubusercontent.com/common-workflow-library/bio-cwl-tools/810495363e06f80529633389ec25f8bb6b961844/samtools/samtools_index.cwl \
  imported/samtools_index.cwl
```

The script brings the file and everything it refers to into one copy. Keep the
copy with the code of the workflow. Its first lines say where it came from, and
the workflow can be built without a network. Use an address with a commit id: an
address with a branch name gives another file when the branch moves.

Read the copy before using it. It names the container image that will run, and
its licence is the one of the original.

## 2. Link it

```ts
const index = CwlStep.fromFile(this, 'index', 'imported/samtools_index.cwl');
index.input('bam_sorted').linkTo(sort.bam);
Output.fromStepOutput(this, index.output('bam_sorted_indexed'));
```

`CwlStep.fromFile(this, 'trim', 'imported/pipeline.cwl', { step: 'qc/trim' })`
takes one step out of a workflow. The links of the step, its `scatter`, `when`
and `valueFrom` stay behind. Requirements it had from the workflow come along.

`Scatter`, `Conditional` and `valueFrom` work as for other steps. An imported
workflow needs `Requirement.subworkflowFeature(this)`, like any sub-workflow.

## 3. Check the links

`workflow.checkLinks()` compares both ends of every connection, for all steps:

```
error: index/bam_sorted: It needs File, but sort/bams is a list of File. A scatter over this input runs the step once per item.
warning: call/bam: It needs .bai next to the file, but sort/bam does not say that it brings it.
```

An `error` never works. A `warning` depends on the values of the run. Types that
fit can still mean different things (a sorted and an unsorted BAM are both
`File`), so read what the tool expects.

## What changes in the copy

| In the original | In the exported workflow |
|---|---|
| `format` of an input | Left out. Files made by WDK steps state no format, and the run would stop. |
| CWL v1.0 | `NetworkAccess` and `LoadListingRequirement` are added as hints, because v1.0 tools have both without asking. |
| Types from `SchemaDefRequirement` | Written where they are used. |
| `$schemas`, `s:author`, `s:license` and similar | Left out. |

CWL before v1.0 is not supported.
