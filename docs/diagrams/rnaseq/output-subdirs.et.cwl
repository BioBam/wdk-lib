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
