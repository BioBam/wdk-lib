/**
 * Packages each sample's BAM and QC report into a directory named after the
 * reads file, so that per-sample outputs stay grouped.
 *
 * Reproduces `subdirs.cwl` from the CWL RNA-seq training workflow: the work
 * happens in a CWL JavaScript expression evaluated by the engine.
 */

import { ExpressionTool, Input, Output, Requirement, TypeOut, Workflow } from '../../lib';

export class OutputSubdirsTool extends ExpressionTool {
  public readonly fq: Input;
  public readonly bams: Input;
  public readonly qc: Input;
  public readonly dirs: Output;

  constructor(scope: Workflow, id: string) {
    super(scope, id);
    Requirement.inlineJavascript(this);

    this.fq = Input.fileArray(this, 'fq');
    this.bams = Input.fileArray(this, 'bams');
    this.qc = Input.fileArray(this, 'qc');
    this.dirs = Output.array(this, 'dirs', TypeOut.directory());

    this.withExpression(`\${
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
`);
  }
}
