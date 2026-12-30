id: cdhit-service-parameters
class: ExpressionTool
inputs:
  - id: CdhitParameters.input
    type: File
  - id: CdhitParameters.lengthDifferenceCutoff
    type: string
  - id: CdhitParameters.bandWidth
    type: string
  - id: CdhitParameters.sequenceIdentityType
    type: string
  - id: CdhitParameters.sequenceIdentity
    type: string
  - id: CdhitParameters.maxUnmatchedPercentageLonger
    type: string
  - id: CdhitParameters.accurateMode
    type: string
  - id: CdhitParameters.alignmentCoverageShorter
    type: string
  - id: CdhitParameters.maxUnmatchedPercentageShorter
    type: string
  - id: CdhitParameters.alignmentPositionConstrains
    type: string
  - id: CdhitParameters.wordLength
    type: string
  - id: CdhitParameters.strand
    type: string
  - id: CdhitParameters.lengthCutoff
    type: string
  - id: CdhitParameters.alignmentCoverageLonger
    type: string
outputs:
  - id: parameters_file
    type: File
requirements:
  - class: InlineJavascriptRequirement
cwlVersion: v1.2
expression: |-
  ${
        var params = {};
          for (var key in inputs) {
            if (inputs[key] !== undefined && inputs[key] !== null) { // Check if inputs[key] is set
              // * Drop empty slots: a file is there or not, and no run.py reads a null
              var value = Array.isArray(inputs[key]) ? inputs[key].filter(function(item) { return item !== null && item !== undefined; }) : inputs[key];
              if (Array.isArray(value) && value.length > 0 && value[0].class === 'File') {
                params[key] = value.map(function(file) { return file.basename; });
              } else if (typeof value === 'object' && value.class === 'File') {
                params[key] = value.basename;
              } else {
                params[key] = value;
              }
            }
          }

          return {
            "parameters_file": {
              "class": "File",
              "basename": "parameters.txt",
              "contents": JSON.stringify(params, null, 2)
            }
          };
      }
