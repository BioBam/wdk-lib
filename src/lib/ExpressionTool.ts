import * as cwl from 'cwl-ts-auto';
import * as yaml from 'js-yaml';
import { IMappable } from './IMappable';
import { IStep } from './IStep';
import { IToolProps } from './IToolProps';
import { Requirement } from './Requirement';
import { StepConstruct } from './StepConstruct';
import { SynthFiles } from './SynthFiles';
import { StepClass } from './ToolClass';
import { WdkUtils } from './WdkUtils';
import { Workflow } from './Workflow';


export class ExpressionTool extends StepConstruct implements IMappable {


  /**
     * Create a CWL expression script that generates a JSON file with the parameters of the tool.
     * Example: call with makeParametersJsonExpression()
     *
     * @return string of the CWL expression script
     */
  public static makeParametersJsonExpression(): string {
    const expressionScript = `\${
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
    }`;
    return expressionScript;
  }

  /**
     * Create a CWL expression script that generates a JSON file with the parameters of the tool. All parameters are converted to strings.
     * Example: call with makeParametersJsonExpressionAllStrings()
     *
     * @return string of the CWL expression script
     */
  public static makeParametersJsonExpressionAllStrings(): string {
    const expressionScript = `\${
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
              params[key] = value.toString();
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
    }`;
    return expressionScript;
  }


  /**
   * Build a CWL expression that produces both the parameters JSON file and
   * computed resource values ({computed_cores, computed_memory}).
   *
   * @param resourceFunction  JS function body that receives a `params` object
   *   and must return `{cores: number, memory: number}`.
   * @param defaultCores  Fallback cores if the function throws or is missing.
   * @param defaultMemory Fallback memory (MiB) if the function throws.
   * @param allStrings    Whether parameter values should be stringified (matches
   *   makeParametersJsonExpressionAllStrings behaviour).
   */
  public static makeParametersAndResourcesExpression(
    resourceFunction: string,
    defaultCores: number,
    defaultMemory: number,
    allStrings?: boolean,
  ): string {
    const valueExpr = allStrings
      ? 'value.toString()'
      : 'value';

    return `\${
      var params = {};
      for (var key in inputs) {
        if (inputs[key] !== undefined && inputs[key] !== null) {
          // * Drop empty slots: a file is there or not, and no run.py reads a null
          var value = Array.isArray(inputs[key]) ? inputs[key].filter(function(item) { return item !== null && item !== undefined; }) : inputs[key];
          if (Array.isArray(value) && value.length > 0 && value[0].class === 'File') {
            params[key] = value.map(function(file) { return file.basename; });
          } else if (typeof value === 'object' && value.class === 'File') {
            params[key] = value.basename;
          } else {
            params[key] = ${valueExpr};
          }
        }
      }

      var __cores = ${defaultCores};
      var __memory = ${defaultMemory};
      try {
        var __computeResources = function(params) {
          ${resourceFunction}
        };
        var __res = __computeResources(params);
        if (__res && typeof __res.cores === 'number') __cores = __res.cores;
        if (__res && typeof __res.memory === 'number') __memory = __res.memory;
      } catch (e) { /* fallback to defaults */ }

      return {
        "parameters_file": {
          "class": "File",
          "basename": "parameters.txt",
          "contents": JSON.stringify(params, null, 2)
        },
        "computed_cores": __cores,
        "computed_memory": __memory
      };
    }`;
  }


  private _expression: string;
  props: IToolProps | undefined;

  public constructor(scope: Workflow, id: string, props?: IToolProps) {
    super(scope, id);
    this.stepClass = StepClass.EXPRESSION_TOOL;
    this._expression = '';
    this.props = props || {};


    // Check if scope is not null and instance of workflow
    if (scope && scope instanceof Workflow) {
      scope.addStep(this);
    }
  }

  // Expressions do not have steps.
  hasSteps(): boolean {
    return false;
  }

  get steps(): IStep[] {
    throw new Error('Illegal State. Expressions do not have steps. Check hasSteps() before calling this method.');
  }

  serialize(dirPath: string): SynthFiles {

    const shortClass = WdkUtils.getLowercaseInitials(this.stepClass);
    const cwlFile = WdkUtils.newFilePath(dirPath, `${this.id}.${shortClass}.cwl`);
    const synthInfo = SynthFiles.createWithMain(cwlFile);
    // ! Pass relativeUris=false to bypass cwl-ts-auto bug with path.relative() on Windows
    const data = this._toCwlObject().save(false, '', false);
    Requirement.enrichCwlDocument(data);
    const yamlString = yaml.dump(data, { noRefs: true });
    WdkUtils.writeToFile(yamlString, cwlFile);
    return synthInfo;

    throw new Error(`Method not implemented. ${dirPath}`);
  }

  public get requirements(): Requirement[] {
    return this._nodesOf(Requirement) as Requirement[];
  }

  /**
   * Create a CWL representation of this expression script that generates a JSON file with the parameters of the tool.
   * @returns
   */
  public toMap(): { [key: string]: any } {
    // ! Pass relativeUris=false to bypass cwl-ts-auto bug with path.relative() on Windows
    const data = this._toCwlObject().save(false, '', false);
    Requirement.enrichCwlDocument(data);
    return data;
  }

  /**
   * Specify a custom JavaScript expression for this ExpressionTool
   * @param expression
   * @returns
   */
  public withExpression(expression: string): this {
    this._expression = expression;
    return this;
  }

  /**
   * Get the custom JavaScript expression for this ExpressionTool
   */
  public get expression(): string {
    return this._expression;
  }

  /**
   *
   * @internal
   * @returns a CWL object representation of this ExpressionTool
   */
  public _toCwlObject(): cwl.ExpressionTool {
    const cwlETool = new cwl.ExpressionTool({
      id: this.id,
      cwlVersion: cwl.CWLVersion.V1_2,
      inputs: [],
      outputs: [],
      expression: this.expression,
    });

    // Add inputs
    this.inputs.forEach(input => {
      let inputCwl = input._toCwlObject();
      cwlETool.inputs.push(inputCwl);
    });

    // Add outputs
    this.outputs.forEach(output => {
      let outputCwl = output._toCwlObject();
      cwlETool.outputs.push(outputCwl);
    });

    // Add Requirements if any
    const requirements = this.requirements;
    if (requirements.length > 0) {
      cwlETool.requirements = [];
      for (const requirement of requirements) {
        cwlETool.requirements.push(requirement._toCwlObject() as any);
      }
    }


    return cwlETool;
  }


}