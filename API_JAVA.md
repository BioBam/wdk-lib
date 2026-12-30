# API Reference <a name="API Reference" id="api-reference"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### App <a name="App" id="wdk-lib.App"></a>

#### Initializers <a name="Initializers" id="wdk-lib.App.Initializer"></a>

```java
import com.biobam.wdk.lib.App;

new App();,new App(java.lang.String OR AppProps props);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.App.Initializer.parameter.props">props</a></code> | <code>java.lang.String OR <a href="#wdk-lib.AppProps">AppProps</a></code> | *No description.* |

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.App.Initializer.parameter.props"></a>

- *Type:* java.lang.String OR <a href="#wdk-lib.AppProps">AppProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.App.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.App.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.App.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.App.synth">synth</a></code> | Validate the construct tree and synthesize all workflows to CWL files. |

---

##### `toString` <a name="toString" id="wdk-lib.App.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.App.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.App.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.App.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.App.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.App.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.App.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `synth` <a name="synth" id="wdk-lib.App.synth"></a>

```java
public SynthManifest synth()
```

Validate the construct tree and synthesize all workflows to CWL files.

Each workflow gets its own subdirectory under the output directory.
Returns a manifest describing all files written.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.App.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.App.isConstruct"></a>

```java
import com.biobam.wdk.lib.App;

App.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.App.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.App.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.App.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.App.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.App.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.App.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.App.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.App.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.App.property.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |
| <code><a href="#wdk-lib.App.property.outdir">outdir</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.App.property.defaultRegistry">defaultRegistry</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.App.property.defaultResources">defaultResources</a></code> | <code><a href="#wdk-lib.RequirementProps">RequirementProps</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.App.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.App.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.App.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.App.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.App.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.App.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.App.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.App.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---

##### `outdir`<sup>Required</sup> <a name="outdir" id="wdk-lib.App.property.outdir"></a>

```java
public java.lang.String getOutdir();
```

- *Type:* java.lang.String

---

##### `defaultRegistry`<sup>Optional</sup> <a name="defaultRegistry" id="wdk-lib.App.property.defaultRegistry"></a>

```java
public java.lang.String getDefaultRegistry();
```

- *Type:* java.lang.String

---

##### `defaultResources`<sup>Optional</sup> <a name="defaultResources" id="wdk-lib.App.property.defaultResources"></a>

```java
public RequirementProps getDefaultResources();
```

- *Type:* <a href="#wdk-lib.RequirementProps">RequirementProps</a>

---


### BashTool <a name="BashTool" id="wdk-lib.BashTool"></a>

#### Initializers <a name="Initializers" id="wdk-lib.BashTool.Initializer"></a>

```java
import com.biobam.wdk.lib.BashTool;

new BashTool(java.lang.Object scope, java.lang.String id, IBashToolProps props);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.BashTool.Initializer.parameter.scope">scope</a></code> | <code>java.lang.Object</code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.BashTool.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.BashTool.Initializer.parameter.props">props</a></code> | <code><a href="#wdk-lib.IBashToolProps">IBashToolProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.BashTool.Initializer.parameter.scope"></a>

- *Type:* java.lang.Object

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.BashTool.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `props`<sup>Required</sup> <a name="props" id="wdk-lib.BashTool.Initializer.parameter.props"></a>

- *Type:* <a href="#wdk-lib.IBashToolProps">IBashToolProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.BashTool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.BashTool.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.BashTool.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.BashTool.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.BashTool.serialize">serialize</a></code> | Serialize the tool to a CWL file. |
| <code><a href="#wdk-lib.BashTool.createToolOutputs">createToolOutputs</a></code> | Creates a ToolOutputs instance for this tool. |
| <code><a href="#wdk-lib.BashTool.toMap">toMap</a></code> | Create a map repsentation of the tool following the CWL specification. |

---

##### `toString` <a name="toString" id="wdk-lib.BashTool.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.BashTool.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.BashTool.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.BashTool.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.BashTool.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.BashTool.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.BashTool.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.BashTool.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.BashTool.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the tool to a CWL file.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.BashTool.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `createToolOutputs` <a name="createToolOutputs" id="wdk-lib.BashTool.createToolOutputs"></a>

```java
public ToolOutputs createToolOutputs()
```

Creates a ToolOutputs instance for this tool.

This can be used during tool execution to generate cwl.output.json files.

##### `toMap` <a name="toMap" id="wdk-lib.BashTool.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Create a map repsentation of the tool following the CWL specification.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.BashTool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.BashTool.isConstruct"></a>

```java
import com.biobam.wdk.lib.BashTool;

BashTool.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.BashTool.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.BashTool.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.BashTool.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.BashTool.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.BashTool.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.BashTool.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.BashTool.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.BashTool.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.BashTool.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.BashTool.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.BashTool.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.BashTool.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.BashTool.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.BashTool.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.BashTool.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.BashTool.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.BashTool.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.BashTool.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.BashTool.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.BashTool.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.BashTool.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |
| <code><a href="#wdk-lib.BashTool.property.requirements">requirements</a></code> | <code>java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>></code> | *No description.* |
| <code><a href="#wdk-lib.BashTool.property.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.BashTool.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.BashTool.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.BashTool.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.BashTool.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.BashTool.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.BashTool.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.BashTool.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.BashTool.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.BashTool.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.BashTool.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.BashTool.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.BashTool.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.BashTool.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.BashTool.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.BashTool.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.BashTool.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.BashTool.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.BashTool.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.BashTool.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.BashTool.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---

##### `requirements`<sup>Required</sup> <a name="requirements" id="wdk-lib.BashTool.property.requirements"></a>

```java
public java.util.List<Requirement> getRequirements();
```

- *Type:* java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>>

---

##### `props`<sup>Required</sup> <a name="props" id="wdk-lib.BashTool.property.props"></a>

```java
public IToolProps getProps();
```

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---


### CheckFileNameTool <a name="CheckFileNameTool" id="wdk-lib.CheckFileNameTool"></a>

#### Initializers <a name="Initializers" id="wdk-lib.CheckFileNameTool.Initializer"></a>

```java
import com.biobam.wdk.lib.CheckFileNameTool;

new CheckFileNameTool(java.lang.Object scope, java.lang.String id);,new CheckFileNameTool(java.lang.Object scope, java.lang.String id, IToolProps props);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.CheckFileNameTool.Initializer.parameter.scope">scope</a></code> | <code>java.lang.Object</code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.CheckFileNameTool.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.CheckFileNameTool.Initializer.parameter.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.CheckFileNameTool.Initializer.parameter.scope"></a>

- *Type:* java.lang.Object

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CheckFileNameTool.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.CheckFileNameTool.Initializer.parameter.props"></a>

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.CheckFileNameTool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.CheckFileNameTool.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.CheckFileNameTool.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.CheckFileNameTool.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.CheckFileNameTool.serialize">serialize</a></code> | Serialize the tool to a CWL file. |
| <code><a href="#wdk-lib.CheckFileNameTool.createToolOutputs">createToolOutputs</a></code> | Creates a ToolOutputs instance for this tool. |
| <code><a href="#wdk-lib.CheckFileNameTool.toMap">toMap</a></code> | Create a map repsentation of the tool following the CWL specification. |

---

##### `toString` <a name="toString" id="wdk-lib.CheckFileNameTool.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.CheckFileNameTool.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.CheckFileNameTool.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.CheckFileNameTool.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.CheckFileNameTool.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.CheckFileNameTool.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.CheckFileNameTool.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.CheckFileNameTool.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.CheckFileNameTool.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the tool to a CWL file.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.CheckFileNameTool.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `createToolOutputs` <a name="createToolOutputs" id="wdk-lib.CheckFileNameTool.createToolOutputs"></a>

```java
public ToolOutputs createToolOutputs()
```

Creates a ToolOutputs instance for this tool.

This can be used during tool execution to generate cwl.output.json files.

##### `toMap` <a name="toMap" id="wdk-lib.CheckFileNameTool.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Create a map repsentation of the tool following the CWL specification.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.CheckFileNameTool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.CheckFileNameTool.isConstruct"></a>

```java
import com.biobam.wdk.lib.CheckFileNameTool;

CheckFileNameTool.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.CheckFileNameTool.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.CheckFileNameTool.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.CheckFileNameTool.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.CheckFileNameTool.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.CheckFileNameTool.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |
| <code><a href="#wdk-lib.CheckFileNameTool.property.requirements">requirements</a></code> | <code>java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>></code> | *No description.* |
| <code><a href="#wdk-lib.CheckFileNameTool.property.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |
| <code><a href="#wdk-lib.CheckFileNameTool.property.checkname">checkname</a></code> | <code><a href="#wdk-lib.Input">Input</a></code> | *No description.* |
| <code><a href="#wdk-lib.CheckFileNameTool.property.f1">f1</a></code> | <code><a href="#wdk-lib.Input">Input</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.CheckFileNameTool.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.CheckFileNameTool.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.CheckFileNameTool.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.CheckFileNameTool.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.CheckFileNameTool.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.CheckFileNameTool.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.CheckFileNameTool.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CheckFileNameTool.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.CheckFileNameTool.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.CheckFileNameTool.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.CheckFileNameTool.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.CheckFileNameTool.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.CheckFileNameTool.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.CheckFileNameTool.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.CheckFileNameTool.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.CheckFileNameTool.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.CheckFileNameTool.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.CheckFileNameTool.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.CheckFileNameTool.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.CheckFileNameTool.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---

##### `requirements`<sup>Required</sup> <a name="requirements" id="wdk-lib.CheckFileNameTool.property.requirements"></a>

```java
public java.util.List<Requirement> getRequirements();
```

- *Type:* java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>>

---

##### `props`<sup>Required</sup> <a name="props" id="wdk-lib.CheckFileNameTool.property.props"></a>

```java
public IToolProps getProps();
```

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---

##### `checkname`<sup>Required</sup> <a name="checkname" id="wdk-lib.CheckFileNameTool.property.checkname"></a>

```java
public Input getCheckname();
```

- *Type:* <a href="#wdk-lib.Input">Input</a>

---

##### `f1`<sup>Required</sup> <a name="f1" id="wdk-lib.CheckFileNameTool.property.f1"></a>

```java
public Input getF1();
```

- *Type:* <a href="#wdk-lib.Input">Input</a>

---


### CloudService <a name="CloudService" id="wdk-lib.CloudService"></a>

Class representing a Cloud Service, which is a type of Workflow with two steps, one that creates the parameters and one the service.

Everything should already be linked correctly internally between the two.
<br>
Note: Add the inputs to the parameters and outputs to the service. Inputs must have a prefix. e.g.:

<pre><code>
Input.file(this.parameters, 'fastaFile').withPrefix('--fastaFile');
Output.file(this.service, 'trimmedFasta').withGlob('*.trimmed.fasta');
</code></pre>

#### Initializers <a name="Initializers" id="wdk-lib.CloudService.Initializer"></a>

```java
import com.biobam.wdk.lib.CloudService;

CloudService.Builder.create(Workflow scope, java.lang.String id)
    .containerRepository(java.lang.String)
    .label(java.lang.String)
    .serviceId(java.lang.String)
    .serviceVersion(java.lang.String)
//  .assignedCores(java.lang.Number)
//  .assignedMemoryMb(java.lang.Number)
//  .assignedTempDirMb(java.lang.Number)
//  .envVars(java.util.Map<java.lang.String, java.lang.String>)
//  .mountPoint(java.lang.String)
//  .parameterValuesAsStrings(java.lang.Boolean)
//  .resourceFunction(java.lang.String)
//  .serviceDatabasePath(java.lang.String)
    .build();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.scope">scope</a></code> | <code><a href="#wdk-lib.Workflow">Workflow</a></code> | - The workflow this service belongs to. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | - A unique identifier for the service within its workflow. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.containerRepository">containerRepository</a></code> | <code>java.lang.String</code> | Repository where the container image is stored (e.g. 'your-registry.example.com'). This is only the base registry host, not the full image path. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.label">label</a></code> | <code>java.lang.String</code> | A descriptive label for the service. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.serviceId">serviceId</a></code> | <code>java.lang.String</code> | Unique identifier for the service. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.serviceVersion">serviceVersion</a></code> | <code>java.lang.String</code> | Version number of the service. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.assignedCores">assignedCores</a></code> | <code>java.lang.Number</code> | Optional: Number of CPU cores assigned to the service. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.assignedMemoryMb">assignedMemoryMb</a></code> | <code>java.lang.Number</code> | Optional: Amount of memory in MB assigned to the service. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.assignedTempDirMb">assignedTempDirMb</a></code> | <code>java.lang.Number</code> | Optional: Size of the temporary directory in MB. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.envVars">envVars</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Optional: Environment variable overrides for the service step. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.mountPoint">mountPoint</a></code> | <code>java.lang.String</code> | Optional: Mount point for the database. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.parameterValuesAsStrings">parameterValuesAsStrings</a></code> | <code>java.lang.Boolean</code> | Optional: Whether to create all parameter values as strings. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.resourceFunction">resourceFunction</a></code> | <code>java.lang.String</code> | Optional: JavaScript function body that computes resource requirements at runtime based on the service parameter values. |
| <code><a href="#wdk-lib.CloudService.Initializer.parameter.serviceDatabasePath">serviceDatabasePath</a></code> | <code>java.lang.String</code> | Optional: Path to the service's database. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.CloudService.Initializer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

The workflow this service belongs to.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CloudService.Initializer.parameter.id"></a>

- *Type:* java.lang.String

A unique identifier for the service within its workflow.

---

##### `containerRepository`<sup>Required</sup> <a name="containerRepository" id="wdk-lib.CloudService.Initializer.parameter.containerRepository"></a>

- *Type:* java.lang.String

Repository where the container image is stored (e.g. 'your-registry.example.com'). This is only the base registry host, not the full image path.

---

##### `label`<sup>Required</sup> <a name="label" id="wdk-lib.CloudService.Initializer.parameter.label"></a>

- *Type:* java.lang.String

A descriptive label for the service.

---

##### `serviceId`<sup>Required</sup> <a name="serviceId" id="wdk-lib.CloudService.Initializer.parameter.serviceId"></a>

- *Type:* java.lang.String

Unique identifier for the service.

---

##### `serviceVersion`<sup>Required</sup> <a name="serviceVersion" id="wdk-lib.CloudService.Initializer.parameter.serviceVersion"></a>

- *Type:* java.lang.String

Version number of the service.

---

##### `assignedCores`<sup>Optional</sup> <a name="assignedCores" id="wdk-lib.CloudService.Initializer.parameter.assignedCores"></a>

- *Type:* java.lang.Number

Optional: Number of CPU cores assigned to the service.

Defaults to 1 if not specified.

---

##### `assignedMemoryMb`<sup>Optional</sup> <a name="assignedMemoryMb" id="wdk-lib.CloudService.Initializer.parameter.assignedMemoryMb"></a>

- *Type:* java.lang.Number

Optional: Amount of memory in MB assigned to the service.

Defaults to 2048 MB if not specified.

---

##### `assignedTempDirMb`<sup>Optional</sup> <a name="assignedTempDirMb" id="wdk-lib.CloudService.Initializer.parameter.assignedTempDirMb"></a>

- *Type:* java.lang.Number

Optional: Size of the temporary directory in MB.

Defaults to 2048 MB if not specified.

---

##### `envVars`<sup>Optional</sup> <a name="envVars" id="wdk-lib.CloudService.Initializer.parameter.envVars"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Optional: Environment variable overrides for the service step.

CloudService provides sensible defaults for the standard env vars
(AWS_BATCH_JOB_ID, BUCKET_NAME, DEV_* paths, BATCH_MEMORY, BATCH_CPU, etc.).
Any key provided here will override the corresponding default value.
Additional keys not in the default set will be added as extra env vars.

---

##### `mountPoint`<sup>Optional</sup> <a name="mountPoint" id="wdk-lib.CloudService.Initializer.parameter.mountPoint"></a>

- *Type:* java.lang.String

Optional: Mount point for the database.

---

##### `parameterValuesAsStrings`<sup>Optional</sup> <a name="parameterValuesAsStrings" id="wdk-lib.CloudService.Initializer.parameter.parameterValuesAsStrings"></a>

- *Type:* java.lang.Boolean

Optional: Whether to create all parameter values as strings.

Look at how they are used currently.

---

##### `resourceFunction`<sup>Optional</sup> <a name="resourceFunction" id="wdk-lib.CloudService.Initializer.parameter.resourceFunction"></a>

- *Type:* java.lang.String

Optional: JavaScript function body that computes resource requirements at runtime based on the service parameter values.

The function receives a
`params` object whose keys are the parameter names and should return
`{cores: number, memory: number}`.

When set, the CWL ResourceRequirement on the service step uses expressions
that reference the computed values instead of static numbers. The
parameters ExpressionTool is extended to evaluate this function and output
`computed_cores` and `computed_memory` alongside the `parameters_file`.

Example:

```
var cores = 4; var memory = 8192;
if (params.database && params.database.indexOf('nr') !== -1) {
  cores = 8; memory = 16384;
}
return {cores: cores, memory: memory};
```

---

##### `serviceDatabasePath`<sup>Optional</sup> <a name="serviceDatabasePath" id="wdk-lib.CloudService.Initializer.parameter.serviceDatabasePath"></a>

- *Type:* java.lang.String

Optional: Path to the service's database.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.CloudService.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.CloudService.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.CloudService.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.CloudService.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.CloudService.serialize">serialize</a></code> | Serialize the step to a directory. |
| <code><a href="#wdk-lib.CloudService.addStep">addStep</a></code> | *No description.* |
| <code><a href="#wdk-lib.CloudService.checkLinks">checkLinks</a></code> | Compares both ends of every connection, in the sub-workflows as well. |
| <code><a href="#wdk-lib.CloudService.toMap">toMap</a></code> | Convert the object to a map representation following the CWL specification. |

---

##### `toString` <a name="toString" id="wdk-lib.CloudService.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.CloudService.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.CloudService.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.CloudService.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.CloudService.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.CloudService.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.CloudService.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.CloudService.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.CloudService.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the step to a directory.

If the step has substeps, they will be serialized recursively.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.CloudService.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `addStep` <a name="addStep" id="wdk-lib.CloudService.addStep"></a>

```java
public void addStep(IStep step)
```

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.CloudService.addStep.parameter.step"></a>

- *Type:* <a href="#wdk-lib.IStep">IStep</a>

---

##### `checkLinks` <a name="checkLinks" id="wdk-lib.CloudService.checkLinks"></a>

```java
public java.util.List<java.lang.String> checkLinks()
```

Compares both ends of every connection, in the sub-workflows as well.

It finds inputs without a value, a list where one file is expected (or the
other way round), values that may be missing, and files that should come
with another one. Nothing is checked unless this is called.

##### `toMap` <a name="toMap" id="wdk-lib.CloudService.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Convert the object to a map representation following the CWL specification.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.CloudService.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.CloudService.basicProps">basicProps</a></code> | *No description.* |
| <code><a href="#wdk-lib.CloudService.create">create</a></code> | Create a standalone workflow without an explicit App or parent scope. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.CloudService.isConstruct"></a>

```java
import com.biobam.wdk.lib.CloudService;

CloudService.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.CloudService.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `basicProps` <a name="basicProps" id="wdk-lib.CloudService.basicProps"></a>

```java
import com.biobam.wdk.lib.CloudService;

CloudService.basicProps()
```

##### `create` <a name="create" id="wdk-lib.CloudService.create"></a>

```java
import com.biobam.wdk.lib.CloudService;

CloudService.create(java.lang.String id)
```

Create a standalone workflow without an explicit App or parent scope.

Useful for quick scripts and single-workflow programs.

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CloudService.create.parameter.id"></a>

- *Type:* java.lang.String

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.CloudService.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.CloudService.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.CloudService.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.CloudService.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.CloudService.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.CloudService.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.CloudService.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.CloudService.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.CloudService.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.CloudService.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.CloudService.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.CloudService.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.CloudService.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.CloudService.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.CloudService.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.CloudService.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.CloudService.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.CloudService.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.CloudService.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.CloudService.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |
| <code><a href="#wdk-lib.CloudService.property.props">props</a></code> | <code><a href="#wdk-lib.IWorkflowProps">IWorkflowProps</a></code> | *No description.* |
| <code><a href="#wdk-lib.CloudService.property.requirements">requirements</a></code> | <code>java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>></code> | *No description.* |
| <code><a href="#wdk-lib.CloudService.property.parameters">parameters</a></code> | <code><a href="#wdk-lib.ExpressionTool">ExpressionTool</a></code> | *No description.* |
| <code><a href="#wdk-lib.CloudService.property.service">service</a></code> | <code><a href="#wdk-lib.Tool">Tool</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.CloudService.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.CloudService.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.CloudService.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.CloudService.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.CloudService.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.CloudService.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.CloudService.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CloudService.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.CloudService.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.CloudService.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.CloudService.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.CloudService.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.CloudService.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.CloudService.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.CloudService.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.CloudService.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.CloudService.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.CloudService.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.CloudService.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.CloudService.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---

##### `props`<sup>Required</sup> <a name="props" id="wdk-lib.CloudService.property.props"></a>

```java
public IWorkflowProps getProps();
```

- *Type:* <a href="#wdk-lib.IWorkflowProps">IWorkflowProps</a>

---

##### `requirements`<sup>Required</sup> <a name="requirements" id="wdk-lib.CloudService.property.requirements"></a>

```java
public java.util.List<Requirement> getRequirements();
```

- *Type:* java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>>

---

##### `parameters`<sup>Required</sup> <a name="parameters" id="wdk-lib.CloudService.property.parameters"></a>

```java
public ExpressionTool getParameters();
```

- *Type:* <a href="#wdk-lib.ExpressionTool">ExpressionTool</a>

---

##### `service`<sup>Required</sup> <a name="service" id="wdk-lib.CloudService.property.service"></a>

```java
public Tool getService();
```

- *Type:* <a href="#wdk-lib.Tool">Tool</a>

---


### Conditional <a name="Conditional" id="wdk-lib.Conditional"></a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Conditional.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.Conditional.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.Conditional.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.Conditional.whenBooleanInputIs">whenBooleanInputIs</a></code> | Skip this step if the boolean input associated to this condition does not match the specified value. |
| <code><a href="#wdk-lib.Conditional.whenInputNotNull">whenInputNotNull</a></code> | Skip this step if the specified input is null. |
| <code><a href="#wdk-lib.Conditional.whenInputsNotNull">whenInputsNotNull</a></code> | Skip this step if all specified inputs are not null. |

---

##### `toString` <a name="toString" id="wdk-lib.Conditional.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Conditional.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Conditional.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Conditional.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.Conditional.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Conditional.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.Conditional.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `whenBooleanInputIs` <a name="whenBooleanInputIs" id="wdk-lib.Conditional.whenBooleanInputIs"></a>

```java
public void whenBooleanInputIs(Input input, java.lang.Boolean value)
```

Skip this step if the boolean input associated to this condition does not match the specified value.

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.Conditional.whenBooleanInputIs.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

A boolean step input parameter.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Conditional.whenBooleanInputIs.parameter.value"></a>

- *Type:* java.lang.Boolean

<code>true</code> to run the step only if the input is true, <code>false</code> to run the step only if the input is false.

---

##### `whenInputNotNull` <a name="whenInputNotNull" id="wdk-lib.Conditional.whenInputNotNull"></a>

```java
public void whenInputNotNull(Input input)
```

Skip this step if the specified input is null.

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.Conditional.whenInputNotNull.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

One of the step input parameters.

e.g. `step.inputFile`

---

##### `whenInputsNotNull` <a name="whenInputsNotNull" id="wdk-lib.Conditional.whenInputsNotNull"></a>

```java
public void whenInputsNotNull(java.util.List<Input> inputs)
```

Skip this step if all specified inputs are not null.

###### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.Conditional.whenInputsNotNull.parameter.inputs"></a>

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

A list of step input parameters.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Conditional.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.Conditional.step">step</a></code> | *No description.* |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.Conditional.isConstruct"></a>

```java
import com.biobam.wdk.lib.Conditional;

Conditional.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.Conditional.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `step` <a name="step" id="wdk-lib.Conditional.step"></a>

```java
import com.biobam.wdk.lib.Conditional;

Conditional.step(IStep step)
```

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.Conditional.step.parameter.step"></a>

- *Type:* <a href="#wdk-lib.IStep">IStep</a>

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Conditional.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.Conditional.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.Conditional.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.Conditional.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.Conditional.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.Conditional.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.Conditional.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.Conditional.property.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |
| <code><a href="#wdk-lib.Conditional.property.expression">expression</a></code> | <code>java.lang.String</code> | Set a conditional expression for this step. |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.Conditional.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Conditional.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Conditional.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Conditional.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Conditional.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.Conditional.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Conditional.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Conditional.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---

##### `expression`<sup>Optional</sup> <a name="expression" id="wdk-lib.Conditional.property.expression"></a>

```java
public java.lang.String getExpression();
```

- *Type:* java.lang.String

Set a conditional expression for this step.

---


### Construct <a name="Construct" id="wdk-lib.Construct"></a>

Compatibility layer for wdk-lib Construct class This extends the AWS Constructs library while maintaining backward compatibility with the existing wdk-lib API.

#### Initializers <a name="Initializers" id="wdk-lib.Construct.Initializer"></a>

```java
import com.biobam.wdk.lib.Construct;

new Construct(java.lang.String id);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Construct.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Construct.Initializer.parameter.id"></a>

- *Type:* java.lang.String

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Construct.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.Construct.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.Construct.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |

---

##### `toString` <a name="toString" id="wdk-lib.Construct.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Construct.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Construct.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Construct.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.Construct.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Construct.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.Construct.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Construct.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.Construct.isConstruct"></a>

```java
import com.biobam.wdk.lib.Construct;

Construct.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.Construct.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Construct.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.Construct.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.Construct.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.Construct.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.Construct.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.Construct.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.Construct.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.Construct.property.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.Construct.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Construct.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Construct.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Construct.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Construct.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.Construct.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Construct.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Construct.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---


### CwlStep <a name="CwlStep" id="wdk-lib.CwlStep"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>

A tool or workflow that was written in CWL, used as a step of a WDK workflow.

The CWL goes into the exported workflow as it is: the WDK has no classes for
everything a CWL file can say, so nothing is translated. Only its inputs and
outputs become WDK objects, and those link like any others. The one thing
that is left out is the `format` of inputs, because the files of WDK steps
do not state a format and would be refused.

The file has to be complete, without references to other files. For a public
CWL, `node scripts/import-cwl.js <address> <file>` makes such a copy, which
is then kept with the code of the workflow.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Object index = CwlStep.fromFile(workflow, "index", "imported/samtools_index.cwl");
index.input("bam_sorted").linkTo(align.getBam());
report.bam.linkTo(index.output("bam_sorted_indexed"));
```


#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.CwlStep.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.CwlStep.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.CwlStep.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.CwlStep.hasSteps">hasSteps</a></code> | An imported workflow is one step: its own steps are not WDK objects. |
| <code><a href="#wdk-lib.CwlStep.serialize">serialize</a></code> | Serialize the step to a directory. |
| <code><a href="#wdk-lib.CwlStep.input">input</a></code> | The input with this name in the CWL. |
| <code><a href="#wdk-lib.CwlStep.output">output</a></code> | The output with this name in the CWL. |
| <code><a href="#wdk-lib.CwlStep.toMap">toMap</a></code> | Convert the object to a map representation following the CWL specification. |

---

##### `toString` <a name="toString" id="wdk-lib.CwlStep.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.CwlStep.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.CwlStep.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.CwlStep.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.CwlStep.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.CwlStep.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.CwlStep.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.CwlStep.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

An imported workflow is one step: its own steps are not WDK objects.

##### `serialize` <a name="serialize" id="wdk-lib.CwlStep.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the step to a directory.

If the step has substeps, they will be serialized recursively.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.CwlStep.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `input` <a name="input" id="wdk-lib.CwlStep.input"></a>

```java
public Input input(java.lang.String id)
```

The input with this name in the CWL.

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CwlStep.input.parameter.id"></a>

- *Type:* java.lang.String

---

##### `output` <a name="output" id="wdk-lib.CwlStep.output"></a>

```java
public Output output(java.lang.String id)
```

The output with this name in the CWL.

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CwlStep.output.parameter.id"></a>

- *Type:* java.lang.String

---

##### `toMap` <a name="toMap" id="wdk-lib.CwlStep.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Convert the object to a map representation following the CWL specification.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.CwlStep.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.CwlStep.fromFile">fromFile</a></code> | Use the CWL in a file, in YAML or JSON. |
| <code><a href="#wdk-lib.CwlStep.fromMap">fromMap</a></code> | Use a CWL document that is already read. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.CwlStep.isConstruct"></a>

```java
import com.biobam.wdk.lib.CwlStep;

CwlStep.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.CwlStep.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `fromFile` <a name="fromFile" id="wdk-lib.CwlStep.fromFile"></a>

```java
import com.biobam.wdk.lib.CwlStep;

CwlStep.fromFile(Workflow scope, java.lang.String id, java.lang.String path),CwlStep.fromFile(Workflow scope, java.lang.String id, java.lang.String path, CwlStepProps props)
```

Use the CWL in a file, in YAML or JSON.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.CwlStep.fromFile.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CwlStep.fromFile.parameter.id"></a>

- *Type:* java.lang.String

---

###### `path`<sup>Required</sup> <a name="path" id="wdk-lib.CwlStep.fromFile.parameter.path"></a>

- *Type:* java.lang.String

---

###### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.CwlStep.fromFile.parameter.props"></a>

- *Type:* <a href="#wdk-lib.CwlStepProps">CwlStepProps</a>

---

##### `fromMap` <a name="fromMap" id="wdk-lib.CwlStep.fromMap"></a>

```java
import com.biobam.wdk.lib.CwlStep;

CwlStep.fromMap(Workflow scope, java.lang.String id, java.util.Map<java.lang.String, java.lang.Object> document),CwlStep.fromMap(Workflow scope, java.lang.String id, java.util.Map<java.lang.String, java.lang.Object> document, CwlStepProps props)
```

Use a CWL document that is already read.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.CwlStep.fromMap.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CwlStep.fromMap.parameter.id"></a>

- *Type:* java.lang.String

---

###### `document`<sup>Required</sup> <a name="document" id="wdk-lib.CwlStep.fromMap.parameter.document"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

###### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.CwlStep.fromMap.parameter.props"></a>

- *Type:* <a href="#wdk-lib.CwlStepProps">CwlStepProps</a>

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.CwlStep.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.CwlStep.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.CwlStep.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.CwlStep.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.CwlStep.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.CwlStep.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.CwlStep.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.CwlStep.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.CwlStep.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.CwlStep.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.CwlStep.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.CwlStep.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.CwlStep.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.CwlStep.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.CwlStep.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.CwlStep.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.CwlStep.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.CwlStep.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.CwlStep.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.CwlStep.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.CwlStep.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.CwlStep.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.CwlStep.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.CwlStep.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.CwlStep.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.CwlStep.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.CwlStep.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.CwlStep.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.CwlStep.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.CwlStep.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.CwlStep.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.CwlStep.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.CwlStep.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.CwlStep.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.CwlStep.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.CwlStep.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.CwlStep.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.CwlStep.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.CwlStep.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.CwlStep.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---


### ExpressionTool <a name="ExpressionTool" id="wdk-lib.ExpressionTool"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>

#### Initializers <a name="Initializers" id="wdk-lib.ExpressionTool.Initializer"></a>

```java
import com.biobam.wdk.lib.ExpressionTool;

new ExpressionTool(Workflow scope, java.lang.String id);,new ExpressionTool(Workflow scope, java.lang.String id, IToolProps props);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.ExpressionTool.Initializer.parameter.scope">scope</a></code> | <code><a href="#wdk-lib.Workflow">Workflow</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.ExpressionTool.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.ExpressionTool.Initializer.parameter.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.ExpressionTool.Initializer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.ExpressionTool.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.ExpressionTool.Initializer.parameter.props"></a>

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ExpressionTool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.ExpressionTool.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.ExpressionTool.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.ExpressionTool.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.ExpressionTool.serialize">serialize</a></code> | Serialize the step to a directory. |
| <code><a href="#wdk-lib.ExpressionTool.toMap">toMap</a></code> | Create a CWL representation of this expression script that generates a JSON file with the parameters of the tool. |
| <code><a href="#wdk-lib.ExpressionTool.withExpression">withExpression</a></code> | Specify a custom JavaScript expression for this ExpressionTool. |

---

##### `toString` <a name="toString" id="wdk-lib.ExpressionTool.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.ExpressionTool.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.ExpressionTool.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.ExpressionTool.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.ExpressionTool.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.ExpressionTool.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.ExpressionTool.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.ExpressionTool.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.ExpressionTool.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the step to a directory.

If the step has substeps, they will be serialized recursively.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.ExpressionTool.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `toMap` <a name="toMap" id="wdk-lib.ExpressionTool.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Create a CWL representation of this expression script that generates a JSON file with the parameters of the tool.

##### `withExpression` <a name="withExpression" id="wdk-lib.ExpressionTool.withExpression"></a>

```java
public ExpressionTool withExpression(java.lang.String expression)
```

Specify a custom JavaScript expression for this ExpressionTool.

###### `expression`<sup>Required</sup> <a name="expression" id="wdk-lib.ExpressionTool.withExpression.parameter.expression"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ExpressionTool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.ExpressionTool.makeParametersAndResourcesExpression">makeParametersAndResourcesExpression</a></code> | Build a CWL expression that produces both the parameters JSON file and computed resource values ({computed_cores, computed_memory}). |
| <code><a href="#wdk-lib.ExpressionTool.makeParametersJsonExpression">makeParametersJsonExpression</a></code> | Create a CWL expression script that generates a JSON file with the parameters of the tool. |
| <code><a href="#wdk-lib.ExpressionTool.makeParametersJsonExpressionAllStrings">makeParametersJsonExpressionAllStrings</a></code> | Create a CWL expression script that generates a JSON file with the parameters of the tool. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.ExpressionTool.isConstruct"></a>

```java
import com.biobam.wdk.lib.ExpressionTool;

ExpressionTool.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.ExpressionTool.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `makeParametersAndResourcesExpression` <a name="makeParametersAndResourcesExpression" id="wdk-lib.ExpressionTool.makeParametersAndResourcesExpression"></a>

```java
import com.biobam.wdk.lib.ExpressionTool;

ExpressionTool.makeParametersAndResourcesExpression(java.lang.String resourceFunction, java.lang.Number defaultCores, java.lang.Number defaultMemory),ExpressionTool.makeParametersAndResourcesExpression(java.lang.String resourceFunction, java.lang.Number defaultCores, java.lang.Number defaultMemory, java.lang.Boolean allStrings)
```

Build a CWL expression that produces both the parameters JSON file and computed resource values ({computed_cores, computed_memory}).

###### `resourceFunction`<sup>Required</sup> <a name="resourceFunction" id="wdk-lib.ExpressionTool.makeParametersAndResourcesExpression.parameter.resourceFunction"></a>

- *Type:* java.lang.String

JS function body that receives a `params` object and must return `{cores: number, memory: number}`.

---

###### `defaultCores`<sup>Required</sup> <a name="defaultCores" id="wdk-lib.ExpressionTool.makeParametersAndResourcesExpression.parameter.defaultCores"></a>

- *Type:* java.lang.Number

Fallback cores if the function throws or is missing.

---

###### `defaultMemory`<sup>Required</sup> <a name="defaultMemory" id="wdk-lib.ExpressionTool.makeParametersAndResourcesExpression.parameter.defaultMemory"></a>

- *Type:* java.lang.Number

Fallback memory (MiB) if the function throws.

---

###### `allStrings`<sup>Optional</sup> <a name="allStrings" id="wdk-lib.ExpressionTool.makeParametersAndResourcesExpression.parameter.allStrings"></a>

- *Type:* java.lang.Boolean

Whether parameter values should be stringified (matches makeParametersJsonExpressionAllStrings behaviour).

---

##### `makeParametersJsonExpression` <a name="makeParametersJsonExpression" id="wdk-lib.ExpressionTool.makeParametersJsonExpression"></a>

```java
import com.biobam.wdk.lib.ExpressionTool;

ExpressionTool.makeParametersJsonExpression()
```

Create a CWL expression script that generates a JSON file with the parameters of the tool.

Example: call with makeParametersJsonExpression()

##### `makeParametersJsonExpressionAllStrings` <a name="makeParametersJsonExpressionAllStrings" id="wdk-lib.ExpressionTool.makeParametersJsonExpressionAllStrings"></a>

```java
import com.biobam.wdk.lib.ExpressionTool;

ExpressionTool.makeParametersJsonExpressionAllStrings()
```

Create a CWL expression script that generates a JSON file with the parameters of the tool.

All parameters are converted to strings.
Example: call with makeParametersJsonExpressionAllStrings()

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.ExpressionTool.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.ExpressionTool.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.ExpressionTool.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.ExpressionTool.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.ExpressionTool.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.ExpressionTool.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.ExpressionTool.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.ExpressionTool.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.ExpressionTool.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.ExpressionTool.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.ExpressionTool.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.ExpressionTool.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.ExpressionTool.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.ExpressionTool.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.ExpressionTool.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.ExpressionTool.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.ExpressionTool.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.ExpressionTool.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.ExpressionTool.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.ExpressionTool.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |
| <code><a href="#wdk-lib.ExpressionTool.property.expression">expression</a></code> | <code>java.lang.String</code> | Get the custom JavaScript expression for this ExpressionTool. |
| <code><a href="#wdk-lib.ExpressionTool.property.requirements">requirements</a></code> | <code>java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>></code> | *No description.* |
| <code><a href="#wdk-lib.ExpressionTool.property.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.ExpressionTool.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.ExpressionTool.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.ExpressionTool.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.ExpressionTool.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.ExpressionTool.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.ExpressionTool.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.ExpressionTool.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.ExpressionTool.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.ExpressionTool.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.ExpressionTool.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.ExpressionTool.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.ExpressionTool.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.ExpressionTool.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.ExpressionTool.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.ExpressionTool.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.ExpressionTool.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.ExpressionTool.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.ExpressionTool.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.ExpressionTool.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.ExpressionTool.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---

##### `expression`<sup>Required</sup> <a name="expression" id="wdk-lib.ExpressionTool.property.expression"></a>

```java
public java.lang.String getExpression();
```

- *Type:* java.lang.String

Get the custom JavaScript expression for this ExpressionTool.

---

##### `requirements`<sup>Required</sup> <a name="requirements" id="wdk-lib.ExpressionTool.property.requirements"></a>

```java
public java.util.List<Requirement> getRequirements();
```

- *Type:* java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>>

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.ExpressionTool.property.props"></a>

```java
public IToolProps getProps();
```

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---


### FirstOrNullExpressionTool <a name="FirstOrNullExpressionTool" id="wdk-lib.FirstOrNullExpressionTool"></a>

FirstOrNullExpressionTool picks the first non-null element from an array input.

This is useful for merging multiple optional outputs into a single output where only the first available value is needed.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
// Custom input and output IDs with different data type
Object pickFirstString = FirstOrNullExpressionTool.Builder.create(workflow, "pick_first_string", TypeIn.string()).inputId("string_array").outputId("selected_string").build();
```


#### Initializers <a name="Initializers" id="wdk-lib.FirstOrNullExpressionTool.Initializer"></a>

```java
import com.biobam.wdk.lib.FirstOrNullExpressionTool;

new FirstOrNullExpressionTool(Workflow scope, java.lang.String id, TypeIn inputType);,new FirstOrNullExpressionTool(Workflow scope, java.lang.String id, TypeIn inputType, IFirstOrNullExpressionToolProps props);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.Initializer.parameter.scope">scope</a></code> | <code><a href="#wdk-lib.Workflow">Workflow</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.Initializer.parameter.inputType">inputType</a></code> | <code><a href="#wdk-lib.TypeIn">TypeIn</a></code> | *No description.* |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.Initializer.parameter.props">props</a></code> | <code><a href="#wdk-lib.IFirstOrNullExpressionToolProps">IFirstOrNullExpressionToolProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.FirstOrNullExpressionTool.Initializer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.FirstOrNullExpressionTool.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputType`<sup>Required</sup> <a name="inputType" id="wdk-lib.FirstOrNullExpressionTool.Initializer.parameter.inputType"></a>

- *Type:* <a href="#wdk-lib.TypeIn">TypeIn</a>

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.FirstOrNullExpressionTool.Initializer.parameter.props"></a>

- *Type:* <a href="#wdk-lib.IFirstOrNullExpressionToolProps">IFirstOrNullExpressionToolProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.serialize">serialize</a></code> | Serialize the step to a directory. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.toMap">toMap</a></code> | Create a CWL representation of this expression script that generates a JSON file with the parameters of the tool. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.withExpression">withExpression</a></code> | Specify a custom JavaScript expression for this ExpressionTool. |

---

##### `toString` <a name="toString" id="wdk-lib.FirstOrNullExpressionTool.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.FirstOrNullExpressionTool.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.FirstOrNullExpressionTool.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.FirstOrNullExpressionTool.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.FirstOrNullExpressionTool.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.FirstOrNullExpressionTool.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.FirstOrNullExpressionTool.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.FirstOrNullExpressionTool.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.FirstOrNullExpressionTool.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the step to a directory.

If the step has substeps, they will be serialized recursively.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.FirstOrNullExpressionTool.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `toMap` <a name="toMap" id="wdk-lib.FirstOrNullExpressionTool.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Create a CWL representation of this expression script that generates a JSON file with the parameters of the tool.

##### `withExpression` <a name="withExpression" id="wdk-lib.FirstOrNullExpressionTool.withExpression"></a>

```java
public ExpressionTool withExpression(java.lang.String expression)
```

Specify a custom JavaScript expression for this ExpressionTool.

###### `expression`<sup>Required</sup> <a name="expression" id="wdk-lib.FirstOrNullExpressionTool.withExpression.parameter.expression"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.makeParametersAndResourcesExpression">makeParametersAndResourcesExpression</a></code> | Build a CWL expression that produces both the parameters JSON file and computed resource values ({computed_cores, computed_memory}). |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.makeParametersJsonExpression">makeParametersJsonExpression</a></code> | Create a CWL expression script that generates a JSON file with the parameters of the tool. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.makeParametersJsonExpressionAllStrings">makeParametersJsonExpressionAllStrings</a></code> | Create a CWL expression script that generates a JSON file with the parameters of the tool. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.FirstOrNullExpressionTool.isConstruct"></a>

```java
import com.biobam.wdk.lib.FirstOrNullExpressionTool;

FirstOrNullExpressionTool.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.FirstOrNullExpressionTool.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `makeParametersAndResourcesExpression` <a name="makeParametersAndResourcesExpression" id="wdk-lib.FirstOrNullExpressionTool.makeParametersAndResourcesExpression"></a>

```java
import com.biobam.wdk.lib.FirstOrNullExpressionTool;

FirstOrNullExpressionTool.makeParametersAndResourcesExpression(java.lang.String resourceFunction, java.lang.Number defaultCores, java.lang.Number defaultMemory),FirstOrNullExpressionTool.makeParametersAndResourcesExpression(java.lang.String resourceFunction, java.lang.Number defaultCores, java.lang.Number defaultMemory, java.lang.Boolean allStrings)
```

Build a CWL expression that produces both the parameters JSON file and computed resource values ({computed_cores, computed_memory}).

###### `resourceFunction`<sup>Required</sup> <a name="resourceFunction" id="wdk-lib.FirstOrNullExpressionTool.makeParametersAndResourcesExpression.parameter.resourceFunction"></a>

- *Type:* java.lang.String

JS function body that receives a `params` object and must return `{cores: number, memory: number}`.

---

###### `defaultCores`<sup>Required</sup> <a name="defaultCores" id="wdk-lib.FirstOrNullExpressionTool.makeParametersAndResourcesExpression.parameter.defaultCores"></a>

- *Type:* java.lang.Number

Fallback cores if the function throws or is missing.

---

###### `defaultMemory`<sup>Required</sup> <a name="defaultMemory" id="wdk-lib.FirstOrNullExpressionTool.makeParametersAndResourcesExpression.parameter.defaultMemory"></a>

- *Type:* java.lang.Number

Fallback memory (MiB) if the function throws.

---

###### `allStrings`<sup>Optional</sup> <a name="allStrings" id="wdk-lib.FirstOrNullExpressionTool.makeParametersAndResourcesExpression.parameter.allStrings"></a>

- *Type:* java.lang.Boolean

Whether parameter values should be stringified (matches makeParametersJsonExpressionAllStrings behaviour).

---

##### `makeParametersJsonExpression` <a name="makeParametersJsonExpression" id="wdk-lib.FirstOrNullExpressionTool.makeParametersJsonExpression"></a>

```java
import com.biobam.wdk.lib.FirstOrNullExpressionTool;

FirstOrNullExpressionTool.makeParametersJsonExpression()
```

Create a CWL expression script that generates a JSON file with the parameters of the tool.

Example: call with makeParametersJsonExpression()

##### `makeParametersJsonExpressionAllStrings` <a name="makeParametersJsonExpressionAllStrings" id="wdk-lib.FirstOrNullExpressionTool.makeParametersJsonExpressionAllStrings"></a>

```java
import com.biobam.wdk.lib.FirstOrNullExpressionTool;

FirstOrNullExpressionTool.makeParametersJsonExpressionAllStrings()
```

Create a CWL expression script that generates a JSON file with the parameters of the tool.

All parameters are converted to strings.
Example: call with makeParametersJsonExpressionAllStrings()

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.expression">expression</a></code> | <code>java.lang.String</code> | Get the custom JavaScript expression for this ExpressionTool. |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.requirements">requirements</a></code> | <code>java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>></code> | *No description.* |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.input">input</a></code> | <code><a href="#wdk-lib.Input">Input</a></code> | *No description.* |
| <code><a href="#wdk-lib.FirstOrNullExpressionTool.property.output">output</a></code> | <code><a href="#wdk-lib.Output">Output</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.FirstOrNullExpressionTool.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.FirstOrNullExpressionTool.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.FirstOrNullExpressionTool.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.FirstOrNullExpressionTool.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.FirstOrNullExpressionTool.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.FirstOrNullExpressionTool.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.FirstOrNullExpressionTool.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.FirstOrNullExpressionTool.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.FirstOrNullExpressionTool.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.FirstOrNullExpressionTool.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.FirstOrNullExpressionTool.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.FirstOrNullExpressionTool.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.FirstOrNullExpressionTool.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.FirstOrNullExpressionTool.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.FirstOrNullExpressionTool.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.FirstOrNullExpressionTool.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.FirstOrNullExpressionTool.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.FirstOrNullExpressionTool.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.FirstOrNullExpressionTool.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.FirstOrNullExpressionTool.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---

##### `expression`<sup>Required</sup> <a name="expression" id="wdk-lib.FirstOrNullExpressionTool.property.expression"></a>

```java
public java.lang.String getExpression();
```

- *Type:* java.lang.String

Get the custom JavaScript expression for this ExpressionTool.

---

##### `requirements`<sup>Required</sup> <a name="requirements" id="wdk-lib.FirstOrNullExpressionTool.property.requirements"></a>

```java
public java.util.List<Requirement> getRequirements();
```

- *Type:* java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>>

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.FirstOrNullExpressionTool.property.props"></a>

```java
public IToolProps getProps();
```

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---

##### `input`<sup>Required</sup> <a name="input" id="wdk-lib.FirstOrNullExpressionTool.property.input"></a>

```java
public Input getInput();
```

- *Type:* <a href="#wdk-lib.Input">Input</a>

---

##### `output`<sup>Required</sup> <a name="output" id="wdk-lib.FirstOrNullExpressionTool.property.output"></a>

```java
public Output getOutput();
```

- *Type:* <a href="#wdk-lib.Output">Output</a>

---


### Input <a name="Input" id="wdk-lib.Input"></a>

Represents an input parameter of a workflow or a tool.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Object root = Constructs.createRoot("root");
Object input = Input.string(root, "myInput").withDefaultValue("default").withDoc("This is my input");
```


#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Input.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.Input.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.Input.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.Input.linkTo">linkTo</a></code> | Links the input to another input or output. |
| <code><a href="#wdk-lib.Input.pickValue">pickValue</a></code> | Set the PickValueMethod for this linkable if there are multiple sources linked to it. |
| <code><a href="#wdk-lib.Input.allowNullElements">allowNullElements</a></code> | Sets the type of the input elements of an array to be nullable. |
| <code><a href="#wdk-lib.Input.as">as</a></code> | Changes the ID of the input and returns the modified input instance. |
| <code><a href="#wdk-lib.Input.containsFileOrDirectory">containsFileOrDirectory</a></code> | Check if this input can link to at least a File or Directory. |
| <code><a href="#wdk-lib.Input.inScope">inScope</a></code> | Get the linked input corresponding to the target scope. |
| <code><a href="#wdk-lib.Input.isArray">isArray</a></code> | Checks if the input is an array type. |
| <code><a href="#wdk-lib.Input.makeOptional">makeOptional</a></code> | Sets the optionality of the input. |
| <code><a href="#wdk-lib.Input.makeSeparate">makeSeparate</a></code> | Sets whether the input items should be separated. |
| <code><a href="#wdk-lib.Input.toMap">toMap</a></code> | Converts the input to a CWL-compatible JSON object. |
| <code><a href="#wdk-lib.Input.withDefaultValue">withDefaultValue</a></code> | Assigns a default value to the input. |
| <code><a href="#wdk-lib.Input.withDoc">withDoc</a></code> | Adds documentation to the input. |
| <code><a href="#wdk-lib.Input.withItemSeparator">withItemSeparator</a></code> | Sets an item separator for array inputs. |
| <code><a href="#wdk-lib.Input.withLabel">withLabel</a></code> | Sets a label for the input. |
| <code><a href="#wdk-lib.Input.withPosition">withPosition</a></code> | Specifies a position for the input. |
| <code><a href="#wdk-lib.Input.withPrefix">withPrefix</a></code> | Sets a prefix for the input. |

---

##### `toString` <a name="toString" id="wdk-lib.Input.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Input.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Input.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Input.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.Input.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Input.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.Input.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `linkTo` <a name="linkTo" id="wdk-lib.Input.linkTo"></a>

```java
public ILinkable linkTo(ILinkable linkable)
```

Links the input to another input or output.

###### `linkable`<sup>Required</sup> <a name="linkable" id="wdk-lib.Input.linkTo.parameter.linkable"></a>

- *Type:* <a href="#wdk-lib.ILinkable">ILinkable</a>

The input or output to link to.

---

##### `pickValue` <a name="pickValue" id="wdk-lib.Input.pickValue"></a>

```java
public ILinkable pickValue(PickValueMethod method)
```

Set the PickValueMethod for this linkable if there are multiple sources linked to it.

###### `method`<sup>Required</sup> <a name="method" id="wdk-lib.Input.pickValue.parameter.method"></a>

- *Type:* <a href="#wdk-lib.PickValueMethod">PickValueMethod</a>

---

##### `allowNullElements` <a name="allowNullElements" id="wdk-lib.Input.allowNullElements"></a>

```java
public Input allowNullElements()
```

Sets the type of the input elements of an array to be nullable.

##### `as` <a name="as" id="wdk-lib.Input.as"></a>

```java
public Input as(java.lang.String newId)
```

Changes the ID of the input and returns the modified input instance.

###### `newId`<sup>Required</sup> <a name="newId" id="wdk-lib.Input.as.parameter.newId"></a>

- *Type:* java.lang.String

The new identifier for this input.

---

##### `containsFileOrDirectory` <a name="containsFileOrDirectory" id="wdk-lib.Input.containsFileOrDirectory"></a>

```java
public java.lang.Boolean containsFileOrDirectory()
```

Check if this input can link to at least a File or Directory.

##### `inScope` <a name="inScope" id="wdk-lib.Input.inScope"></a>

```java
public Input inScope(StepConstruct targetScope)
```

Get the linked input corresponding to the target scope.

If the target scope is the same as the current scope, return the current instance.
Note: The scope must be in one of the upper hierarchies of the current scope.

###### `targetScope`<sup>Required</sup> <a name="targetScope" id="wdk-lib.Input.inScope.parameter.targetScope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The target scope to find the linked input.

---

##### `isArray` <a name="isArray" id="wdk-lib.Input.isArray"></a>

```java
public java.lang.Boolean isArray()
```

Checks if the input is an array type.

##### `makeOptional` <a name="makeOptional" id="wdk-lib.Input.makeOptional"></a>

```java
public Input makeOptional(java.lang.Boolean optional)
```

Sets the optionality of the input.

###### `optional`<sup>Required</sup> <a name="optional" id="wdk-lib.Input.makeOptional.parameter.optional"></a>

- *Type:* java.lang.Boolean

A flag indicating if the input should be optional.

---

##### `makeSeparate` <a name="makeSeparate" id="wdk-lib.Input.makeSeparate"></a>

```java
public Input makeSeparate(java.lang.Boolean separate)
```

Sets whether the input items should be separated.

###### `separate`<sup>Required</sup> <a name="separate" id="wdk-lib.Input.makeSeparate.parameter.separate"></a>

- *Type:* java.lang.Boolean

A flag indicating separation status.

---

##### `toMap` <a name="toMap" id="wdk-lib.Input.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Converts the input to a CWL-compatible JSON object.

##### `withDefaultValue` <a name="withDefaultValue" id="wdk-lib.Input.withDefaultValue"></a>

```java
public Input withDefaultValue(java.lang.Object defaultValue)
```

Assigns a default value to the input.

###### `defaultValue`<sup>Required</sup> <a name="defaultValue" id="wdk-lib.Input.withDefaultValue.parameter.defaultValue"></a>

- *Type:* java.lang.Object

The default value to assign.

---

##### `withDoc` <a name="withDoc" id="wdk-lib.Input.withDoc"></a>

```java
public Input withDoc(java.lang.String doc)
```

Adds documentation to the input.

###### `doc`<sup>Required</sup> <a name="doc" id="wdk-lib.Input.withDoc.parameter.doc"></a>

- *Type:* java.lang.String

The documentation string to add.

---

##### `withItemSeparator` <a name="withItemSeparator" id="wdk-lib.Input.withItemSeparator"></a>

```java
public Input withItemSeparator(java.lang.String separator)
```

Sets an item separator for array inputs.

###### `separator`<sup>Required</sup> <a name="separator" id="wdk-lib.Input.withItemSeparator.parameter.separator"></a>

- *Type:* java.lang.String

The separator string to set.

---

##### `withLabel` <a name="withLabel" id="wdk-lib.Input.withLabel"></a>

```java
public Input withLabel(java.lang.String label)
```

Sets a label for the input.

###### `label`<sup>Required</sup> <a name="label" id="wdk-lib.Input.withLabel.parameter.label"></a>

- *Type:* java.lang.String

The label to set.

---

##### `withPosition` <a name="withPosition" id="wdk-lib.Input.withPosition"></a>

```java
public Input withPosition(java.lang.Number position)
```

Specifies a position for the input.

###### `position`<sup>Required</sup> <a name="position" id="wdk-lib.Input.withPosition.parameter.position"></a>

- *Type:* java.lang.Number

The position index to set.

---

##### `withPrefix` <a name="withPrefix" id="wdk-lib.Input.withPrefix"></a>

```java
public Input withPrefix(java.lang.String prefix)
```

Sets a prefix for the input.

###### `prefix`<sup>Required</sup> <a name="prefix" id="wdk-lib.Input.withPrefix.parameter.prefix"></a>

- *Type:* java.lang.String

The prefix to set.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Input.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.Input.array">array</a></code> | Creates an array input of a type passed by parameter. |
| <code><a href="#wdk-lib.Input.bool">bool</a></code> | Creates a boolean type input. |
| <code><a href="#wdk-lib.Input.copyInContext">copyInContext</a></code> | Copy the same input in the context of another scope. |
| <code><a href="#wdk-lib.Input.custom">custom</a></code> | Creates a custom type input. |
| <code><a href="#wdk-lib.Input.directory">directory</a></code> | Creates a directory type input. |
| <code><a href="#wdk-lib.Input.double">double</a></code> | Creates a double type input. |
| <code><a href="#wdk-lib.Input.file">file</a></code> | Creates a file type input. |
| <code><a href="#wdk-lib.Input.fileArray">fileArray</a></code> | Creates a file array type input. |
| <code><a href="#wdk-lib.Input.float">float</a></code> | Creates a float type input. |
| <code><a href="#wdk-lib.Input.fromStepInput">fromStepInput</a></code> | Create an input from a step input, using the same ID and type. |
| <code><a href="#wdk-lib.Input.integer">integer</a></code> | Creates an integer type input. |
| <code><a href="#wdk-lib.Input.string">string</a></code> | Creates a string type input. |
| <code><a href="#wdk-lib.Input.stringArray">stringArray</a></code> | Creates a string array type input. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.Input.isConstruct"></a>

```java
import com.biobam.wdk.lib.Input;

Input.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.Input.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `array` <a name="array" id="wdk-lib.Input.array"></a>

```java
import com.biobam.wdk.lib.Input;

Input.array(StepConstruct scope, java.lang.String id, TypeIn itemsType)
```

Creates an array input of a type passed by parameter.

<pre>
Input.array(root, 'myArray', TypeIn.string())
</pre>

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.array.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.array.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

###### `itemsType`<sup>Required</sup> <a name="itemsType" id="wdk-lib.Input.array.parameter.itemsType"></a>

- *Type:* <a href="#wdk-lib.TypeIn">TypeIn</a>

The type of the array from the Type class.

It can be BOOLEAN, INT, DOUBLE, FLOAT, STRING, FILE, DIRECTORY.

---

##### `bool` <a name="bool" id="wdk-lib.Input.bool"></a>

```java
import com.biobam.wdk.lib.Input;

Input.bool(StepConstruct scope, java.lang.String id)
```

Creates a boolean type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.bool.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.bool.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

##### `copyInContext` <a name="copyInContext" id="wdk-lib.Input.copyInContext"></a>

```java
import com.biobam.wdk.lib.Input;

Input.copyInContext(StepConstruct scope, Input input)
```

Copy the same input in the context of another scope.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.copyInContext.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.Input.copyInContext.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

The existing input to copy.

---

##### `custom` <a name="custom" id="wdk-lib.Input.custom"></a>

```java
import com.biobam.wdk.lib.Input;

Input.custom(StepConstruct scope, java.lang.String id, TypeIn typeIn)
```

Creates a custom type input.

<pre>
// Example creating an array of file arrays
Input.custom(root, 'myCustom', TypeIn.arrayOf(TypeIn.arrayOfTypeIn.int())))
</pre>

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.custom.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.custom.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

###### `typeIn`<sup>Required</sup> <a name="typeIn" id="wdk-lib.Input.custom.parameter.typeIn"></a>

- *Type:* <a href="#wdk-lib.TypeIn">TypeIn</a>

The type of the input.

Use the TypeIn class to create a custom input.

---

##### `directory` <a name="directory" id="wdk-lib.Input.directory"></a>

```java
import com.biobam.wdk.lib.Input;

Input.directory(StepConstruct scope, java.lang.String id)
```

Creates a directory type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.directory.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.directory.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

##### `double` <a name="double" id="wdk-lib.Input.double"></a>

```java
import com.biobam.wdk.lib.Input;

Input.double(StepConstruct scope, java.lang.String id)
```

Creates a double type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.double.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.double.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

##### `file` <a name="file" id="wdk-lib.Input.file"></a>

```java
import com.biobam.wdk.lib.Input;

Input.file(StepConstruct scope, java.lang.String id)
```

Creates a file type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.file.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.file.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

##### `fileArray` <a name="fileArray" id="wdk-lib.Input.fileArray"></a>

```java
import com.biobam.wdk.lib.Input;

Input.fileArray(StepConstruct scope, java.lang.String id)
```

Creates a file array type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.fileArray.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.fileArray.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

##### `float` <a name="float" id="wdk-lib.Input.float"></a>

```java
import com.biobam.wdk.lib.Input;

Input.float(StepConstruct scope, java.lang.String id)
```

Creates a float type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.float.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.float.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

##### `fromStepInput` <a name="fromStepInput" id="wdk-lib.Input.fromStepInput"></a>

```java
import com.biobam.wdk.lib.Input;

Input.fromStepInput(StepConstruct scope, Input input)
```

Create an input from a step input, using the same ID and type.

It also copies the default value, the optional flag, and the doc.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.fromStepInput.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

---

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.Input.fromStepInput.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

---

##### `integer` <a name="integer" id="wdk-lib.Input.integer"></a>

```java
import com.biobam.wdk.lib.Input;

Input.integer(StepConstruct scope, java.lang.String id)
```

Creates an integer type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.integer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.integer.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

##### `string` <a name="string" id="wdk-lib.Input.string"></a>

```java
import com.biobam.wdk.lib.Input;

Input.string(StepConstruct scope, java.lang.String id)
```

Creates a string type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.string.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.string.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

##### `stringArray` <a name="stringArray" id="wdk-lib.Input.stringArray"></a>

```java
import com.biobam.wdk.lib.Input;

Input.stringArray(StepConstruct scope, java.lang.String id)
```

Creates a string array type input.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Input.stringArray.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this input is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.stringArray.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this input.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Input.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.Input.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.Input.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.Input.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.Input.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.Input.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.Input.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the parent construct scope. |
| <code><a href="#wdk-lib.Input.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.Input.property.idAsReference">idAsReference</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.Input.property.linked">linked</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.Input.property.links">links</a></code> | <code>java.util.List<<a href="#wdk-lib.ILinkable">ILinkable</a>></code> | *No description.* |
| <code><a href="#wdk-lib.Input.property.multiLinked">multiLinked</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.Input.property.referenced">referenced</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.Input.property.pickValueMethod">pickValueMethod</a></code> | <code><a href="#wdk-lib.PickValueMethod">PickValueMethod</a></code> | *No description.* |
| <code><a href="#wdk-lib.Input.property.defaultValue">defaultValue</a></code> | <code>java.lang.Object</code> | Retrieves the default value of the input. |
| <code><a href="#wdk-lib.Input.property.optional">optional</a></code> | <code>java.lang.Boolean</code> | Indicates whether the input is optional. |
| <code><a href="#wdk-lib.Input.property.type">type</a></code> | <code>java.lang.String</code> | Retrieves the type of the input as a string representation. |
| <code><a href="#wdk-lib.Input.property.doc">doc</a></code> | <code>java.lang.String</code> | Retrieves the documentation associated with the input. |
| <code><a href="#wdk-lib.Input.property.label">label</a></code> | <code>java.lang.String</code> | Retrieves the label associated with the input. |
| <code><a href="#wdk-lib.Input.property.prefix">prefix</a></code> | <code>java.lang.String</code> | Retrieves the prefix associated with the input. |
| <code><a href="#wdk-lib.Input.property.valueFrom">valueFrom</a></code> | <code>java.lang.String</code> | Retrieves the expression from which the input's value is derived. |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.Input.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Input.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Input.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Input.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Input.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.Input.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Input.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the parent construct scope.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Input.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `idAsReference`<sup>Required</sup> <a name="idAsReference" id="wdk-lib.Input.property.idAsReference"></a>

```java
public java.lang.String getIdAsReference();
```

- *Type:* java.lang.String

---

##### `linked`<sup>Required</sup> <a name="linked" id="wdk-lib.Input.property.linked"></a>

```java
public java.lang.Boolean getLinked();
```

- *Type:* java.lang.Boolean

---

##### `links`<sup>Required</sup> <a name="links" id="wdk-lib.Input.property.links"></a>

```java
public java.util.List<ILinkable> getLinks();
```

- *Type:* java.util.List<<a href="#wdk-lib.ILinkable">ILinkable</a>>

---

##### `multiLinked`<sup>Required</sup> <a name="multiLinked" id="wdk-lib.Input.property.multiLinked"></a>

```java
public java.lang.Boolean getMultiLinked();
```

- *Type:* java.lang.Boolean

---

##### `referenced`<sup>Required</sup> <a name="referenced" id="wdk-lib.Input.property.referenced"></a>

```java
public java.lang.Boolean getReferenced();
```

- *Type:* java.lang.Boolean

---

##### `pickValueMethod`<sup>Optional</sup> <a name="pickValueMethod" id="wdk-lib.Input.property.pickValueMethod"></a>

```java
public PickValueMethod getPickValueMethod();
```

- *Type:* <a href="#wdk-lib.PickValueMethod">PickValueMethod</a>

---

##### `defaultValue`<sup>Required</sup> <a name="defaultValue" id="wdk-lib.Input.property.defaultValue"></a>

```java
public java.lang.Object getDefaultValue();
```

- *Type:* java.lang.Object

Retrieves the default value of the input.

---

##### `optional`<sup>Required</sup> <a name="optional" id="wdk-lib.Input.property.optional"></a>

```java
public java.lang.Boolean getOptional();
```

- *Type:* java.lang.Boolean

Indicates whether the input is optional.

---

##### `type`<sup>Required</sup> <a name="type" id="wdk-lib.Input.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

Retrieves the type of the input as a string representation.

---

##### `doc`<sup>Optional</sup> <a name="doc" id="wdk-lib.Input.property.doc"></a>

```java
public java.lang.String getDoc();
```

- *Type:* java.lang.String

Retrieves the documentation associated with the input.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.Input.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

Retrieves the label associated with the input.

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="wdk-lib.Input.property.prefix"></a>

```java
public java.lang.String getPrefix();
```

- *Type:* java.lang.String

Retrieves the prefix associated with the input.

---

##### `valueFrom`<sup>Optional</sup> <a name="valueFrom" id="wdk-lib.Input.property.valueFrom"></a>

```java
public java.lang.String getValueFrom();
```

- *Type:* java.lang.String

Retrieves the expression from which the input's value is derived.

Sets the expression from which the input's value is derived. Use this in the workflows to set a value of a step input from some other value.

---

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
tool.getMessage().getValueFrom() = "Hello World!"; // This will set the value of the step input to 'Hello World!'
tool.getWidth().getValueFrom() = Value.double(3.14); // This will set the value of the step input to 3.14
tool.getHeight().getValueFrom() = Value.expression("inputs.my_input * 2");
```



### LinkableConstruct <a name="LinkableConstruct" id="wdk-lib.LinkableConstruct"></a>

- *Implements:* <a href="#wdk-lib.ILinkable">ILinkable</a>

#### Initializers <a name="Initializers" id="wdk-lib.LinkableConstruct.Initializer"></a>

```java
import com.biobam.wdk.lib.LinkableConstruct;

new LinkableConstruct(Construct scope, java.lang.String id);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.LinkableConstruct.Initializer.parameter.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.LinkableConstruct.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.LinkableConstruct.Initializer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.LinkableConstruct.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.LinkableConstruct.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.LinkableConstruct.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.LinkableConstruct.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.LinkableConstruct.linkTo">linkTo</a></code> | Link this linkable construct to another one. |
| <code><a href="#wdk-lib.LinkableConstruct.pickValue">pickValue</a></code> | Set the PickValueMethod for this linkable if there are multiple sources linked to it. |

---

##### `toString` <a name="toString" id="wdk-lib.LinkableConstruct.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.LinkableConstruct.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.LinkableConstruct.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.LinkableConstruct.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.LinkableConstruct.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.LinkableConstruct.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.LinkableConstruct.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `linkTo` <a name="linkTo" id="wdk-lib.LinkableConstruct.linkTo"></a>

```java
public ILinkable linkTo(ILinkable linkInput)
```

Link this linkable construct to another one.

###### `linkInput`<sup>Required</sup> <a name="linkInput" id="wdk-lib.LinkableConstruct.linkTo.parameter.linkInput"></a>

- *Type:* <a href="#wdk-lib.ILinkable">ILinkable</a>

---

##### `pickValue` <a name="pickValue" id="wdk-lib.LinkableConstruct.pickValue"></a>

```java
public ILinkable pickValue(PickValueMethod method)
```

Set the PickValueMethod for this linkable if there are multiple sources linked to it.

###### `method`<sup>Required</sup> <a name="method" id="wdk-lib.LinkableConstruct.pickValue.parameter.method"></a>

- *Type:* <a href="#wdk-lib.PickValueMethod">PickValueMethod</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.LinkableConstruct.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.LinkableConstruct.isConstruct"></a>

```java
import com.biobam.wdk.lib.LinkableConstruct;

LinkableConstruct.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.LinkableConstruct.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.LinkableConstruct.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.LinkableConstruct.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.LinkableConstruct.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.LinkableConstruct.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.LinkableConstruct.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.LinkableConstruct.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.LinkableConstruct.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the parent construct scope. |
| <code><a href="#wdk-lib.LinkableConstruct.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.LinkableConstruct.property.idAsReference">idAsReference</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.LinkableConstruct.property.linked">linked</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.LinkableConstruct.property.links">links</a></code> | <code>java.util.List<<a href="#wdk-lib.ILinkable">ILinkable</a>></code> | *No description.* |
| <code><a href="#wdk-lib.LinkableConstruct.property.multiLinked">multiLinked</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.LinkableConstruct.property.referenced">referenced</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.LinkableConstruct.property.pickValueMethod">pickValueMethod</a></code> | <code><a href="#wdk-lib.PickValueMethod">PickValueMethod</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.LinkableConstruct.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.LinkableConstruct.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.LinkableConstruct.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.LinkableConstruct.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.LinkableConstruct.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.LinkableConstruct.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.LinkableConstruct.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the parent construct scope.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.LinkableConstruct.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `idAsReference`<sup>Required</sup> <a name="idAsReference" id="wdk-lib.LinkableConstruct.property.idAsReference"></a>

```java
public java.lang.String getIdAsReference();
```

- *Type:* java.lang.String

---

##### `linked`<sup>Required</sup> <a name="linked" id="wdk-lib.LinkableConstruct.property.linked"></a>

```java
public java.lang.Boolean getLinked();
```

- *Type:* java.lang.Boolean

---

##### `links`<sup>Required</sup> <a name="links" id="wdk-lib.LinkableConstruct.property.links"></a>

```java
public java.util.List<ILinkable> getLinks();
```

- *Type:* java.util.List<<a href="#wdk-lib.ILinkable">ILinkable</a>>

---

##### `multiLinked`<sup>Required</sup> <a name="multiLinked" id="wdk-lib.LinkableConstruct.property.multiLinked"></a>

```java
public java.lang.Boolean getMultiLinked();
```

- *Type:* java.lang.Boolean

---

##### `referenced`<sup>Required</sup> <a name="referenced" id="wdk-lib.LinkableConstruct.property.referenced"></a>

```java
public java.lang.Boolean getReferenced();
```

- *Type:* java.lang.Boolean

---

##### `pickValueMethod`<sup>Optional</sup> <a name="pickValueMethod" id="wdk-lib.LinkableConstruct.property.pickValueMethod"></a>

```java
public PickValueMethod getPickValueMethod();
```

- *Type:* <a href="#wdk-lib.PickValueMethod">PickValueMethod</a>

---


### Output <a name="Output" id="wdk-lib.Output"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>

Represents an output parameter of a workflow, tool, or step.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
import com.biobam.wdk.lib.Output;
import com.biobam.wdk.lib.Constructs;
Construct root = Constructs.createRoot("root");
Output output = Output.file(root, "myOutput").withGlob("*.txt").loadContents().outputEval("$(self[0].contents)");

// * Also supports multiple glob patterns:
Output outputFiles = Output.fileArray(root, "outputFiles").withGlob(List.of("*.txt", "*.log")).loadContents();
```


#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Output.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.Output.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.Output.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.Output.linkTo">linkTo</a></code> | Links this output to another output. |
| <code><a href="#wdk-lib.Output.pickValue">pickValue</a></code> | Set the PickValueMethod for this linkable if there are multiple sources linked to it. |
| <code><a href="#wdk-lib.Output.as">as</a></code> | Sets a new identifier for this output. |
| <code><a href="#wdk-lib.Output.globFromInputString">globFromInputString</a></code> | Sets a glob pattern based on an input string identifier. |
| <code><a href="#wdk-lib.Output.inScope">inScope</a></code> | Get the linked output corresponding to the target scope. |
| <code><a href="#wdk-lib.Output.loadContents">loadContents</a></code> | Enables loading contents of the output files. |
| <code><a href="#wdk-lib.Output.makeOptional">makeOptional</a></code> | Sets the optionality of the output. |
| <code><a href="#wdk-lib.Output.outputEval">outputEval</a></code> | Specifies an expression to evaluate the output. |
| <code><a href="#wdk-lib.Output.toMap">toMap</a></code> | Converts the output's properties into a map format. |
| <code><a href="#wdk-lib.Output.withGlob">withGlob</a></code> | Specifies a glob pattern to locate output files. |

---

##### `toString` <a name="toString" id="wdk-lib.Output.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Output.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Output.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Output.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.Output.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Output.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.Output.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `linkTo` <a name="linkTo" id="wdk-lib.Output.linkTo"></a>

```java
public ILinkable linkTo(ILinkable linkable)
```

Links this output to another output.

###### `linkable`<sup>Required</sup> <a name="linkable" id="wdk-lib.Output.linkTo.parameter.linkable"></a>

- *Type:* <a href="#wdk-lib.ILinkable">ILinkable</a>

The output to link to.

---

##### `pickValue` <a name="pickValue" id="wdk-lib.Output.pickValue"></a>

```java
public ILinkable pickValue(PickValueMethod method)
```

Set the PickValueMethod for this linkable if there are multiple sources linked to it.

###### `method`<sup>Required</sup> <a name="method" id="wdk-lib.Output.pickValue.parameter.method"></a>

- *Type:* <a href="#wdk-lib.PickValueMethod">PickValueMethod</a>

---

##### `as` <a name="as" id="wdk-lib.Output.as"></a>

```java
public Output as(java.lang.String id)
```

Sets a new identifier for this output.

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.as.parameter.id"></a>

- *Type:* java.lang.String

The new identifier for this output.

---

##### `globFromInputString` <a name="globFromInputString" id="wdk-lib.Output.globFromInputString"></a>

```java
public Output globFromInputString(Input inputString)
```

Sets a glob pattern based on an input string identifier.

###### `inputString`<sup>Required</sup> <a name="inputString" id="wdk-lib.Output.globFromInputString.parameter.inputString"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

An Input instance whose ID forms the basis of the glob pattern.

---

##### `inScope` <a name="inScope" id="wdk-lib.Output.inScope"></a>

```java
public ILinkable inScope(StepConstruct targetScope)
```

Get the linked output corresponding to the target scope.

If the target scope is the same as the current scope, return the current instance.
Note: The scope must be in one of the upper hierarchies of the current scope.

###### `targetScope`<sup>Required</sup> <a name="targetScope" id="wdk-lib.Output.inScope.parameter.targetScope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The target scope to find the linked output.

---

##### `loadContents` <a name="loadContents" id="wdk-lib.Output.loadContents"></a>

```java
public Output loadContents()
```

Enables loading contents of the output files.

##### `makeOptional` <a name="makeOptional" id="wdk-lib.Output.makeOptional"></a>

```java
public Output makeOptional(java.lang.Boolean optional)
```

Sets the optionality of the output.

In cwl this output will have the type 'null' besides the specified type.

###### `optional`<sup>Required</sup> <a name="optional" id="wdk-lib.Output.makeOptional.parameter.optional"></a>

- *Type:* java.lang.Boolean

A flag indicating if the input should be optional.

---

##### `outputEval` <a name="outputEval" id="wdk-lib.Output.outputEval"></a>

```java
public Output outputEval(java.lang.String expression)
```

Specifies an expression to evaluate the output.

###### `expression`<sup>Required</sup> <a name="expression" id="wdk-lib.Output.outputEval.parameter.expression"></a>

- *Type:* java.lang.String

The expression for evaluation.

---

##### `toMap` <a name="toMap" id="wdk-lib.Output.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Converts the output's properties into a map format.

##### `withGlob` <a name="withGlob" id="wdk-lib.Output.withGlob"></a>

```java
public Output withGlob(java.lang.String OR java.util.List<java.lang.String> glob)
```

Specifies a glob pattern to locate output files.

###### `glob`<sup>Required</sup> <a name="glob" id="wdk-lib.Output.withGlob.parameter.glob"></a>

- *Type:* java.lang.String OR java.util.List<java.lang.String>

The glob pattern(s).

Can be a single string or an array of strings for multiple patterns.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Output.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.Output.array">array</a></code> | Creates an array output of a type specified by a parameter. |
| <code><a href="#wdk-lib.Output.bool">bool</a></code> | Creates a boolean type output. |
| <code><a href="#wdk-lib.Output.custom">custom</a></code> | Creates a custom type output. |
| <code><a href="#wdk-lib.Output.directory">directory</a></code> | Creates a directory type output. |
| <code><a href="#wdk-lib.Output.file">file</a></code> | Creates a file type output. |
| <code><a href="#wdk-lib.Output.fileArray">fileArray</a></code> | Creates a file array type output. |
| <code><a href="#wdk-lib.Output.float">float</a></code> | Creates a float type output. |
| <code><a href="#wdk-lib.Output.fromStepOutput">fromStepOutput</a></code> | Creates an output from a step output, using the same ID and type. |
| <code><a href="#wdk-lib.Output.integer">integer</a></code> | Creates an integer type output. |
| <code><a href="#wdk-lib.Output.string">string</a></code> | Creates a string type output. |
| <code><a href="#wdk-lib.Output.stringArray">stringArray</a></code> | Creates a string array type output. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.Output.isConstruct"></a>

```java
import com.biobam.wdk.lib.Output;

Output.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.Output.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `array` <a name="array" id="wdk-lib.Output.array"></a>

```java
import com.biobam.wdk.lib.Output;

Output.array(StepConstruct scope, java.lang.String id, TypeOut itemsType)
```

Creates an array output of a type specified by a parameter.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.array.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.array.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

###### `itemsType`<sup>Required</sup> <a name="itemsType" id="wdk-lib.Output.array.parameter.itemsType"></a>

- *Type:* <a href="#wdk-lib.TypeOut">TypeOut</a>

The type of the output.

Use one of the basic types from the Type class: BOOLEAN, INT, DOUBLE, FLOAT, STRING, FILE, DIRECTORY.

---

##### `bool` <a name="bool" id="wdk-lib.Output.bool"></a>

```java
import com.biobam.wdk.lib.Output;

Output.bool(StepConstruct scope, java.lang.String id)
```

Creates a boolean type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.bool.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.bool.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

##### `custom` <a name="custom" id="wdk-lib.Output.custom"></a>

```java
import com.biobam.wdk.lib.Output;

Output.custom(StepConstruct scope, java.lang.String id, TypeOut type)
```

Creates a custom type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.custom.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.custom.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

###### `type`<sup>Required</sup> <a name="type" id="wdk-lib.Output.custom.parameter.type"></a>

- *Type:* <a href="#wdk-lib.TypeOut">TypeOut</a>

The type of the output.

Use the TypeOut to create a custom type.

---

##### `directory` <a name="directory" id="wdk-lib.Output.directory"></a>

```java
import com.biobam.wdk.lib.Output;

Output.directory(StepConstruct scope, java.lang.String id)
```

Creates a directory type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.directory.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.directory.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

##### `file` <a name="file" id="wdk-lib.Output.file"></a>

```java
import com.biobam.wdk.lib.Output;

Output.file(StepConstruct scope, java.lang.String id)
```

Creates a file type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.file.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.file.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

##### `fileArray` <a name="fileArray" id="wdk-lib.Output.fileArray"></a>

```java
import com.biobam.wdk.lib.Output;

Output.fileArray(StepConstruct scope, java.lang.String id)
```

Creates a file array type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.fileArray.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.fileArray.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

##### `float` <a name="float" id="wdk-lib.Output.float"></a>

```java
import com.biobam.wdk.lib.Output;

Output.float(StepConstruct scope, java.lang.String id)
```

Creates a float type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.float.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.float.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

##### `fromStepOutput` <a name="fromStepOutput" id="wdk-lib.Output.fromStepOutput"></a>

```java
import com.biobam.wdk.lib.Output;

Output.fromStepOutput(StepConstruct scope, Output linkedOutput)
```

Creates an output from a step output, using the same ID and type.

It also links the existing output to the new one.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.fromStepOutput.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `linkedOutput`<sup>Required</sup> <a name="linkedOutput" id="wdk-lib.Output.fromStepOutput.parameter.linkedOutput"></a>

- *Type:* <a href="#wdk-lib.Output">Output</a>

The output to link and copy properties from.

---

##### `integer` <a name="integer" id="wdk-lib.Output.integer"></a>

```java
import com.biobam.wdk.lib.Output;

Output.integer(StepConstruct scope, java.lang.String id)
```

Creates an integer type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.integer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.integer.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

##### `string` <a name="string" id="wdk-lib.Output.string"></a>

```java
import com.biobam.wdk.lib.Output;

Output.string(StepConstruct scope, java.lang.String id)
```

Creates a string type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.string.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.string.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

##### `stringArray` <a name="stringArray" id="wdk-lib.Output.stringArray"></a>

```java
import com.biobam.wdk.lib.Output;

Output.stringArray(StepConstruct scope, java.lang.String id)
```

Creates a string array type output.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Output.stringArray.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The construct within which this output is defined.

---

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.stringArray.parameter.id"></a>

- *Type:* java.lang.String

The identifier for this output.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Output.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.Output.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.Output.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.Output.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.Output.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.Output.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.Output.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the parent construct scope. |
| <code><a href="#wdk-lib.Output.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.Output.property.idAsReference">idAsReference</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.Output.property.linked">linked</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.Output.property.links">links</a></code> | <code>java.util.List<<a href="#wdk-lib.ILinkable">ILinkable</a>></code> | *No description.* |
| <code><a href="#wdk-lib.Output.property.multiLinked">multiLinked</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.Output.property.referenced">referenced</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.Output.property.pickValueMethod">pickValueMethod</a></code> | <code><a href="#wdk-lib.PickValueMethod">PickValueMethod</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.Output.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Output.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Output.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Output.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Output.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.Output.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Output.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the parent construct scope.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Output.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `idAsReference`<sup>Required</sup> <a name="idAsReference" id="wdk-lib.Output.property.idAsReference"></a>

```java
public java.lang.String getIdAsReference();
```

- *Type:* java.lang.String

---

##### `linked`<sup>Required</sup> <a name="linked" id="wdk-lib.Output.property.linked"></a>

```java
public java.lang.Boolean getLinked();
```

- *Type:* java.lang.Boolean

---

##### `links`<sup>Required</sup> <a name="links" id="wdk-lib.Output.property.links"></a>

```java
public java.util.List<ILinkable> getLinks();
```

- *Type:* java.util.List<<a href="#wdk-lib.ILinkable">ILinkable</a>>

---

##### `multiLinked`<sup>Required</sup> <a name="multiLinked" id="wdk-lib.Output.property.multiLinked"></a>

```java
public java.lang.Boolean getMultiLinked();
```

- *Type:* java.lang.Boolean

---

##### `referenced`<sup>Required</sup> <a name="referenced" id="wdk-lib.Output.property.referenced"></a>

```java
public java.lang.Boolean getReferenced();
```

- *Type:* java.lang.Boolean

---

##### `pickValueMethod`<sup>Optional</sup> <a name="pickValueMethod" id="wdk-lib.Output.property.pickValueMethod"></a>

```java
public PickValueMethod getPickValueMethod();
```

- *Type:* <a href="#wdk-lib.PickValueMethod">PickValueMethod</a>

---


### RenameExpressionTool <a name="RenameExpressionTool" id="wdk-lib.RenameExpressionTool"></a>

#### Initializers <a name="Initializers" id="wdk-lib.RenameExpressionTool.Initializer"></a>

```java
import com.biobam.wdk.lib.RenameExpressionTool;

new RenameExpressionTool(Workflow scope, java.lang.String id);,new RenameExpressionTool(Workflow scope, java.lang.String id, IRenameExpressionToolProps props);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.RenameExpressionTool.Initializer.parameter.scope">scope</a></code> | <code><a href="#wdk-lib.Workflow">Workflow</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.RenameExpressionTool.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.RenameExpressionTool.Initializer.parameter.props">props</a></code> | <code><a href="#wdk-lib.IRenameExpressionToolProps">IRenameExpressionToolProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.RenameExpressionTool.Initializer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.RenameExpressionTool.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.RenameExpressionTool.Initializer.parameter.props"></a>

- *Type:* <a href="#wdk-lib.IRenameExpressionToolProps">IRenameExpressionToolProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.RenameExpressionTool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.RenameExpressionTool.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.RenameExpressionTool.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.RenameExpressionTool.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.RenameExpressionTool.serialize">serialize</a></code> | Serialize the step to a directory. |
| <code><a href="#wdk-lib.RenameExpressionTool.toMap">toMap</a></code> | Create a CWL representation of this expression script that generates a JSON file with the parameters of the tool. |
| <code><a href="#wdk-lib.RenameExpressionTool.withExpression">withExpression</a></code> | Specify a custom JavaScript expression for this ExpressionTool. |

---

##### `toString` <a name="toString" id="wdk-lib.RenameExpressionTool.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.RenameExpressionTool.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.RenameExpressionTool.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.RenameExpressionTool.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.RenameExpressionTool.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.RenameExpressionTool.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.RenameExpressionTool.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.RenameExpressionTool.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.RenameExpressionTool.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the step to a directory.

If the step has substeps, they will be serialized recursively.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.RenameExpressionTool.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `toMap` <a name="toMap" id="wdk-lib.RenameExpressionTool.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Create a CWL representation of this expression script that generates a JSON file with the parameters of the tool.

##### `withExpression` <a name="withExpression" id="wdk-lib.RenameExpressionTool.withExpression"></a>

```java
public ExpressionTool withExpression(java.lang.String expression)
```

Specify a custom JavaScript expression for this ExpressionTool.

###### `expression`<sup>Required</sup> <a name="expression" id="wdk-lib.RenameExpressionTool.withExpression.parameter.expression"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.RenameExpressionTool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.RenameExpressionTool.makeParametersAndResourcesExpression">makeParametersAndResourcesExpression</a></code> | Build a CWL expression that produces both the parameters JSON file and computed resource values ({computed_cores, computed_memory}). |
| <code><a href="#wdk-lib.RenameExpressionTool.makeParametersJsonExpression">makeParametersJsonExpression</a></code> | Create a CWL expression script that generates a JSON file with the parameters of the tool. |
| <code><a href="#wdk-lib.RenameExpressionTool.makeParametersJsonExpressionAllStrings">makeParametersJsonExpressionAllStrings</a></code> | Create a CWL expression script that generates a JSON file with the parameters of the tool. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.RenameExpressionTool.isConstruct"></a>

```java
import com.biobam.wdk.lib.RenameExpressionTool;

RenameExpressionTool.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.RenameExpressionTool.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `makeParametersAndResourcesExpression` <a name="makeParametersAndResourcesExpression" id="wdk-lib.RenameExpressionTool.makeParametersAndResourcesExpression"></a>

```java
import com.biobam.wdk.lib.RenameExpressionTool;

RenameExpressionTool.makeParametersAndResourcesExpression(java.lang.String resourceFunction, java.lang.Number defaultCores, java.lang.Number defaultMemory),RenameExpressionTool.makeParametersAndResourcesExpression(java.lang.String resourceFunction, java.lang.Number defaultCores, java.lang.Number defaultMemory, java.lang.Boolean allStrings)
```

Build a CWL expression that produces both the parameters JSON file and computed resource values ({computed_cores, computed_memory}).

###### `resourceFunction`<sup>Required</sup> <a name="resourceFunction" id="wdk-lib.RenameExpressionTool.makeParametersAndResourcesExpression.parameter.resourceFunction"></a>

- *Type:* java.lang.String

JS function body that receives a `params` object and must return `{cores: number, memory: number}`.

---

###### `defaultCores`<sup>Required</sup> <a name="defaultCores" id="wdk-lib.RenameExpressionTool.makeParametersAndResourcesExpression.parameter.defaultCores"></a>

- *Type:* java.lang.Number

Fallback cores if the function throws or is missing.

---

###### `defaultMemory`<sup>Required</sup> <a name="defaultMemory" id="wdk-lib.RenameExpressionTool.makeParametersAndResourcesExpression.parameter.defaultMemory"></a>

- *Type:* java.lang.Number

Fallback memory (MiB) if the function throws.

---

###### `allStrings`<sup>Optional</sup> <a name="allStrings" id="wdk-lib.RenameExpressionTool.makeParametersAndResourcesExpression.parameter.allStrings"></a>

- *Type:* java.lang.Boolean

Whether parameter values should be stringified (matches makeParametersJsonExpressionAllStrings behaviour).

---

##### `makeParametersJsonExpression` <a name="makeParametersJsonExpression" id="wdk-lib.RenameExpressionTool.makeParametersJsonExpression"></a>

```java
import com.biobam.wdk.lib.RenameExpressionTool;

RenameExpressionTool.makeParametersJsonExpression()
```

Create a CWL expression script that generates a JSON file with the parameters of the tool.

Example: call with makeParametersJsonExpression()

##### `makeParametersJsonExpressionAllStrings` <a name="makeParametersJsonExpressionAllStrings" id="wdk-lib.RenameExpressionTool.makeParametersJsonExpressionAllStrings"></a>

```java
import com.biobam.wdk.lib.RenameExpressionTool;

RenameExpressionTool.makeParametersJsonExpressionAllStrings()
```

Create a CWL expression script that generates a JSON file with the parameters of the tool.

All parameters are converted to strings.
Example: call with makeParametersJsonExpressionAllStrings()

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.RenameExpressionTool.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.RenameExpressionTool.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.RenameExpressionTool.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |
| <code><a href="#wdk-lib.RenameExpressionTool.property.expression">expression</a></code> | <code>java.lang.String</code> | Get the custom JavaScript expression for this ExpressionTool. |
| <code><a href="#wdk-lib.RenameExpressionTool.property.requirements">requirements</a></code> | <code>java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>></code> | *No description.* |
| <code><a href="#wdk-lib.RenameExpressionTool.property.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |
| <code><a href="#wdk-lib.RenameExpressionTool.property.f1">f1</a></code> | <code><a href="#wdk-lib.Input">Input</a></code> | *No description.* |
| <code><a href="#wdk-lib.RenameExpressionTool.property.newname">newname</a></code> | <code><a href="#wdk-lib.Input">Input</a></code> | *No description.* |
| <code><a href="#wdk-lib.RenameExpressionTool.property.out">out</a></code> | <code><a href="#wdk-lib.Output">Output</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.RenameExpressionTool.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.RenameExpressionTool.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.RenameExpressionTool.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.RenameExpressionTool.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.RenameExpressionTool.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.RenameExpressionTool.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.RenameExpressionTool.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.RenameExpressionTool.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.RenameExpressionTool.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.RenameExpressionTool.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.RenameExpressionTool.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.RenameExpressionTool.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.RenameExpressionTool.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.RenameExpressionTool.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.RenameExpressionTool.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.RenameExpressionTool.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.RenameExpressionTool.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.RenameExpressionTool.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.RenameExpressionTool.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.RenameExpressionTool.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---

##### `expression`<sup>Required</sup> <a name="expression" id="wdk-lib.RenameExpressionTool.property.expression"></a>

```java
public java.lang.String getExpression();
```

- *Type:* java.lang.String

Get the custom JavaScript expression for this ExpressionTool.

---

##### `requirements`<sup>Required</sup> <a name="requirements" id="wdk-lib.RenameExpressionTool.property.requirements"></a>

```java
public java.util.List<Requirement> getRequirements();
```

- *Type:* java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>>

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.RenameExpressionTool.property.props"></a>

```java
public IToolProps getProps();
```

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---

##### `f1`<sup>Required</sup> <a name="f1" id="wdk-lib.RenameExpressionTool.property.f1"></a>

```java
public Input getF1();
```

- *Type:* <a href="#wdk-lib.Input">Input</a>

---

##### `newname`<sup>Required</sup> <a name="newname" id="wdk-lib.RenameExpressionTool.property.newname"></a>

```java
public Input getNewname();
```

- *Type:* <a href="#wdk-lib.Input">Input</a>

---

##### `out`<sup>Required</sup> <a name="out" id="wdk-lib.RenameExpressionTool.property.out"></a>

```java
public Output getOut();
```

- *Type:* <a href="#wdk-lib.Output">Output</a>

---


### Requirement <a name="Requirement" id="wdk-lib.Requirement"></a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Requirement.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.Requirement.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.Requirement.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.Requirement.addEntry">addEntry</a></code> | Add a listing entry to the initial work directory requirement. |
| <code><a href="#wdk-lib.Requirement.addEnvVar">addEnvVar</a></code> | Add an environment variable to the EnvVar requirement. |
| <code><a href="#wdk-lib.Requirement.addListing">addListing</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.toMap">toMap</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="wdk-lib.Requirement.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Requirement.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Requirement.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Requirement.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.Requirement.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Requirement.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.Requirement.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `addEntry` <a name="addEntry" id="wdk-lib.Requirement.addEntry"></a>

```java
public Requirement addEntry(java.lang.String entry)
public Requirement addEntry(java.lang.String entry, java.lang.Boolean writable)
public Requirement addEntry(java.lang.String entry, java.lang.Boolean writable, java.lang.String entryName)
```

Add a listing entry to the initial work directory requirement.

###### `entry`<sup>Required</sup> <a name="entry" id="wdk-lib.Requirement.addEntry.parameter.entry"></a>

- *Type:* java.lang.String

a listing entry.

---

###### `writable`<sup>Optional</sup> <a name="writable" id="wdk-lib.Requirement.addEntry.parameter.writable"></a>

- *Type:* java.lang.Boolean

allow the entry to be writable.

---

###### `entryName`<sup>Optional</sup> <a name="entryName" id="wdk-lib.Requirement.addEntry.parameter.entryName"></a>

- *Type:* java.lang.String

the name of the entry.

---

##### `addEnvVar` <a name="addEnvVar" id="wdk-lib.Requirement.addEnvVar"></a>

```java
public Requirement addEnvVar(java.lang.String entryName, java.lang.String entry)
```

Add an environment variable to the EnvVar requirement.

###### `entryName`<sup>Required</sup> <a name="entryName" id="wdk-lib.Requirement.addEnvVar.parameter.entryName"></a>

- *Type:* java.lang.String

---

###### `entry`<sup>Required</sup> <a name="entry" id="wdk-lib.Requirement.addEnvVar.parameter.entry"></a>

- *Type:* java.lang.String

---

##### ~~`addListing`~~ <a name="addListing" id="wdk-lib.Requirement.addListing"></a>

```java
public Requirement addListing(java.lang.String entryName, java.lang.String entry)
```

###### `entryName`<sup>Required</sup> <a name="entryName" id="wdk-lib.Requirement.addListing.parameter.entryName"></a>

- *Type:* java.lang.String

---

###### `entry`<sup>Required</sup> <a name="entry" id="wdk-lib.Requirement.addListing.parameter.entry"></a>

- *Type:* java.lang.String

---

##### `toMap` <a name="toMap" id="wdk-lib.Requirement.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Requirement.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.Requirement.cuda">cuda</a></code> | Require NVIDIA CUDA GPU acceleration for this process. |
| <code><a href="#wdk-lib.Requirement.docker">docker</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.enrichCwlDocument">enrichCwlDocument</a></code> | Inject `$namespaces` into a serialized CWL document when cwltool extensions are present. |
| <code><a href="#wdk-lib.Requirement.envVar">envVar</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.initialWorkDir">initialWorkDir</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.inlineJavascript">inlineJavascript</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.multipleInputFeature">multipleInputFeature</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.networkAccess">networkAccess</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.resource">resource</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.scatterFeature">scatterFeature</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.stepInputExpression">stepInputExpression</a></code> | *No description.* |
| <code><a href="#wdk-lib.Requirement.subworkflowFeature">subworkflowFeature</a></code> | *No description.* |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.Requirement.isConstruct"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.Requirement.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `cuda` <a name="cuda" id="wdk-lib.Requirement.cuda"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.cuda(Construct scope, CudaRequirementProps props)
```

Require NVIDIA CUDA GPU acceleration for this process.

Emits a `cwltool:CUDARequirement` extension understood by Toil/cwltool.
Pair with a CUDA-capable `DockerRequirement` image on the same tool.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.cuda.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

###### `props`<sup>Required</sup> <a name="props" id="wdk-lib.Requirement.cuda.parameter.props"></a>

- *Type:* <a href="#wdk-lib.CudaRequirementProps">CudaRequirementProps</a>

---

##### `docker` <a name="docker" id="wdk-lib.Requirement.docker"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.docker(Construct scope, java.lang.String dockerImage)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.docker.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

###### `dockerImage`<sup>Required</sup> <a name="dockerImage" id="wdk-lib.Requirement.docker.parameter.dockerImage"></a>

- *Type:* java.lang.String

---

##### `enrichCwlDocument` <a name="enrichCwlDocument" id="wdk-lib.Requirement.enrichCwlDocument"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.enrichCwlDocument(java.util.Map<java.lang.String, java.lang.Object> doc)
```

Inject `$namespaces` into a serialized CWL document when cwltool extensions are present.

Recurses into embedded workflow step `run` documents.

###### `doc`<sup>Required</sup> <a name="doc" id="wdk-lib.Requirement.enrichCwlDocument.parameter.doc"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `envVar` <a name="envVar" id="wdk-lib.Requirement.envVar"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.envVar(Construct scope, java.util.Map<java.lang.String, java.lang.String> envDef)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.envVar.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

###### `envDef`<sup>Required</sup> <a name="envDef" id="wdk-lib.Requirement.envVar.parameter.envDef"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.String>

---

##### `initialWorkDir` <a name="initialWorkDir" id="wdk-lib.Requirement.initialWorkDir"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.initialWorkDir(Construct scope)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.initialWorkDir.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

##### `inlineJavascript` <a name="inlineJavascript" id="wdk-lib.Requirement.inlineJavascript"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.inlineJavascript(Construct scope)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.inlineJavascript.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

##### `multipleInputFeature` <a name="multipleInputFeature" id="wdk-lib.Requirement.multipleInputFeature"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.multipleInputFeature(Construct scope)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.multipleInputFeature.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

##### `networkAccess` <a name="networkAccess" id="wdk-lib.Requirement.networkAccess"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.networkAccess(Construct scope)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.networkAccess.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

##### `resource` <a name="resource" id="wdk-lib.Requirement.resource"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.resource(Construct scope, RequirementProps props)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.resource.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

###### `props`<sup>Required</sup> <a name="props" id="wdk-lib.Requirement.resource.parameter.props"></a>

- *Type:* <a href="#wdk-lib.RequirementProps">RequirementProps</a>

---

##### `scatterFeature` <a name="scatterFeature" id="wdk-lib.Requirement.scatterFeature"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.scatterFeature(Construct scope)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.scatterFeature.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

##### `stepInputExpression` <a name="stepInputExpression" id="wdk-lib.Requirement.stepInputExpression"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.stepInputExpression(Construct scope)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.stepInputExpression.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

##### `subworkflowFeature` <a name="subworkflowFeature" id="wdk-lib.Requirement.subworkflowFeature"></a>

```java
import com.biobam.wdk.lib.Requirement;

Requirement.subworkflowFeature(Construct scope)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Requirement.subworkflowFeature.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Requirement.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.Requirement.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.Requirement.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.Requirement.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.Requirement.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.Requirement.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.Requirement.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.Requirement.property.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |
| <code><a href="#wdk-lib.Requirement.property.requirementType">requirementType</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.Requirement.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Requirement.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Requirement.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Requirement.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Requirement.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.Requirement.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Requirement.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Requirement.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---

##### `requirementType`<sup>Required</sup> <a name="requirementType" id="wdk-lib.Requirement.property.requirementType"></a>

```java
public java.lang.String getRequirementType();
```

- *Type:* java.lang.String

---


### Scatter <a name="Scatter" id="wdk-lib.Scatter"></a>

A "scatter" operation specifies that the associated workflow step or subworkflow should execute separately over a list of input elements.

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Scatter.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.Scatter.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.Scatter.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |

---

##### `toString` <a name="toString" id="wdk-lib.Scatter.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Scatter.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Scatter.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Scatter.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.Scatter.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Scatter.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.Scatter.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Scatter.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.Scatter.dotProduct">dotProduct</a></code> | Each of the input arrays is aligned, and one element is taken from each array to construct each job. |
| <code><a href="#wdk-lib.Scatter.flatCrossProduct">flatCrossProduct</a></code> | This method performs a Cartesian product of the inputs, producing a job for every combination of the scattered inputs. |
| <code><a href="#wdk-lib.Scatter.nestedCrossProduct">nestedCrossProduct</a></code> | This method performs a Cartesian product of the inputs, producing a job for every combination of the scattered inputs. |
| <code><a href="#wdk-lib.Scatter.simple">simple</a></code> | Each element of the array linked to the input makes a separate job, independent from the others, and which may be executed concurrently. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.Scatter.isConstruct"></a>

```java
import com.biobam.wdk.lib.Scatter;

Scatter.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.Scatter.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `dotProduct` <a name="dotProduct" id="wdk-lib.Scatter.dotProduct"></a>

```java
import com.biobam.wdk.lib.Scatter;

Scatter.dotProduct(Workflow scope, IStep step, java.util.List<Input> inputs)
```

Each of the input arrays is aligned, and one element is taken from each array to construct each job.

It is an error if all input arrays do not have the same length.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Scatter.dotProduct.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

A `Workflow` instance representing the workflow to which the scatter belongs.

---

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.Scatter.dotProduct.parameter.step"></a>

- *Type:* <a href="#wdk-lib.IStep">IStep</a>

An `IStep` instance representing the specific step to scatter.

---

###### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.Scatter.dotProduct.parameter.inputs"></a>

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

An array of `Input` instances.

These represent multiple input variables belonging to the scattered step, each linked to an array. All arrays must be of equal length.

---

##### `flatCrossProduct` <a name="flatCrossProduct" id="wdk-lib.Scatter.flatCrossProduct"></a>

```java
import com.biobam.wdk.lib.Scatter;

Scatter.flatCrossProduct(Workflow scope, IStep step, java.util.List<Input> inputs)
```

This method performs a Cartesian product of the inputs, producing a job for every combination of the scattered inputs.

Unlike nested cross-product, the output arrays are flattened to a single level but maintain the order of the input arrays.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Scatter.flatCrossProduct.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

A `Workflow` instance representing the workflow to which the scatter belongs.

---

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.Scatter.flatCrossProduct.parameter.step"></a>

- *Type:* <a href="#wdk-lib.IStep">IStep</a>

An `IStep` instance representing the specific step to scatter.

---

###### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.Scatter.flatCrossProduct.parameter.inputs"></a>

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

An array of `Input` instances representing multiple input variables belonging to the scattered step, each linked to an array.

All combinations of these inputs are flattened and executed.

---

##### `nestedCrossProduct` <a name="nestedCrossProduct" id="wdk-lib.Scatter.nestedCrossProduct"></a>

```java
import com.biobam.wdk.lib.Scatter;

Scatter.nestedCrossProduct(Workflow scope, IStep step, java.util.List<Input> inputs)
```

This method performs a Cartesian product of the inputs, producing a job for every combination of the scattered inputs.

The output consists of nested arrays for each level of scattering, ordered according to how the input arrays are listed.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Scatter.nestedCrossProduct.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

A `Workflow` instance representing the workflow to which the scatter belongs.

---

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.Scatter.nestedCrossProduct.parameter.step"></a>

- *Type:* <a href="#wdk-lib.IStep">IStep</a>

An `IStep` instance representing the specific step to scatter.

---

###### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.Scatter.nestedCrossProduct.parameter.inputs"></a>

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

An array of `Input` instances representing multiple input variables belonging to the scattered step, each linked to an array.

All possible combinations of these inputs are executed.

---

##### `simple` <a name="simple" id="wdk-lib.Scatter.simple"></a>

```java
import com.biobam.wdk.lib.Scatter;

Scatter.simple(Workflow scope, IStep step, Input input)
```

Each element of the array linked to the input makes a separate job, independent from the others, and which may be executed concurrently.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Scatter.simple.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

A `Workflow` instance representing the workflow to which the scatter belongs.

This defines the context and boundaries within which the scatter operation will occur.

---

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.Scatter.simple.parameter.step"></a>

- *Type:* <a href="#wdk-lib.IStep">IStep</a>

An `IStep` instance representing the specific step to scatter.

This can be either a Tool or a Workflow that needs to be processed in parallel over the provided inputs.

---

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.Scatter.simple.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

An `Input` instance that belongs to the step.

This must be linked to an array whose elements are of the same type. It identifies the input variable to be scattered over.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Scatter.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.Scatter.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.Scatter.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.Scatter.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.Scatter.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.Scatter.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.Scatter.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.Scatter.property.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |
| <code><a href="#wdk-lib.Scatter.property.ids">ids</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.Scatter.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Scatter.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Scatter.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Scatter.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Scatter.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.Scatter.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Scatter.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Scatter.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---

##### `ids`<sup>Required</sup> <a name="ids" id="wdk-lib.Scatter.property.ids"></a>

```java
public java.util.List<java.lang.String> getIds();
```

- *Type:* java.util.List<java.lang.String>

---


### StepConstruct <a name="StepConstruct" id="wdk-lib.StepConstruct"></a>

- *Implements:* <a href="#wdk-lib.IStep">IStep</a>

#### Initializers <a name="Initializers" id="wdk-lib.StepConstruct.Initializer"></a>

```java
import com.biobam.wdk.lib.StepConstruct;

new StepConstruct(StepConstruct scope, java.lang.String id);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.StepConstruct.Initializer.parameter.scope">scope</a></code> | <code><a href="#wdk-lib.StepConstruct">StepConstruct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.StepConstruct.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.StepConstruct.Initializer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.StepConstruct.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.StepConstruct.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.StepConstruct.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.StepConstruct.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.StepConstruct.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.StepConstruct.serialize">serialize</a></code> | Serialize the step to a directory. |

---

##### `toString` <a name="toString" id="wdk-lib.StepConstruct.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.StepConstruct.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.StepConstruct.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.StepConstruct.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.StepConstruct.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.StepConstruct.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.StepConstruct.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.StepConstruct.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.StepConstruct.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the step to a directory.

If the step has substeps, they will be serialized recursively.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.StepConstruct.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.StepConstruct.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.StepConstruct.isConstruct"></a>

```java
import com.biobam.wdk.lib.StepConstruct;

StepConstruct.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.StepConstruct.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.StepConstruct.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.StepConstruct.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.StepConstruct.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.StepConstruct.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.StepConstruct.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.StepConstruct.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.StepConstruct.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.StepConstruct.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.StepConstruct.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.StepConstruct.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.StepConstruct.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.StepConstruct.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.StepConstruct.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.StepConstruct.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.StepConstruct.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.StepConstruct.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.StepConstruct.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.StepConstruct.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.StepConstruct.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.StepConstruct.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.StepConstruct.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.StepConstruct.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.StepConstruct.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.StepConstruct.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.StepConstruct.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.StepConstruct.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.StepConstruct.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.StepConstruct.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.StepConstruct.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.StepConstruct.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.StepConstruct.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.StepConstruct.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.StepConstruct.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.StepConstruct.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.StepConstruct.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.StepConstruct.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.StepConstruct.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.StepConstruct.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.StepConstruct.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.StepConstruct.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---


### StepInputsValue <a name="StepInputsValue" id="wdk-lib.StepInputsValue"></a>

A "stepInput" specifies that the associated workflow step should modify the input according to the stepInput.

This class manages multiple valueFrom expressions for different inputs on a single step.

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.StepInputsValue.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.StepInputsValue.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.StepInputsValue.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.StepInputsValue.addCustomExpression">addCustomExpression</a></code> | Add a custom valueFrom expression for a specific input. |
| <code><a href="#wdk-lib.StepInputsValue.firstElementOrNull">firstElementOrNull</a></code> | If the input is an empty array, set the value to null. |
| <code><a href="#wdk-lib.StepInputsValue.getExpressionForInput">getExpressionForInput</a></code> | Get the valueFrom expression for a specific input ID. |
| <code><a href="#wdk-lib.StepInputsValue.hasExpressionForInput">hasExpressionForInput</a></code> | Check if there's a valueFrom expression for a specific input ID. |
| <code><a href="#wdk-lib.StepInputsValue.inputIdsWithExpressions">inputIdsWithExpressions</a></code> | Get all input IDs that have valueFrom expressions. |
| <code><a href="#wdk-lib.StepInputsValue.valueToOneElementArray">valueToOneElementArray</a></code> | Set the value of the input to an array with one element being the value passed to the step. |

---

##### `toString` <a name="toString" id="wdk-lib.StepInputsValue.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.StepInputsValue.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.StepInputsValue.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.StepInputsValue.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.StepInputsValue.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.StepInputsValue.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.StepInputsValue.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `addCustomExpression` <a name="addCustomExpression" id="wdk-lib.StepInputsValue.addCustomExpression"></a>

```java
public StepInputsValue addCustomExpression(Input input, java.lang.String expression)
```

Add a custom valueFrom expression for a specific input.

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.StepInputsValue.addCustomExpression.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

The input to modify.

---

###### `expression`<sup>Required</sup> <a name="expression" id="wdk-lib.StepInputsValue.addCustomExpression.parameter.expression"></a>

- *Type:* java.lang.String

The JavaScript expression to use.

---

##### `firstElementOrNull` <a name="firstElementOrNull" id="wdk-lib.StepInputsValue.firstElementOrNull"></a>

```java
public StepInputsValue firstElementOrNull(Input input)
```

If the input is an empty array, set the value to null.

Otherwise, return the first element of the array.
Also returns null if the input is null, undefined, or not an array.

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.StepInputsValue.firstElementOrNull.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

The input to modify.

---

##### `getExpressionForInput` <a name="getExpressionForInput" id="wdk-lib.StepInputsValue.getExpressionForInput"></a>

```java
public java.lang.String getExpressionForInput(java.lang.String inputId)
```

Get the valueFrom expression for a specific input ID.

###### `inputId`<sup>Required</sup> <a name="inputId" id="wdk-lib.StepInputsValue.getExpressionForInput.parameter.inputId"></a>

- *Type:* java.lang.String

---

##### `hasExpressionForInput` <a name="hasExpressionForInput" id="wdk-lib.StepInputsValue.hasExpressionForInput"></a>

```java
public java.lang.Boolean hasExpressionForInput(java.lang.String inputId)
```

Check if there's a valueFrom expression for a specific input ID.

###### `inputId`<sup>Required</sup> <a name="inputId" id="wdk-lib.StepInputsValue.hasExpressionForInput.parameter.inputId"></a>

- *Type:* java.lang.String

---

##### `inputIdsWithExpressions` <a name="inputIdsWithExpressions" id="wdk-lib.StepInputsValue.inputIdsWithExpressions"></a>

```java
public java.util.List<java.lang.String> inputIdsWithExpressions()
```

Get all input IDs that have valueFrom expressions.

##### `valueToOneElementArray` <a name="valueToOneElementArray" id="wdk-lib.StepInputsValue.valueToOneElementArray"></a>

```java
public StepInputsValue valueToOneElementArray(Input input)
```

Set the value of the input to an array with one element being the value passed to the step.

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.StepInputsValue.valueToOneElementArray.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

The input to modify.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.StepInputsValue.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.StepInputsValue.for">for</a></code> | Create a new StepInputsValue instance for the given step. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.StepInputsValue.isConstruct"></a>

```java
import com.biobam.wdk.lib.StepInputsValue;

StepInputsValue.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.StepInputsValue.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `for` <a name="for" id="wdk-lib.StepInputsValue.for"></a>

```java
import com.biobam.wdk.lib.StepInputsValue;

StepInputsValue.for(Workflow workflow, IStep step)
```

Create a new StepInputsValue instance for the given step.

###### `workflow`<sup>Required</sup> <a name="workflow" id="wdk-lib.StepInputsValue.for.parameter.workflow"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

The workflow in which to apply the requirements and customize step inputs.

---

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.StepInputsValue.for.parameter.step"></a>

- *Type:* <a href="#wdk-lib.IStep">IStep</a>

The step to create valueFrom expressions for.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.StepInputsValue.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.StepInputsValue.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.StepInputsValue.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.StepInputsValue.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.StepInputsValue.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.StepInputsValue.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.StepInputsValue.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.StepInputsValue.property.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.StepInputsValue.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.StepInputsValue.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.StepInputsValue.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.StepInputsValue.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.StepInputsValue.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.StepInputsValue.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.StepInputsValue.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.StepInputsValue.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---


### Tool <a name="Tool" id="wdk-lib.Tool"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>

#### Initializers <a name="Initializers" id="wdk-lib.Tool.Initializer"></a>

```java
import com.biobam.wdk.lib.Tool;

new Tool(Workflow scope, java.lang.String id);,new Tool(Workflow scope, java.lang.String id, IToolProps props);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Tool.Initializer.parameter.scope">scope</a></code> | <code><a href="#wdk-lib.Workflow">Workflow</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.Tool.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.Tool.Initializer.parameter.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Tool.Initializer.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Tool.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.Tool.Initializer.parameter.props"></a>

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Tool.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.Tool.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.Tool.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.Tool.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.Tool.serialize">serialize</a></code> | Serialize the tool to a CWL file. |
| <code><a href="#wdk-lib.Tool.createToolOutputs">createToolOutputs</a></code> | Creates a ToolOutputs instance for this tool. |
| <code><a href="#wdk-lib.Tool.toMap">toMap</a></code> | Create a map repsentation of the tool following the CWL specification. |

---

##### `toString` <a name="toString" id="wdk-lib.Tool.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Tool.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Tool.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Tool.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.Tool.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Tool.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.Tool.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.Tool.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.Tool.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the tool to a CWL file.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.Tool.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `createToolOutputs` <a name="createToolOutputs" id="wdk-lib.Tool.createToolOutputs"></a>

```java
public ToolOutputs createToolOutputs()
```

Creates a ToolOutputs instance for this tool.

This can be used during tool execution to generate cwl.output.json files.

##### `toMap` <a name="toMap" id="wdk-lib.Tool.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Create a map repsentation of the tool following the CWL specification.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Tool.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.Tool.isConstruct"></a>

```java
import com.biobam.wdk.lib.Tool;

Tool.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.Tool.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Tool.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.Tool.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.Tool.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.Tool.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.Tool.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.Tool.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.Tool.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.Tool.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.Tool.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.Tool.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.Tool.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.Tool.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.Tool.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.Tool.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.Tool.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.Tool.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.Tool.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.Tool.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.Tool.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.Tool.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |
| <code><a href="#wdk-lib.Tool.property.requirements">requirements</a></code> | <code>java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>></code> | *No description.* |
| <code><a href="#wdk-lib.Tool.property.props">props</a></code> | <code><a href="#wdk-lib.IToolProps">IToolProps</a></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.Tool.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Tool.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Tool.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Tool.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Tool.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.Tool.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Tool.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Tool.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.Tool.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.Tool.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.Tool.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.Tool.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.Tool.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.Tool.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.Tool.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.Tool.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.Tool.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.Tool.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.Tool.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.Tool.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---

##### `requirements`<sup>Required</sup> <a name="requirements" id="wdk-lib.Tool.property.requirements"></a>

```java
public java.util.List<Requirement> getRequirements();
```

- *Type:* java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>>

---

##### `props`<sup>Required</sup> <a name="props" id="wdk-lib.Tool.property.props"></a>

```java
public IToolProps getProps();
```

- *Type:* <a href="#wdk-lib.IToolProps">IToolProps</a>

---


### ToolConfig <a name="ToolConfig" id="wdk-lib.ToolConfig"></a>

#### Initializers <a name="Initializers" id="wdk-lib.ToolConfig.Initializer"></a>

```java
import com.biobam.wdk.lib.ToolConfig;

new ToolConfig(java.lang.String id);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.ToolConfig.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.ToolConfig.Initializer.parameter.id"></a>

- *Type:* java.lang.String

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ToolConfig.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.ToolConfig.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.ToolConfig.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.ToolConfig.withArguments">withArguments</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolConfig.withBaseCommand">withBaseCommand</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolConfig.withLabel">withLabel</a></code> | *No description.* |

---

##### `toString` <a name="toString" id="wdk-lib.ToolConfig.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.ToolConfig.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.ToolConfig.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.ToolConfig.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.ToolConfig.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.ToolConfig.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.ToolConfig.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `withArguments` <a name="withArguments" id="wdk-lib.ToolConfig.withArguments"></a>

```java
public ToolConfig withArguments(java.util.List<java.lang.String> newArgs)
```

###### `newArgs`<sup>Required</sup> <a name="newArgs" id="wdk-lib.ToolConfig.withArguments.parameter.newArgs"></a>

- *Type:* java.util.List<java.lang.String>

---

##### `withBaseCommand` <a name="withBaseCommand" id="wdk-lib.ToolConfig.withBaseCommand"></a>

```java
public ToolConfig withBaseCommand(java.util.List<java.lang.String> baseCommand)
```

###### `baseCommand`<sup>Required</sup> <a name="baseCommand" id="wdk-lib.ToolConfig.withBaseCommand.parameter.baseCommand"></a>

- *Type:* java.util.List<java.lang.String>

---

##### `withLabel` <a name="withLabel" id="wdk-lib.ToolConfig.withLabel"></a>

```java
public ToolConfig withLabel(java.lang.String label)
```

###### `label`<sup>Required</sup> <a name="label" id="wdk-lib.ToolConfig.withLabel.parameter.label"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ToolConfig.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.ToolConfig.basic">basic</a></code> | *No description.* |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.ToolConfig.isConstruct"></a>

```java
import com.biobam.wdk.lib.ToolConfig;

ToolConfig.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.ToolConfig.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `basic` <a name="basic" id="wdk-lib.ToolConfig.basic"></a>

```java
import com.biobam.wdk.lib.ToolConfig;

ToolConfig.basic(StepConstruct scope)
```

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.ToolConfig.basic.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.ToolConfig.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.ToolConfig.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.ToolConfig.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.ToolConfig.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.ToolConfig.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.ToolConfig.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.ToolConfig.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.ToolConfig.property.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the construct in it's scope. |
| <code><a href="#wdk-lib.ToolConfig.property.arguments">arguments</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#wdk-lib.ToolConfig.property.baseCommand">baseCommand</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#wdk-lib.ToolConfig.property.cwlVersion">cwlVersion</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.ToolConfig.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.ToolConfig.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.ToolConfig.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.ToolConfig.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.ToolConfig.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.ToolConfig.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.ToolConfig.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.ToolConfig.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.ToolConfig.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Unique identifier for the construct in it's scope.

This is the id used in the generated CWL. It matches `node.id` unless the
construct was renamed.
set or update the id of this construct
The construct tree id (`node.id`, and so `path`) is immutable in the AWS
Constructs library, so the new id only changes the wdk id: the one used in
the generated CWL and when looking up children by id.

---

##### `arguments`<sup>Required</sup> <a name="arguments" id="wdk-lib.ToolConfig.property.arguments"></a>

```java
public java.util.List<java.lang.String> getArguments();
```

- *Type:* java.util.List<java.lang.String>

---

##### `baseCommand`<sup>Required</sup> <a name="baseCommand" id="wdk-lib.ToolConfig.property.baseCommand"></a>

```java
public java.util.List<java.lang.String> getBaseCommand();
```

- *Type:* java.util.List<java.lang.String>

---

##### `cwlVersion`<sup>Required</sup> <a name="cwlVersion" id="wdk-lib.ToolConfig.property.cwlVersion"></a>

```java
public java.lang.String getCwlVersion();
```

- *Type:* java.lang.String

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.ToolConfig.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---


### Workflow <a name="Workflow" id="wdk-lib.Workflow"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>, <a href="#wdk-lib.IWorkflow">IWorkflow</a>

#### Initializers <a name="Initializers" id="wdk-lib.Workflow.Initializer"></a>

```java
import com.biobam.wdk.lib.Workflow;

new Workflow(java.lang.Object scope, java.lang.String id);,new Workflow(java.lang.Object scope, java.lang.String id, IWorkflowProps props);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Workflow.Initializer.parameter.scope">scope</a></code> | <code>java.lang.Object</code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.Workflow.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.Workflow.Initializer.parameter.props">props</a></code> | <code><a href="#wdk-lib.IWorkflowProps">IWorkflowProps</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Workflow.Initializer.parameter.scope"></a>

- *Type:* java.lang.Object

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Workflow.Initializer.parameter.id"></a>

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.Workflow.Initializer.parameter.props"></a>

- *Type:* <a href="#wdk-lib.IWorkflowProps">IWorkflowProps</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Workflow.toString">toString</a></code> | Returns a string representation of this construct. |
| <code><a href="#wdk-lib.Workflow.addMetadata">addMetadata</a></code> | Add metadata to this construct. |
| <code><a href="#wdk-lib.Workflow.findNodesWithMetadata">findNodesWithMetadata</a></code> | Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair. |
| <code><a href="#wdk-lib.Workflow.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.Workflow.serialize">serialize</a></code> | Serialize the step to a directory. |
| <code><a href="#wdk-lib.Workflow.addStep">addStep</a></code> | *No description.* |
| <code><a href="#wdk-lib.Workflow.checkLinks">checkLinks</a></code> | Compares both ends of every connection, in the sub-workflows as well. |
| <code><a href="#wdk-lib.Workflow.toMap">toMap</a></code> | Convert the object to a map representation following the CWL specification. |

---

##### `toString` <a name="toString" id="wdk-lib.Workflow.toString"></a>

```java
public java.lang.String toString()
```

Returns a string representation of this construct.

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Workflow.addMetadata"></a>

```java
public void addMetadata(java.lang.String key, java.lang.Object value)
```

Add metadata to this construct.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Workflow.addMetadata.parameter.key"></a>

- *Type:* java.lang.String

The key of the metadata.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Workflow.addMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The value of the metadata.

---

##### `findNodesWithMetadata` <a name="findNodesWithMetadata" id="wdk-lib.Workflow.findNodesWithMetadata"></a>

```java
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key)
public java.util.List<Construct> findNodesWithMetadata(java.lang.String key, java.lang.Object value)
```

Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.

If value is not provided, returns all constructs that have the specified metadata key.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Workflow.findNodesWithMetadata.parameter.key"></a>

- *Type:* java.lang.String

The metadata key to match.

---

###### `value`<sup>Optional</sup> <a name="value" id="wdk-lib.Workflow.findNodesWithMetadata.parameter.value"></a>

- *Type:* java.lang.Object

The metadata value to match (optional).

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.Workflow.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.Workflow.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the step to a directory.

If the step has substeps, they will be serialized recursively.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.Workflow.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

##### `addStep` <a name="addStep" id="wdk-lib.Workflow.addStep"></a>

```java
public void addStep(IStep step)
```

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.Workflow.addStep.parameter.step"></a>

- *Type:* <a href="#wdk-lib.IStep">IStep</a>

---

##### `checkLinks` <a name="checkLinks" id="wdk-lib.Workflow.checkLinks"></a>

```java
public java.util.List<java.lang.String> checkLinks()
```

Compares both ends of every connection, in the sub-workflows as well.

It finds inputs without a value, a list where one file is expected (or the
other way round), values that may be missing, and files that should come
with another one. Nothing is checked unless this is called.

##### `toMap` <a name="toMap" id="wdk-lib.Workflow.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Convert the object to a map representation following the CWL specification.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Workflow.isConstruct">isConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#wdk-lib.Workflow.basicProps">basicProps</a></code> | *No description.* |
| <code><a href="#wdk-lib.Workflow.create">create</a></code> | Create a standalone workflow without an explicit App or parent scope. |

---

##### `isConstruct` <a name="isConstruct" id="wdk-lib.Workflow.isConstruct"></a>

```java
import com.biobam.wdk.lib.Workflow;

Workflow.isConstruct(java.lang.Object x)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="wdk-lib.Workflow.isConstruct.parameter.x"></a>

- *Type:* java.lang.Object

Any object.

---

##### `basicProps` <a name="basicProps" id="wdk-lib.Workflow.basicProps"></a>

```java
import com.biobam.wdk.lib.Workflow;

Workflow.basicProps()
```

##### `create` <a name="create" id="wdk-lib.Workflow.create"></a>

```java
import com.biobam.wdk.lib.Workflow;

Workflow.create(java.lang.String id)
```

Create a standalone workflow without an explicit App or parent scope.

Useful for quick scripts and single-workflow programs.

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Workflow.create.parameter.id"></a>

- *Type:* java.lang.String

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Workflow.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |
| <code><a href="#wdk-lib.Workflow.property.children">children</a></code> | <code>java.util.List<<a href="#wdk-lib.Construct">Construct</a>></code> | Get all direct children of this construct. |
| <code><a href="#wdk-lib.Workflow.property.metadata">metadata</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Get metadata for this construct. |
| <code><a href="#wdk-lib.Workflow.property.path">path</a></code> | <code>java.lang.String</code> | Get the path of this construct in the tree. |
| <code><a href="#wdk-lib.Workflow.property.root">root</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | Get the root of the construct tree. |
| <code><a href="#wdk-lib.Workflow.property.uniqueId">uniqueId</a></code> | <code>java.lang.String</code> | Get the unique address of this construct. |
| <code><a href="#wdk-lib.Workflow.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | The scope in which this construct is defined. |
| <code><a href="#wdk-lib.Workflow.property.id">id</a></code> | <code>java.lang.String</code> | Explicitly declare id getter/setter to satisfy interface requirements for JSII. |
| <code><a href="#wdk-lib.Workflow.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.Workflow.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.Workflow.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.Workflow.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.Workflow.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.Workflow.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.Workflow.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.Workflow.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.Workflow.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.Workflow.property.config">config</a></code> | <code><a href="#wdk-lib.ToolConfig">ToolConfig</a></code> | *No description.* |
| <code><a href="#wdk-lib.Workflow.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.Workflow.property.stepClass">stepClass</a></code> | <code><a href="#wdk-lib.StepClass">StepClass</a></code> | *No description.* |
| <code><a href="#wdk-lib.Workflow.property.props">props</a></code> | <code><a href="#wdk-lib.IWorkflowProps">IWorkflowProps</a></code> | *No description.* |
| <code><a href="#wdk-lib.Workflow.property.requirements">requirements</a></code> | <code>java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>></code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.Workflow.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Workflow.property.children"></a>

```java
public java.util.List<Construct> getChildren();
```

- *Type:* java.util.List<<a href="#wdk-lib.Construct">Construct</a>>

Get all direct children of this construct.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Workflow.property.metadata"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getMetadata();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Get metadata for this construct.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Workflow.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Get the path of this construct in the tree.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Workflow.property.root"></a>

```java
public Construct getRoot();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

Get the root of the construct tree.

---

##### `uniqueId`<sup>Required</sup> <a name="uniqueId" id="wdk-lib.Workflow.property.uniqueId"></a>

```java
public java.lang.String getUniqueId();
```

- *Type:* java.lang.String

Get the unique address of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Workflow.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

The scope in which this construct is defined.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Workflow.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Explicitly declare id getter/setter to satisfy interface requirements for JSII.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.Workflow.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.Workflow.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.Workflow.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.Workflow.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.Workflow.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.Workflow.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.Workflow.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.Workflow.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.Workflow.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `config`<sup>Required</sup> <a name="config" id="wdk-lib.Workflow.property.config"></a>

```java
public ToolConfig getConfig();
```

- *Type:* <a href="#wdk-lib.ToolConfig">ToolConfig</a>

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.Workflow.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `stepClass`<sup>Required</sup> <a name="stepClass" id="wdk-lib.Workflow.property.stepClass"></a>

```java
public StepClass getStepClass();
```

- *Type:* <a href="#wdk-lib.StepClass">StepClass</a>

---

##### `props`<sup>Required</sup> <a name="props" id="wdk-lib.Workflow.property.props"></a>

```java
public IWorkflowProps getProps();
```

- *Type:* <a href="#wdk-lib.IWorkflowProps">IWorkflowProps</a>

---

##### `requirements`<sup>Required</sup> <a name="requirements" id="wdk-lib.Workflow.property.requirements"></a>

```java
public java.util.List<Requirement> getRequirements();
```

- *Type:* java.util.List<<a href="#wdk-lib.Requirement">Requirement</a>>

---


## Structs <a name="Structs" id="Structs"></a>

### AppProps <a name="AppProps" id="wdk-lib.AppProps"></a>

Configuration for the App.

#### Initializer <a name="Initializer" id="wdk-lib.AppProps.Initializer"></a>

```java
import com.biobam.wdk.lib.AppProps;

AppProps.builder()
//  .defaultRegistry(java.lang.String)
//  .defaultResources(RequirementProps)
//  .diagrams(java.lang.Boolean)
//  .outdir(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.AppProps.property.defaultRegistry">defaultRegistry</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.AppProps.property.defaultResources">defaultResources</a></code> | <code><a href="#wdk-lib.RequirementProps">RequirementProps</a></code> | *No description.* |
| <code><a href="#wdk-lib.AppProps.property.diagrams">diagrams</a></code> | <code>java.lang.Boolean</code> | Also write `index.html`, a page to explore all the workflows of the app, and for each workflow a picture (`<id>.svg`) and a Mermaid diagram (`<id>.graph.md`). |
| <code><a href="#wdk-lib.AppProps.property.outdir">outdir</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `defaultRegistry`<sup>Optional</sup> <a name="defaultRegistry" id="wdk-lib.AppProps.property.defaultRegistry"></a>

```java
public java.lang.String getDefaultRegistry();
```

- *Type:* java.lang.String

---

##### `defaultResources`<sup>Optional</sup> <a name="defaultResources" id="wdk-lib.AppProps.property.defaultResources"></a>

```java
public RequirementProps getDefaultResources();
```

- *Type:* <a href="#wdk-lib.RequirementProps">RequirementProps</a>

---

##### `diagrams`<sup>Optional</sup> <a name="diagrams" id="wdk-lib.AppProps.property.diagrams"></a>

```java
public java.lang.Boolean getDiagrams();
```

- *Type:* java.lang.Boolean
- *Default:* false

Also write `index.html`, a page to explore all the workflows of the app, and for each workflow a picture (`<id>.svg`) and a Mermaid diagram (`<id>.graph.md`).

---

##### `outdir`<sup>Optional</sup> <a name="outdir" id="wdk-lib.AppProps.property.outdir"></a>

```java
public java.lang.String getOutdir();
```

- *Type:* java.lang.String

---

### CudaRequirementProps <a name="CudaRequirementProps" id="wdk-lib.CudaRequirementProps"></a>

#### Initializer <a name="Initializer" id="wdk-lib.CudaRequirementProps.Initializer"></a>

```java
import com.biobam.wdk.lib.CudaRequirementProps;

CudaRequirementProps.builder()
    .cudaVersionMin(java.lang.String)
//  .cudaComputeCapability(java.lang.String)
//  .cudaComputeCapability(java.util.List<java.lang.String>)
//  .cudaDeviceCountMax(java.lang.String)
//  .cudaDeviceCountMax(java.lang.Number)
//  .cudaDeviceCountMin(java.lang.String)
//  .cudaDeviceCountMin(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.CudaRequirementProps.property.cudaVersionMin">cudaVersionMin</a></code> | <code>java.lang.String</code> | Minimum CUDA version required, in X.Y format (e.g. "12.2"). |
| <code><a href="#wdk-lib.CudaRequirementProps.property.cudaComputeCapability">cudaComputeCapability</a></code> | <code>java.lang.String OR java.util.List<java.lang.String></code> | Minimum CUDA compute capability (e.g. "7.5"), or a list of accepted values. |
| <code><a href="#wdk-lib.CudaRequirementProps.property.cudaDeviceCountMax">cudaDeviceCountMax</a></code> | <code>java.lang.String OR java.lang.Number</code> | Maximum number of GPU devices to request. |
| <code><a href="#wdk-lib.CudaRequirementProps.property.cudaDeviceCountMin">cudaDeviceCountMin</a></code> | <code>java.lang.String OR java.lang.Number</code> | Minimum number of GPU devices to request. |

---

##### `cudaVersionMin`<sup>Required</sup> <a name="cudaVersionMin" id="wdk-lib.CudaRequirementProps.property.cudaVersionMin"></a>

```java
public java.lang.String getCudaVersionMin();
```

- *Type:* java.lang.String

Minimum CUDA version required, in X.Y format (e.g. "12.2").

---

##### `cudaComputeCapability`<sup>Optional</sup> <a name="cudaComputeCapability" id="wdk-lib.CudaRequirementProps.property.cudaComputeCapability"></a>

```java
public java.lang.Object getCudaComputeCapability();
```

- *Type:* java.lang.String OR java.util.List<java.lang.String>

Minimum CUDA compute capability (e.g. "7.5"), or a list of accepted values.

Defaults to {@link DEFAULT_CUDA_COMPUTE_CAPABILITY} when omitted so emitted
CWL passes cwltool/Toil validation.

---

##### `cudaDeviceCountMax`<sup>Optional</sup> <a name="cudaDeviceCountMax" id="wdk-lib.CudaRequirementProps.property.cudaDeviceCountMax"></a>

```java
public java.lang.Object getCudaDeviceCountMax();
```

- *Type:* java.lang.String OR java.lang.Number

Maximum number of GPU devices to request.

---

##### `cudaDeviceCountMin`<sup>Optional</sup> <a name="cudaDeviceCountMin" id="wdk-lib.CudaRequirementProps.property.cudaDeviceCountMin"></a>

```java
public java.lang.Object getCudaDeviceCountMin();
```

- *Type:* java.lang.String OR java.lang.Number

Minimum number of GPU devices to request.

Defaults to {@link DEFAULT_CUDA_DEVICE_COUNT_MIN} when omitted.

---

### CwlStepProps <a name="CwlStepProps" id="wdk-lib.CwlStepProps"></a>

#### Initializer <a name="Initializer" id="wdk-lib.CwlStepProps.Initializer"></a>

```java
import com.biobam.wdk.lib.CwlStepProps;

CwlStepProps.builder()
//  .step(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.CwlStepProps.property.step">step</a></code> | <code>java.lang.String</code> | Take only this step of the imported workflow. Steps inside sub-workflows are written with a slash, for example `prepare/index`. |

---

##### `step`<sup>Optional</sup> <a name="step" id="wdk-lib.CwlStepProps.property.step"></a>

```java
public java.lang.String getStep();
```

- *Type:* java.lang.String

Take only this step of the imported workflow. Steps inside sub-workflows are written with a slash, for example `prepare/index`.

What the workflow says about the step (its links, `scatter`, `when` and
`valueFrom`) stays behind. The requirements that the step gets from the
workflow come along.

---

### GraphEdge <a name="GraphEdge" id="wdk-lib.GraphEdge"></a>

A data link between two nodes of a workflow graph.

#### Initializer <a name="Initializer" id="wdk-lib.GraphEdge.Initializer"></a>

```java
import com.biobam.wdk.lib.GraphEdge;

GraphEdge.builder()
    .source(java.lang.String)
    .target(java.lang.String)
//  .label(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.GraphEdge.property.source">source</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.GraphEdge.property.target">target</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.GraphEdge.property.label">label</a></code> | <code>java.lang.String</code> | Names of the step outputs carried along this edge. |

---

##### `source`<sup>Required</sup> <a name="source" id="wdk-lib.GraphEdge.property.source"></a>

```java
public java.lang.String getSource();
```

- *Type:* java.lang.String

---

##### `target`<sup>Required</sup> <a name="target" id="wdk-lib.GraphEdge.property.target"></a>

```java
public java.lang.String getTarget();
```

- *Type:* java.lang.String

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.GraphEdge.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

Names of the step outputs carried along this edge.

---

### GraphNode <a name="GraphNode" id="wdk-lib.GraphNode"></a>

A node of a workflow graph.

#### Initializer <a name="Initializer" id="wdk-lib.GraphNode.Initializer"></a>

```java
import com.biobam.wdk.lib.GraphNode;

GraphNode.builder()
    .id(java.lang.String)
    .kind(GraphNodeKind)
    .label(java.lang.String)
    .path(java.lang.String)
//  .conditional(java.lang.Boolean)
//  .dataType(java.lang.String)
//  .parent(java.lang.String)
//  .scattered(java.lang.Boolean)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.GraphNode.property.id">id</a></code> | <code>java.lang.String</code> | Identifier of the node in the graph, stable across synth runs. |
| <code><a href="#wdk-lib.GraphNode.property.kind">kind</a></code> | <code><a href="#wdk-lib.GraphNodeKind">GraphNodeKind</a></code> | *No description.* |
| <code><a href="#wdk-lib.GraphNode.property.label">label</a></code> | <code>java.lang.String</code> | Text shown for the node: the step label, or the step or parameter id. |
| <code><a href="#wdk-lib.GraphNode.property.path">path</a></code> | <code>java.lang.String</code> | Construct path of the step or parameter this node stands for. |
| <code><a href="#wdk-lib.GraphNode.property.conditional">conditional</a></code> | <code>java.lang.Boolean</code> | Whether the step only runs when a condition holds. |
| <code><a href="#wdk-lib.GraphNode.property.dataType">dataType</a></code> | <code>java.lang.String</code> | Data type of an input or output, e.g. `File[]`. |
| <code><a href="#wdk-lib.GraphNode.property.parent">parent</a></code> | <code>java.lang.String</code> | Id of the sub-workflow node that contains this node; |
| <code><a href="#wdk-lib.GraphNode.property.scattered">scattered</a></code> | <code>java.lang.Boolean</code> | Whether the step is scattered. |

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.GraphNode.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Identifier of the node in the graph, stable across synth runs.

---

##### `kind`<sup>Required</sup> <a name="kind" id="wdk-lib.GraphNode.property.kind"></a>

```java
public GraphNodeKind getKind();
```

- *Type:* <a href="#wdk-lib.GraphNodeKind">GraphNodeKind</a>

---

##### `label`<sup>Required</sup> <a name="label" id="wdk-lib.GraphNode.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

Text shown for the node: the step label, or the step or parameter id.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.GraphNode.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

Construct path of the step or parameter this node stands for.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.GraphNode.property.conditional"></a>

```java
public java.lang.Boolean getConditional();
```

- *Type:* java.lang.Boolean

Whether the step only runs when a condition holds.

---

##### `dataType`<sup>Optional</sup> <a name="dataType" id="wdk-lib.GraphNode.property.dataType"></a>

```java
public java.lang.String getDataType();
```

- *Type:* java.lang.String

Data type of an input or output, e.g. `File[]`.

---

##### `parent`<sup>Optional</sup> <a name="parent" id="wdk-lib.GraphNode.property.parent"></a>

```java
public java.lang.String getParent();
```

- *Type:* java.lang.String

Id of the sub-workflow node that contains this node;

absent at the top level.

---

##### `scattered`<sup>Optional</sup> <a name="scattered" id="wdk-lib.GraphNode.property.scattered"></a>

```java
public java.lang.Boolean getScattered();
```

- *Type:* java.lang.Boolean

Whether the step is scattered.

---

### InputBinding <a name="InputBinding" id="wdk-lib.InputBinding"></a>

#### Initializer <a name="Initializer" id="wdk-lib.InputBinding.Initializer"></a>

```java
import com.biobam.wdk.lib.InputBinding;

InputBinding.builder()
//  .itemSeparator(java.lang.String)
//  .position(java.lang.String)
//  .position(java.lang.Number)
//  .prefix(java.lang.String)
//  .separate(java.lang.Boolean)
//  .shellQuote(java.lang.Boolean)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.InputBinding.property.itemSeparator">itemSeparator</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.InputBinding.property.position">position</a></code> | <code>java.lang.String OR java.lang.Number</code> | *No description.* |
| <code><a href="#wdk-lib.InputBinding.property.prefix">prefix</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.InputBinding.property.separate">separate</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.InputBinding.property.shellQuote">shellQuote</a></code> | <code>java.lang.Boolean</code> | *No description.* |

---

##### `itemSeparator`<sup>Optional</sup> <a name="itemSeparator" id="wdk-lib.InputBinding.property.itemSeparator"></a>

```java
public java.lang.String getItemSeparator();
```

- *Type:* java.lang.String

---

##### `position`<sup>Optional</sup> <a name="position" id="wdk-lib.InputBinding.property.position"></a>

```java
public java.lang.Object getPosition();
```

- *Type:* java.lang.String OR java.lang.Number

---

##### `prefix`<sup>Optional</sup> <a name="prefix" id="wdk-lib.InputBinding.property.prefix"></a>

```java
public java.lang.String getPrefix();
```

- *Type:* java.lang.String

---

##### `separate`<sup>Optional</sup> <a name="separate" id="wdk-lib.InputBinding.property.separate"></a>

```java
public java.lang.Boolean getSeparate();
```

- *Type:* java.lang.Boolean

---

##### `shellQuote`<sup>Optional</sup> <a name="shellQuote" id="wdk-lib.InputBinding.property.shellQuote"></a>

```java
public java.lang.Boolean getShellQuote();
```

- *Type:* java.lang.Boolean

---

### InputProps <a name="InputProps" id="wdk-lib.InputProps"></a>

#### Initializer <a name="Initializer" id="wdk-lib.InputProps.Initializer"></a>

```java
import com.biobam.wdk.lib.InputProps;

InputProps.builder()
//  .doc(java.lang.String)
//  .inputBinding(InputBinding)
//  .label(java.lang.String)
//  .name(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.InputProps.property.doc">doc</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.InputProps.property.inputBinding">inputBinding</a></code> | <code><a href="#wdk-lib.InputBinding">InputBinding</a></code> | *No description.* |
| <code><a href="#wdk-lib.InputProps.property.label">label</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.InputProps.property.name">name</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `doc`<sup>Optional</sup> <a name="doc" id="wdk-lib.InputProps.property.doc"></a>

```java
public java.lang.String getDoc();
```

- *Type:* java.lang.String

---

##### `inputBinding`<sup>Optional</sup> <a name="inputBinding" id="wdk-lib.InputProps.property.inputBinding"></a>

```java
public InputBinding getInputBinding();
```

- *Type:* <a href="#wdk-lib.InputBinding">InputBinding</a>

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.InputProps.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

---

##### `name`<sup>Optional</sup> <a name="name" id="wdk-lib.InputProps.property.name"></a>

```java
public java.lang.String getName();
```

- *Type:* java.lang.String

---

### MetadataEntry <a name="MetadataEntry" id="wdk-lib.MetadataEntry"></a>

An entry in the construct metadata table.

#### Initializer <a name="Initializer" id="wdk-lib.MetadataEntry.Initializer"></a>

```java
import com.biobam.wdk.lib.MetadataEntry;

MetadataEntry.builder()
    .data(java.lang.Object)
    .type(java.lang.String)
//  .trace(java.util.List<java.lang.String>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.MetadataEntry.property.data">data</a></code> | <code>java.lang.Object</code> | The data. |
| <code><a href="#wdk-lib.MetadataEntry.property.type">type</a></code> | <code>java.lang.String</code> | The metadata entry type. |
| <code><a href="#wdk-lib.MetadataEntry.property.trace">trace</a></code> | <code>java.util.List<java.lang.String></code> | Stack trace at the point of adding the metadata. |

---

##### `data`<sup>Required</sup> <a name="data" id="wdk-lib.MetadataEntry.property.data"></a>

```java
public java.lang.Object getData();
```

- *Type:* java.lang.Object

The data.

---

##### `type`<sup>Required</sup> <a name="type" id="wdk-lib.MetadataEntry.property.type"></a>

```java
public java.lang.String getType();
```

- *Type:* java.lang.String

The metadata entry type.

---

##### `trace`<sup>Optional</sup> <a name="trace" id="wdk-lib.MetadataEntry.property.trace"></a>

```java
public java.util.List<java.lang.String> getTrace();
```

- *Type:* java.util.List<java.lang.String>
- *Default:* no trace information

Stack trace at the point of adding the metadata.

Only available if `addMetadata()` is called with `stackTrace: true`.

---

### MetadataOptions <a name="MetadataOptions" id="wdk-lib.MetadataOptions"></a>

Options for `construct.addMetadata()`.

#### Initializer <a name="Initializer" id="wdk-lib.MetadataOptions.Initializer"></a>

```java
import com.biobam.wdk.lib.MetadataOptions;

MetadataOptions.builder()
//  .stackTrace(java.lang.Boolean)
//  .traceFromFunction(java.lang.Object)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.MetadataOptions.property.stackTrace">stackTrace</a></code> | <code>java.lang.Boolean</code> | Include stack trace with metadata entry. |
| <code><a href="#wdk-lib.MetadataOptions.property.traceFromFunction">traceFromFunction</a></code> | <code>java.lang.Object</code> | A JavaScript function to begin tracing from. |

---

##### `stackTrace`<sup>Optional</sup> <a name="stackTrace" id="wdk-lib.MetadataOptions.property.stackTrace"></a>

```java
public java.lang.Boolean getStackTrace();
```

- *Type:* java.lang.Boolean
- *Default:* false

Include stack trace with metadata entry.

---

##### `traceFromFunction`<sup>Optional</sup> <a name="traceFromFunction" id="wdk-lib.MetadataOptions.property.traceFromFunction"></a>

```java
public java.lang.Object getTraceFromFunction();
```

- *Type:* java.lang.Object
- *Default:* addMetadata()

A JavaScript function to begin tracing from.

This option is ignored unless `stackTrace` is `true`.

---

### RequirementProps <a name="RequirementProps" id="wdk-lib.RequirementProps"></a>

#### Initializer <a name="Initializer" id="wdk-lib.RequirementProps.Initializer"></a>

```java
import com.biobam.wdk.lib.RequirementProps;

RequirementProps.builder()
//  .coresMax(java.lang.String)
//  .coresMax(java.lang.Number)
//  .coresMin(java.lang.String)
//  .coresMin(java.lang.Number)
//  .outdirMax(java.lang.String)
//  .outdirMax(java.lang.Number)
//  .outdirMin(java.lang.String)
//  .outdirMin(java.lang.Number)
//  .ramMax(java.lang.String)
//  .ramMax(java.lang.Number)
//  .ramMin(java.lang.String)
//  .ramMin(java.lang.Number)
//  .tmpdirMax(java.lang.String)
//  .tmpdirMax(java.lang.Number)
//  .tmpdirMin(java.lang.String)
//  .tmpdirMin(java.lang.Number)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.RequirementProps.property.coresMax">coresMax</a></code> | <code>java.lang.String OR java.lang.Number</code> | Maximum reserved number of CPU cores. |
| <code><a href="#wdk-lib.RequirementProps.property.coresMin">coresMin</a></code> | <code>java.lang.String OR java.lang.Number</code> | Minimum reserved number of CPU cores. |
| <code><a href="#wdk-lib.RequirementProps.property.outdirMax">outdirMax</a></code> | <code>java.lang.String OR java.lang.Number</code> | Maximum reserved filesystem based storage for the designated output directory, in mebibytes (2**20). |
| <code><a href="#wdk-lib.RequirementProps.property.outdirMin">outdirMin</a></code> | <code>java.lang.String OR java.lang.Number</code> | Minimum reserved filesystem based storage for the designated output directory, in mebibytes (2**20). |
| <code><a href="#wdk-lib.RequirementProps.property.ramMax">ramMax</a></code> | <code>java.lang.String OR java.lang.Number</code> | Maximum reserved RAM in mebibytes (2**20). |
| <code><a href="#wdk-lib.RequirementProps.property.ramMin">ramMin</a></code> | <code>java.lang.String OR java.lang.Number</code> | Minimum reserved RAM in mebibytes (2**20). |
| <code><a href="#wdk-lib.RequirementProps.property.tmpdirMax">tmpdirMax</a></code> | <code>java.lang.String OR java.lang.Number</code> | Maximum reserved filesystem based storage for the designated temporary directory, in mebibytes (2**20). |
| <code><a href="#wdk-lib.RequirementProps.property.tmpdirMin">tmpdirMin</a></code> | <code>java.lang.String OR java.lang.Number</code> | Minimum reserved filesystem based storage for the designated temporary directory, in mebibytes (2**20). |

---

##### `coresMax`<sup>Optional</sup> <a name="coresMax" id="wdk-lib.RequirementProps.property.coresMax"></a>

```java
public java.lang.Object getCoresMax();
```

- *Type:* java.lang.String OR java.lang.Number

Maximum reserved number of CPU cores.

---

##### `coresMin`<sup>Optional</sup> <a name="coresMin" id="wdk-lib.RequirementProps.property.coresMin"></a>

```java
public java.lang.Object getCoresMin();
```

- *Type:* java.lang.String OR java.lang.Number

Minimum reserved number of CPU cores.

Accepts a CWL expression string (e.g. `$(inputs.computed_cores)`) for
dynamic resource allocation.

---

##### `outdirMax`<sup>Optional</sup> <a name="outdirMax" id="wdk-lib.RequirementProps.property.outdirMax"></a>

```java
public java.lang.Object getOutdirMax();
```

- *Type:* java.lang.String OR java.lang.Number

Maximum reserved filesystem based storage for the designated output directory, in mebibytes (2**20).

---

##### `outdirMin`<sup>Optional</sup> <a name="outdirMin" id="wdk-lib.RequirementProps.property.outdirMin"></a>

```java
public java.lang.Object getOutdirMin();
```

- *Type:* java.lang.String OR java.lang.Number

Minimum reserved filesystem based storage for the designated output directory, in mebibytes (2**20).

---

##### `ramMax`<sup>Optional</sup> <a name="ramMax" id="wdk-lib.RequirementProps.property.ramMax"></a>

```java
public java.lang.Object getRamMax();
```

- *Type:* java.lang.String OR java.lang.Number

Maximum reserved RAM in mebibytes (2**20).

---

##### `ramMin`<sup>Optional</sup> <a name="ramMin" id="wdk-lib.RequirementProps.property.ramMin"></a>

```java
public java.lang.Object getRamMin();
```

- *Type:* java.lang.String OR java.lang.Number

Minimum reserved RAM in mebibytes (2**20).

Accepts a CWL expression string (e.g. `$(inputs.computed_memory)`) for
dynamic resource allocation.

---

##### `tmpdirMax`<sup>Optional</sup> <a name="tmpdirMax" id="wdk-lib.RequirementProps.property.tmpdirMax"></a>

```java
public java.lang.Object getTmpdirMax();
```

- *Type:* java.lang.String OR java.lang.Number

Maximum reserved filesystem based storage for the designated temporary directory, in mebibytes (2**20).

---

##### `tmpdirMin`<sup>Optional</sup> <a name="tmpdirMin" id="wdk-lib.RequirementProps.property.tmpdirMin"></a>

```java
public java.lang.Object getTmpdirMin();
```

- *Type:* java.lang.String OR java.lang.Number

Minimum reserved filesystem based storage for the designated temporary directory, in mebibytes (2**20).

---

### ServiceProps <a name="ServiceProps" id="wdk-lib.ServiceProps"></a>

Interface defining the properties of a Service, including attributes such as label, ID, and resources.

#### Initializer <a name="Initializer" id="wdk-lib.ServiceProps.Initializer"></a>

```java
import com.biobam.wdk.lib.ServiceProps;

ServiceProps.builder()
    .containerRepository(java.lang.String)
    .label(java.lang.String)
    .serviceId(java.lang.String)
    .serviceVersion(java.lang.String)
//  .assignedCores(java.lang.Number)
//  .assignedMemoryMb(java.lang.Number)
//  .assignedTempDirMb(java.lang.Number)
//  .envVars(java.util.Map<java.lang.String, java.lang.String>)
//  .mountPoint(java.lang.String)
//  .parameterValuesAsStrings(java.lang.Boolean)
//  .resourceFunction(java.lang.String)
//  .serviceDatabasePath(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.ServiceProps.property.containerRepository">containerRepository</a></code> | <code>java.lang.String</code> | Repository where the container image is stored (e.g. 'your-registry.example.com'). This is only the base registry host, not the full image path. |
| <code><a href="#wdk-lib.ServiceProps.property.label">label</a></code> | <code>java.lang.String</code> | A descriptive label for the service. |
| <code><a href="#wdk-lib.ServiceProps.property.serviceId">serviceId</a></code> | <code>java.lang.String</code> | Unique identifier for the service. |
| <code><a href="#wdk-lib.ServiceProps.property.serviceVersion">serviceVersion</a></code> | <code>java.lang.String</code> | Version number of the service. |
| <code><a href="#wdk-lib.ServiceProps.property.assignedCores">assignedCores</a></code> | <code>java.lang.Number</code> | Optional: Number of CPU cores assigned to the service. |
| <code><a href="#wdk-lib.ServiceProps.property.assignedMemoryMb">assignedMemoryMb</a></code> | <code>java.lang.Number</code> | Optional: Amount of memory in MB assigned to the service. |
| <code><a href="#wdk-lib.ServiceProps.property.assignedTempDirMb">assignedTempDirMb</a></code> | <code>java.lang.Number</code> | Optional: Size of the temporary directory in MB. |
| <code><a href="#wdk-lib.ServiceProps.property.envVars">envVars</a></code> | <code>java.util.Map<java.lang.String, java.lang.String></code> | Optional: Environment variable overrides for the service step. |
| <code><a href="#wdk-lib.ServiceProps.property.mountPoint">mountPoint</a></code> | <code>java.lang.String</code> | Optional: Mount point for the database. |
| <code><a href="#wdk-lib.ServiceProps.property.parameterValuesAsStrings">parameterValuesAsStrings</a></code> | <code>java.lang.Boolean</code> | Optional: Whether to create all parameter values as strings. |
| <code><a href="#wdk-lib.ServiceProps.property.resourceFunction">resourceFunction</a></code> | <code>java.lang.String</code> | Optional: JavaScript function body that computes resource requirements at runtime based on the service parameter values. |
| <code><a href="#wdk-lib.ServiceProps.property.serviceDatabasePath">serviceDatabasePath</a></code> | <code>java.lang.String</code> | Optional: Path to the service's database. |

---

##### `containerRepository`<sup>Required</sup> <a name="containerRepository" id="wdk-lib.ServiceProps.property.containerRepository"></a>

```java
public java.lang.String getContainerRepository();
```

- *Type:* java.lang.String

Repository where the container image is stored (e.g. 'your-registry.example.com'). This is only the base registry host, not the full image path.

---

##### `label`<sup>Required</sup> <a name="label" id="wdk-lib.ServiceProps.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

A descriptive label for the service.

---

##### `serviceId`<sup>Required</sup> <a name="serviceId" id="wdk-lib.ServiceProps.property.serviceId"></a>

```java
public java.lang.String getServiceId();
```

- *Type:* java.lang.String

Unique identifier for the service.

---

##### `serviceVersion`<sup>Required</sup> <a name="serviceVersion" id="wdk-lib.ServiceProps.property.serviceVersion"></a>

```java
public java.lang.String getServiceVersion();
```

- *Type:* java.lang.String

Version number of the service.

---

##### `assignedCores`<sup>Optional</sup> <a name="assignedCores" id="wdk-lib.ServiceProps.property.assignedCores"></a>

```java
public java.lang.Number getAssignedCores();
```

- *Type:* java.lang.Number

Optional: Number of CPU cores assigned to the service.

Defaults to 1 if not specified.

---

##### `assignedMemoryMb`<sup>Optional</sup> <a name="assignedMemoryMb" id="wdk-lib.ServiceProps.property.assignedMemoryMb"></a>

```java
public java.lang.Number getAssignedMemoryMb();
```

- *Type:* java.lang.Number

Optional: Amount of memory in MB assigned to the service.

Defaults to 2048 MB if not specified.

---

##### `assignedTempDirMb`<sup>Optional</sup> <a name="assignedTempDirMb" id="wdk-lib.ServiceProps.property.assignedTempDirMb"></a>

```java
public java.lang.Number getAssignedTempDirMb();
```

- *Type:* java.lang.Number

Optional: Size of the temporary directory in MB.

Defaults to 2048 MB if not specified.

---

##### `envVars`<sup>Optional</sup> <a name="envVars" id="wdk-lib.ServiceProps.property.envVars"></a>

```java
public java.util.Map<java.lang.String, java.lang.String> getEnvVars();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String>

Optional: Environment variable overrides for the service step.

CloudService provides sensible defaults for the standard env vars
(AWS_BATCH_JOB_ID, BUCKET_NAME, DEV_* paths, BATCH_MEMORY, BATCH_CPU, etc.).
Any key provided here will override the corresponding default value.
Additional keys not in the default set will be added as extra env vars.

---

##### `mountPoint`<sup>Optional</sup> <a name="mountPoint" id="wdk-lib.ServiceProps.property.mountPoint"></a>

```java
public java.lang.String getMountPoint();
```

- *Type:* java.lang.String

Optional: Mount point for the database.

---

##### `parameterValuesAsStrings`<sup>Optional</sup> <a name="parameterValuesAsStrings" id="wdk-lib.ServiceProps.property.parameterValuesAsStrings"></a>

```java
public java.lang.Boolean getParameterValuesAsStrings();
```

- *Type:* java.lang.Boolean

Optional: Whether to create all parameter values as strings.

Look at how they are used currently.

---

##### `resourceFunction`<sup>Optional</sup> <a name="resourceFunction" id="wdk-lib.ServiceProps.property.resourceFunction"></a>

```java
public java.lang.String getResourceFunction();
```

- *Type:* java.lang.String

Optional: JavaScript function body that computes resource requirements at runtime based on the service parameter values.

The function receives a
`params` object whose keys are the parameter names and should return
`{cores: number, memory: number}`.

When set, the CWL ResourceRequirement on the service step uses expressions
that reference the computed values instead of static numbers. The
parameters ExpressionTool is extended to evaluate this function and output
`computed_cores` and `computed_memory` alongside the `parameters_file`.

Example:

```
var cores = 4; var memory = 8192;
if (params.database && params.database.indexOf('nr') !== -1) {
  cores = 8; memory = 16384;
}
return {cores: cores, memory: memory};
```

---

##### `serviceDatabasePath`<sup>Optional</sup> <a name="serviceDatabasePath" id="wdk-lib.ServiceProps.property.serviceDatabasePath"></a>

```java
public java.lang.String getServiceDatabasePath();
```

- *Type:* java.lang.String

Optional: Path to the service's database.

---

### SynthManifest <a name="SynthManifest" id="wdk-lib.SynthManifest"></a>

#### Initializer <a name="Initializer" id="wdk-lib.SynthManifest.Initializer"></a>

```java
import com.biobam.wdk.lib.SynthManifest;

SynthManifest.builder()
    .outdir(java.lang.String)
    .version(java.lang.String)
    .workflows(java.util.List<WorkflowManifestEntry>)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.SynthManifest.property.outdir">outdir</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.SynthManifest.property.version">version</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.SynthManifest.property.workflows">workflows</a></code> | <code>java.util.List<<a href="#wdk-lib.WorkflowManifestEntry">WorkflowManifestEntry</a>></code> | *No description.* |

---

##### `outdir`<sup>Required</sup> <a name="outdir" id="wdk-lib.SynthManifest.property.outdir"></a>

```java
public java.lang.String getOutdir();
```

- *Type:* java.lang.String

---

##### `version`<sup>Required</sup> <a name="version" id="wdk-lib.SynthManifest.property.version"></a>

```java
public java.lang.String getVersion();
```

- *Type:* java.lang.String

---

##### `workflows`<sup>Required</sup> <a name="workflows" id="wdk-lib.SynthManifest.property.workflows"></a>

```java
public java.util.List<WorkflowManifestEntry> getWorkflows();
```

- *Type:* java.util.List<<a href="#wdk-lib.WorkflowManifestEntry">WorkflowManifestEntry</a>>

---

### WorkflowGraphOptions <a name="WorkflowGraphOptions" id="wdk-lib.WorkflowGraphOptions"></a>

#### Initializer <a name="Initializer" id="wdk-lib.WorkflowGraphOptions.Initializer"></a>

```java
import com.biobam.wdk.lib.WorkflowGraphOptions;

WorkflowGraphOptions.builder()
//  .collapseParameters(java.lang.Boolean)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.WorkflowGraphOptions.property.collapseParameters">collapseParameters</a></code> | <code>java.lang.Boolean</code> | Show the scalar inputs of each workflow (anything but File and Directory) as a single node, which keeps workflows with many settings readable. |

---

##### `collapseParameters`<sup>Optional</sup> <a name="collapseParameters" id="wdk-lib.WorkflowGraphOptions.property.collapseParameters"></a>

```java
public java.lang.Boolean getCollapseParameters();
```

- *Type:* java.lang.Boolean
- *Default:* false

Show the scalar inputs of each workflow (anything but File and Directory) as a single node, which keeps workflows with many settings readable.

---

### WorkflowManifestEntry <a name="WorkflowManifestEntry" id="wdk-lib.WorkflowManifestEntry"></a>

#### Initializer <a name="Initializer" id="wdk-lib.WorkflowManifestEntry.Initializer"></a>

```java
import com.biobam.wdk.lib.WorkflowManifestEntry;

WorkflowManifestEntry.builder()
    .files(java.util.List<java.lang.String>)
    .id(java.lang.String)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.WorkflowManifestEntry.property.files">files</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#wdk-lib.WorkflowManifestEntry.property.id">id</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `files`<sup>Required</sup> <a name="files" id="wdk-lib.WorkflowManifestEntry.property.files"></a>

```java
public java.util.List<java.lang.String> getFiles();
```

- *Type:* java.util.List<java.lang.String>

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.WorkflowManifestEntry.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

---

### WorkflowSvgOptions <a name="WorkflowSvgOptions" id="wdk-lib.WorkflowSvgOptions"></a>

#### Initializer <a name="Initializer" id="wdk-lib.WorkflowSvgOptions.Initializer"></a>

```java
import com.biobam.wdk.lib.WorkflowSvgOptions;

WorkflowSvgOptions.builder()
//  .dark(java.lang.Boolean)
//  .expandAll(java.lang.Boolean)
//  .metro(java.lang.Boolean)
//  .vertical(java.lang.Boolean)
    .build();
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.WorkflowSvgOptions.property.dark">dark</a></code> | <code>java.lang.Boolean</code> | Use the dark colors. |
| <code><a href="#wdk-lib.WorkflowSvgOptions.property.expandAll">expandAll</a></code> | <code>java.lang.Boolean</code> | Draw the content of every sub-workflow and service. |
| <code><a href="#wdk-lib.WorkflowSvgOptions.property.metro">metro</a></code> | <code>java.lang.Boolean</code> | Draw a metro map: steps are stations, and each route through the workflow is a coloured line. |
| <code><a href="#wdk-lib.WorkflowSvgOptions.property.vertical">vertical</a></code> | <code>java.lang.Boolean</code> | Draw the steps from top to bottom instead of left to right. |

---

##### `dark`<sup>Optional</sup> <a name="dark" id="wdk-lib.WorkflowSvgOptions.property.dark"></a>

```java
public java.lang.Boolean getDark();
```

- *Type:* java.lang.Boolean
- *Default:* false

Use the dark colors.

---

##### `expandAll`<sup>Optional</sup> <a name="expandAll" id="wdk-lib.WorkflowSvgOptions.property.expandAll"></a>

```java
public java.lang.Boolean getExpandAll();
```

- *Type:* java.lang.Boolean
- *Default:* false

Draw the content of every sub-workflow and service.

---

##### `metro`<sup>Optional</sup> <a name="metro" id="wdk-lib.WorkflowSvgOptions.property.metro"></a>

```java
public java.lang.Boolean getMetro();
```

- *Type:* java.lang.Boolean
- *Default:* false

Draw a metro map: steps are stations, and each route through the workflow is a coloured line.

---

##### `vertical`<sup>Optional</sup> <a name="vertical" id="wdk-lib.WorkflowSvgOptions.property.vertical"></a>

```java
public java.lang.Boolean getVertical();
```

- *Type:* java.lang.Boolean
- *Default:* false

Draw the steps from top to bottom instead of left to right.

---

## Classes <a name="Classes" id="Classes"></a>

### Constructs <a name="Constructs" id="wdk-lib.Constructs"></a>

A utility class for Constructs.


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Constructs.createRoot">createRoot</a></code> | Create a construct that does not need to extend another construct. |
| <code><a href="#wdk-lib.Constructs.rootWorkflow">rootWorkflow</a></code> | Utility to create a root Workflow and use in tests. |
| <code><a href="#wdk-lib.Constructs.rootWorkflowWithName">rootWorkflowWithName</a></code> | Utility to create a root Workflow with name to use in tests. |

---

##### `createRoot` <a name="createRoot" id="wdk-lib.Constructs.createRoot"></a>

```java
import com.biobam.wdk.lib.Constructs;

Constructs.createRoot(java.lang.String id)
```

Create a construct that does not need to extend another construct.

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Constructs.createRoot.parameter.id"></a>

- *Type:* java.lang.String

Identifier for the construct.

---

##### `rootWorkflow` <a name="rootWorkflow" id="wdk-lib.Constructs.rootWorkflow"></a>

```java
import com.biobam.wdk.lib.Constructs;

Constructs.rootWorkflow()
```

Utility to create a root Workflow and use in tests.

##### `rootWorkflowWithName` <a name="rootWorkflowWithName" id="wdk-lib.Constructs.rootWorkflowWithName"></a>

```java
import com.biobam.wdk.lib.Constructs;

Constructs.rootWorkflowWithName(java.lang.String name)
```

Utility to create a root Workflow with name to use in tests.

###### `name`<sup>Required</sup> <a name="name" id="wdk-lib.Constructs.rootWorkflowWithName.parameter.name"></a>

- *Type:* java.lang.String

---



### FileUtils <a name="FileUtils" id="wdk-lib.FileUtils"></a>


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.FileUtils.readFileContent">readFileContent</a></code> | Utility function to read the content of a file. |
| <code><a href="#wdk-lib.FileUtils.writeFileContent">writeFileContent</a></code> | Utility to write (or overwrite) the YAML content into the file. |

---

##### `readFileContent` <a name="readFileContent" id="wdk-lib.FileUtils.readFileContent"></a>

```java
import com.biobam.wdk.lib.FileUtils;

FileUtils.readFileContent(java.lang.String filePath)
```

Utility function to read the content of a file.

###### `filePath`<sup>Required</sup> <a name="filePath" id="wdk-lib.FileUtils.readFileContent.parameter.filePath"></a>

- *Type:* java.lang.String

---

##### `writeFileContent` <a name="writeFileContent" id="wdk-lib.FileUtils.writeFileContent"></a>

```java
import com.biobam.wdk.lib.FileUtils;

FileUtils.writeFileContent(java.lang.String outputFile, java.lang.String yamlOutput)
```

Utility to write (or overwrite) the YAML content into the file.

###### `outputFile`<sup>Required</sup> <a name="outputFile" id="wdk-lib.FileUtils.writeFileContent.parameter.outputFile"></a>

- *Type:* java.lang.String

---

###### `yamlOutput`<sup>Required</sup> <a name="yamlOutput" id="wdk-lib.FileUtils.writeFileContent.parameter.yamlOutput"></a>

- *Type:* java.lang.String

---



### InputReference <a name="InputReference" id="wdk-lib.InputReference"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>

#### Initializers <a name="Initializers" id="wdk-lib.InputReference.Initializer"></a>

```java
import com.biobam.wdk.lib.InputReference;

new InputReference();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.InputReference.convertToS3Reference">convertToS3Reference</a></code> | Convert the local path reference to an S3 reference. |
| <code><a href="#wdk-lib.InputReference.isDirectory">isDirectory</a></code> | Checks if the InputReference is a directory. |
| <code><a href="#wdk-lib.InputReference.toMap">toMap</a></code> | Convert the object to a map representation following the CWL specification. |

---

##### `convertToS3Reference` <a name="convertToS3Reference" id="wdk-lib.InputReference.convertToS3Reference"></a>

```java
public void convertToS3Reference(java.lang.String s3UriLocation)
```

Convert the local path reference to an S3 reference.

###### `s3UriLocation`<sup>Required</sup> <a name="s3UriLocation" id="wdk-lib.InputReference.convertToS3Reference.parameter.s3UriLocation"></a>

- *Type:* java.lang.String

The S3 URI location to convert to.

---

##### `isDirectory` <a name="isDirectory" id="wdk-lib.InputReference.isDirectory"></a>

```java
public java.lang.Boolean isDirectory()
```

Checks if the InputReference is a directory.

##### `toMap` <a name="toMap" id="wdk-lib.InputReference.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Convert the object to a map representation following the CWL specification.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.InputReference.directory">directory</a></code> | Create a local directory reference. |
| <code><a href="#wdk-lib.InputReference.directoryArray">directoryArray</a></code> | Create a reference to a list of local directories. |
| <code><a href="#wdk-lib.InputReference.file">file</a></code> | Create a local file reference. |
| <code><a href="#wdk-lib.InputReference.fileArray">fileArray</a></code> | Create a reference to a list of local files. |
| <code><a href="#wdk-lib.InputReference.s3Directory">s3Directory</a></code> | Create a s3 directory reference. |
| <code><a href="#wdk-lib.InputReference.s3DirectoryArray">s3DirectoryArray</a></code> | Create a reference to a list of s3 directories. |
| <code><a href="#wdk-lib.InputReference.s3File">s3File</a></code> | Create a s3 file reference. |
| <code><a href="#wdk-lib.InputReference.s3FileArray">s3FileArray</a></code> | Create a reference to a list of s3 files. |

---

##### `directory` <a name="directory" id="wdk-lib.InputReference.directory"></a>

```java
import com.biobam.wdk.lib.InputReference;

InputReference.directory(java.lang.String relativePath)
```

Create a local directory reference.

###### `relativePath`<sup>Required</sup> <a name="relativePath" id="wdk-lib.InputReference.directory.parameter.relativePath"></a>

- *Type:* java.lang.String

path to a local directory like `/Users/username/project/`.

---

##### `directoryArray` <a name="directoryArray" id="wdk-lib.InputReference.directoryArray"></a>

```java
import com.biobam.wdk.lib.InputReference;

InputReference.directoryArray(java.lang.Object relativePaths)
```

Create a reference to a list of local directories.

###### `relativePaths`<sup>Required</sup> <a name="relativePaths" id="wdk-lib.InputReference.directoryArray.parameter.relativePaths"></a>

- *Type:* java.lang.Object

path to local directories like `["/home/proj1/", "/home/proj2/"]`.

---

##### `file` <a name="file" id="wdk-lib.InputReference.file"></a>

```java
import com.biobam.wdk.lib.InputReference;

InputReference.file(java.lang.String relativePath)
```

Create a local file reference.

###### `relativePath`<sup>Required</sup> <a name="relativePath" id="wdk-lib.InputReference.file.parameter.relativePath"></a>

- *Type:* java.lang.String

path to a local file like `/Users/username/file.txt`.

---

##### `fileArray` <a name="fileArray" id="wdk-lib.InputReference.fileArray"></a>

```java
import com.biobam.wdk.lib.InputReference;

InputReference.fileArray(java.lang.Object relativePaths)
```

Create a reference to a list of local files.

###### `relativePaths`<sup>Required</sup> <a name="relativePaths" id="wdk-lib.InputReference.fileArray.parameter.relativePaths"></a>

- *Type:* java.lang.Object

path to local files like `["/home/file1.txt", "/home/file2.txt"]`.

---

##### `s3Directory` <a name="s3Directory" id="wdk-lib.InputReference.s3Directory"></a>

```java
import com.biobam.wdk.lib.InputReference;

InputReference.s3Directory(java.lang.String s3FileReference)
```

Create a s3 directory reference.

###### `s3FileReference`<sup>Required</sup> <a name="s3FileReference" id="wdk-lib.InputReference.s3Directory.parameter.s3FileReference"></a>

- *Type:* java.lang.String

Reference to an S3 directory formatted like `s3://bucket-name/path/to/directory/`.

---

##### `s3DirectoryArray` <a name="s3DirectoryArray" id="wdk-lib.InputReference.s3DirectoryArray"></a>

```java
import com.biobam.wdk.lib.InputReference;

InputReference.s3DirectoryArray(java.lang.Object s3FileReferences)
```

Create a reference to a list of s3 directories.

###### `s3FileReferences`<sup>Required</sup> <a name="s3FileReferences" id="wdk-lib.InputReference.s3DirectoryArray.parameter.s3FileReferences"></a>

- *Type:* java.lang.Object

Reference to S3 directories formatted like `["s3://bucket-name/path/to/dir1", "s3://bucket-name/dir2"]`.

---

##### `s3File` <a name="s3File" id="wdk-lib.InputReference.s3File"></a>

```java
import com.biobam.wdk.lib.InputReference;

InputReference.s3File(java.lang.String s3FileReference)
```

Create a s3 file reference.

###### `s3FileReference`<sup>Required</sup> <a name="s3FileReference" id="wdk-lib.InputReference.s3File.parameter.s3FileReference"></a>

- *Type:* java.lang.String

Reference to an S3 file formatted like `s3://bucket-name/path/to/file`.

---

##### `s3FileArray` <a name="s3FileArray" id="wdk-lib.InputReference.s3FileArray"></a>

```java
import com.biobam.wdk.lib.InputReference;

InputReference.s3FileArray(java.lang.Object s3FileReferences)
```

Create a reference to a list of s3 files.

###### `s3FileReferences`<sup>Required</sup> <a name="s3FileReferences" id="wdk-lib.InputReference.s3FileArray.parameter.s3FileReferences"></a>

- *Type:* java.lang.Object

Reference to S3 files formatted like `["s3://bucket-name/path/to/file1", "s3://bucket-name/path/to/file2"]`.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.InputReference.property.location">location</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.InputReference.property.path">path</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `location`<sup>Optional</sup> <a name="location" id="wdk-lib.InputReference.property.location"></a>

```java
public java.lang.String getLocation();
```

- *Type:* java.lang.String

---

##### `path`<sup>Optional</sup> <a name="path" id="wdk-lib.InputReference.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

---


### Node <a name="Node" id="wdk-lib.Node"></a>

Represents the construct node in the scope tree.

#### Initializers <a name="Initializers" id="wdk-lib.Node.Initializer"></a>

```java
import com.biobam.wdk.lib.Node;

new Node(Construct host, IConstruct scope, java.lang.String id);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Node.Initializer.parameter.host">host</a></code> | <code>software.constructs.Construct</code> | *No description.* |
| <code><a href="#wdk-lib.Node.Initializer.parameter.scope">scope</a></code> | <code>software.constructs.IConstruct</code> | *No description.* |
| <code><a href="#wdk-lib.Node.Initializer.parameter.id">id</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `host`<sup>Required</sup> <a name="host" id="wdk-lib.Node.Initializer.parameter.host"></a>

- *Type:* software.constructs.Construct

---

##### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.Node.Initializer.parameter.scope"></a>

- *Type:* software.constructs.IConstruct

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Node.Initializer.parameter.id"></a>

- *Type:* java.lang.String

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Node.addDependency">addDependency</a></code> | Add an ordering dependency on another construct. |
| <code><a href="#wdk-lib.Node.addMetadata">addMetadata</a></code> | Adds a metadata entry to this construct. |
| <code><a href="#wdk-lib.Node.addValidation">addValidation</a></code> | Adds a validation to this construct. |
| <code><a href="#wdk-lib.Node.findAll">findAll</a></code> | Return this construct and all of its children in the given order. |
| <code><a href="#wdk-lib.Node.findChild">findChild</a></code> | Return a direct child by id. |
| <code><a href="#wdk-lib.Node.getAllContext">getAllContext</a></code> | Retrieves the all context of a node from tree context. |
| <code><a href="#wdk-lib.Node.getContext">getContext</a></code> | Retrieves a value from tree context if present. Otherwise, would throw an error. |
| <code><a href="#wdk-lib.Node.lock">lock</a></code> | Locks this construct from allowing more children to be added. |
| <code><a href="#wdk-lib.Node.setContext">setContext</a></code> | This can be used to set contextual values. |
| <code><a href="#wdk-lib.Node.tryFindChild">tryFindChild</a></code> | Return a direct child by id, or undefined. |
| <code><a href="#wdk-lib.Node.tryGetContext">tryGetContext</a></code> | Retrieves a value from tree context. |
| <code><a href="#wdk-lib.Node.tryRemoveChild">tryRemoveChild</a></code> | Remove the child with the given name, if present. |
| <code><a href="#wdk-lib.Node.validate">validate</a></code> | Validates this construct. |

---

##### `addDependency` <a name="addDependency" id="wdk-lib.Node.addDependency"></a>

```java
public void addDependency(IDependable... deps)
```

Add an ordering dependency on another construct.

An `IDependable`

###### `deps`<sup>Required</sup> <a name="deps" id="wdk-lib.Node.addDependency.parameter.deps"></a>

- *Type:* software.constructs.IDependable...

---

##### `addMetadata` <a name="addMetadata" id="wdk-lib.Node.addMetadata"></a>

```java
public void addMetadata(java.lang.String type, java.lang.Object data)
public void addMetadata(java.lang.String type, java.lang.Object data, MetadataOptions options)
```

Adds a metadata entry to this construct.

Entries are arbitrary values and will also include a stack trace to allow tracing back to
the code location for when the entry was added. It can be used, for example, to include source
mapping in CloudFormation templates to improve diagnostics.
Note that construct metadata is not the same as CloudFormation resource metadata and is never written to the CloudFormation template.
The metadata entries are written to the Cloud Assembly Manifest if the `treeMetadata` property is specified in the props of the App that contains this Construct.

###### `type`<sup>Required</sup> <a name="type" id="wdk-lib.Node.addMetadata.parameter.type"></a>

- *Type:* java.lang.String

a string denoting the type of metadata.

---

###### `data`<sup>Required</sup> <a name="data" id="wdk-lib.Node.addMetadata.parameter.data"></a>

- *Type:* java.lang.Object

the value of the metadata (can be a Token).

If null/undefined, metadata will not be added.

---

###### `options`<sup>Optional</sup> <a name="options" id="wdk-lib.Node.addMetadata.parameter.options"></a>

- *Type:* software.constructs.MetadataOptions

options.

---

##### `addValidation` <a name="addValidation" id="wdk-lib.Node.addValidation"></a>

```java
public void addValidation(IValidation validation)
```

Adds a validation to this construct.

When `node.validate()` is called, the `validate()` method will be called on
all validations and all errors will be returned.

###### `validation`<sup>Required</sup> <a name="validation" id="wdk-lib.Node.addValidation.parameter.validation"></a>

- *Type:* software.constructs.IValidation

The validation object.

---

##### `findAll` <a name="findAll" id="wdk-lib.Node.findAll"></a>

```java
public java.util.List<IConstruct> findAll()
public java.util.List<IConstruct> findAll(ConstructOrder order)
```

Return this construct and all of its children in the given order.

###### `order`<sup>Optional</sup> <a name="order" id="wdk-lib.Node.findAll.parameter.order"></a>

- *Type:* software.constructs.ConstructOrder

---

##### `findChild` <a name="findChild" id="wdk-lib.Node.findChild"></a>

```java
public IConstruct findChild(java.lang.String id)
```

Return a direct child by id.

Throws an error if the child is not found.

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Node.findChild.parameter.id"></a>

- *Type:* java.lang.String

Identifier of direct child.

---

##### `getAllContext` <a name="getAllContext" id="wdk-lib.Node.getAllContext"></a>

```java
public java.lang.Object getAllContext()
public java.lang.Object getAllContext(com.fasterxml.jackson.databind.node.ObjectNode defaults)
```

Retrieves the all context of a node from tree context.

Context is usually initialized at the root, but can be overridden at any point in the tree.

###### `defaults`<sup>Optional</sup> <a name="defaults" id="wdk-lib.Node.getAllContext.parameter.defaults"></a>

- *Type:* com.fasterxml.jackson.databind.node.ObjectNode

Any keys to override the retrieved context.

---

##### `getContext` <a name="getContext" id="wdk-lib.Node.getContext"></a>

```java
public java.lang.Object getContext(java.lang.String key)
```

Retrieves a value from tree context if present. Otherwise, would throw an error.

Context is usually initialized at the root, but can be overridden at any point in the tree.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Node.getContext.parameter.key"></a>

- *Type:* java.lang.String

The context key.

---

##### `lock` <a name="lock" id="wdk-lib.Node.lock"></a>

```java
public void lock()
```

Locks this construct from allowing more children to be added.

After this
call, no more children can be added to this construct or to any children.

##### `setContext` <a name="setContext" id="wdk-lib.Node.setContext"></a>

```java
public void setContext(java.lang.String key, java.lang.Object value)
```

This can be used to set contextual values.

Context must be set before any children are added, since children may consult context info during construction.
If the key already exists, it will be overridden.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Node.setContext.parameter.key"></a>

- *Type:* java.lang.String

The context key.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Node.setContext.parameter.value"></a>

- *Type:* java.lang.Object

The context value.

---

##### `tryFindChild` <a name="tryFindChild" id="wdk-lib.Node.tryFindChild"></a>

```java
public IConstruct tryFindChild(java.lang.String id)
```

Return a direct child by id, or undefined.

###### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Node.tryFindChild.parameter.id"></a>

- *Type:* java.lang.String

Identifier of direct child.

---

##### `tryGetContext` <a name="tryGetContext" id="wdk-lib.Node.tryGetContext"></a>

```java
public java.lang.Object tryGetContext(java.lang.String key)
```

Retrieves a value from tree context.

Context is usually initialized at the root, but can be overridden at any point in the tree.

###### `key`<sup>Required</sup> <a name="key" id="wdk-lib.Node.tryGetContext.parameter.key"></a>

- *Type:* java.lang.String

The context key.

---

##### `tryRemoveChild` <a name="tryRemoveChild" id="wdk-lib.Node.tryRemoveChild"></a>

```java
public java.lang.Boolean tryRemoveChild(java.lang.String childName)
```

Remove the child with the given name, if present.

###### `childName`<sup>Required</sup> <a name="childName" id="wdk-lib.Node.tryRemoveChild.parameter.childName"></a>

- *Type:* java.lang.String

---

##### `validate` <a name="validate" id="wdk-lib.Node.validate"></a>

```java
public java.util.List<java.lang.String> validate()
```

Validates this construct.

Invokes the `validate()` method on all validations added through
`addValidation()`.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Node.of">of</a></code> | Returns the node associated with a construct. |

---

##### ~~`of`~~ <a name="of" id="wdk-lib.Node.of"></a>

```java
import com.biobam.wdk.lib.Node;

Node.of(IConstruct construct)
```

Returns the node associated with a construct.

###### `construct`<sup>Required</sup> <a name="construct" id="wdk-lib.Node.of.parameter.construct"></a>

- *Type:* software.constructs.IConstruct

the construct.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Node.property.addr">addr</a></code> | <code>java.lang.String</code> | Returns an opaque tree-unique address for this construct. |
| <code><a href="#wdk-lib.Node.property.children">children</a></code> | <code>java.util.List<software.constructs.IConstruct></code> | All direct children of this construct. |
| <code><a href="#wdk-lib.Node.property.dependencies">dependencies</a></code> | <code>java.util.List<software.constructs.IConstruct></code> | Return all dependencies registered on this node (non-recursive). |
| <code><a href="#wdk-lib.Node.property.id">id</a></code> | <code>java.lang.String</code> | The id of this construct within the current scope. |
| <code><a href="#wdk-lib.Node.property.locked">locked</a></code> | <code>java.lang.Boolean</code> | Returns true if this construct or the scopes in which it is defined are locked. |
| <code><a href="#wdk-lib.Node.property.metadata">metadata</a></code> | <code>java.util.List<software.constructs.MetadataEntry></code> | An immutable array of metadata objects associated with this construct. |
| <code><a href="#wdk-lib.Node.property.path">path</a></code> | <code>java.lang.String</code> | The full, absolute path of this construct in the tree. |
| <code><a href="#wdk-lib.Node.property.root">root</a></code> | <code>software.constructs.IConstruct</code> | Returns the root of the construct tree. |
| <code><a href="#wdk-lib.Node.property.scopes">scopes</a></code> | <code>java.util.List<software.constructs.IConstruct></code> | All parent scopes of this construct. |
| <code><a href="#wdk-lib.Node.property.scope">scope</a></code> | <code>software.constructs.IConstruct</code> | Returns the scope in which this construct is defined. |
| <code><a href="#wdk-lib.Node.property.defaultChild">defaultChild</a></code> | <code>software.constructs.IConstruct</code> | Returns the child construct that has the id `Default` or `Resource"`. |

---

##### `addr`<sup>Required</sup> <a name="addr" id="wdk-lib.Node.property.addr"></a>

```java
public java.lang.String getAddr();
```

- *Type:* java.lang.String

Returns an opaque tree-unique address for this construct.

Addresses are 42 characters hexadecimal strings. They begin with "c8"
followed by 40 lowercase hexadecimal characters (0-9a-f).

Addresses are calculated using a SHA-1 of the components of the construct
path.

To enable refactoring of construct trees, constructs with the ID `Default`
will be excluded from the calculation. In those cases constructs in the
same tree may have the same address.

---

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
c83a2846e506bcc5f10682b564084bca2d275709ee;
```


##### `children`<sup>Required</sup> <a name="children" id="wdk-lib.Node.property.children"></a>

```java
public java.util.List<IConstruct> getChildren();
```

- *Type:* java.util.List<software.constructs.IConstruct>

All direct children of this construct.

---

##### `dependencies`<sup>Required</sup> <a name="dependencies" id="wdk-lib.Node.property.dependencies"></a>

```java
public java.util.List<IConstruct> getDependencies();
```

- *Type:* java.util.List<software.constructs.IConstruct>

Return all dependencies registered on this node (non-recursive).

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.Node.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

The id of this construct within the current scope.

This is a scope-unique id. To obtain an app-unique id for this construct, use `addr`.

---

##### `locked`<sup>Required</sup> <a name="locked" id="wdk-lib.Node.property.locked"></a>

```java
public java.lang.Boolean getLocked();
```

- *Type:* java.lang.Boolean

Returns true if this construct or the scopes in which it is defined are locked.

---

##### `metadata`<sup>Required</sup> <a name="metadata" id="wdk-lib.Node.property.metadata"></a>

```java
public java.util.List<MetadataEntry> getMetadata();
```

- *Type:* java.util.List<software.constructs.MetadataEntry>

An immutable array of metadata objects associated with this construct.

This can be used, for example, to implement support for deprecation notices, source mapping, etc.

---

##### `path`<sup>Required</sup> <a name="path" id="wdk-lib.Node.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

The full, absolute path of this construct in the tree.

Components are separated by '/'.

---

##### `root`<sup>Required</sup> <a name="root" id="wdk-lib.Node.property.root"></a>

```java
public IConstruct getRoot();
```

- *Type:* software.constructs.IConstruct

Returns the root of the construct tree.

---

##### `scopes`<sup>Required</sup> <a name="scopes" id="wdk-lib.Node.property.scopes"></a>

```java
public java.util.List<IConstruct> getScopes();
```

- *Type:* java.util.List<software.constructs.IConstruct>

All parent scopes of this construct.

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.Node.property.scope"></a>

```java
public IConstruct getScope();
```

- *Type:* software.constructs.IConstruct

Returns the scope in which this construct is defined.

The value is `undefined` at the root of the construct scope tree.

---

##### `defaultChild`<sup>Optional</sup> <a name="defaultChild" id="wdk-lib.Node.property.defaultChild"></a>

```java
public IConstruct getDefaultChild();
```

- *Type:* software.constructs.IConstruct

Returns the child construct that has the id `Default` or `Resource"`.

This is usually the construct that provides the bulk of the underlying functionality.
Useful for modifications of the underlying construct that are not available at the higher levels.
Override the defaultChild property.

This should only be used in the cases where the correct
default child is not named 'Resource' or 'Default' as it
should be.

If you set this to undefined, the default behavior of finding
the child named 'Resource' or 'Default' will be used.

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.Node.property.PATH_SEP">PATH_SEP</a></code> | <code>java.lang.String</code> | Separator used to delimit construct path components. |

---

##### `PATH_SEP`<sup>Required</sup> <a name="PATH_SEP" id="wdk-lib.Node.property.PATH_SEP"></a>

```java
public java.lang.String getPathSep();
```

- *Type:* java.lang.String

Separator used to delimit construct path components.

---

### OutputReference <a name="OutputReference" id="wdk-lib.OutputReference"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>

#### Initializers <a name="Initializers" id="wdk-lib.OutputReference.Initializer"></a>

```java
import com.biobam.wdk.lib.OutputReference;

new OutputReference();
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.OutputReference.convertToS3Reference">convertToS3Reference</a></code> | Convert the local path reference to an S3 reference. |
| <code><a href="#wdk-lib.OutputReference.isDirectory">isDirectory</a></code> | Checks if the OutputReference is a directory. |
| <code><a href="#wdk-lib.OutputReference.isFile">isFile</a></code> | Checks if the OutputReference is a file. |
| <code><a href="#wdk-lib.OutputReference.isNullValue">isNullValue</a></code> | Checks if this OutputReference represents a null value in an array. |
| <code><a href="#wdk-lib.OutputReference.isPrimitive">isPrimitive</a></code> | Checks if the OutputReference is a primitive type (string, boolean, int, float). |
| <code><a href="#wdk-lib.OutputReference.toMap">toMap</a></code> | Convert the object to a map representation following the CWL specification. |

---

##### `convertToS3Reference` <a name="convertToS3Reference" id="wdk-lib.OutputReference.convertToS3Reference"></a>

```java
public void convertToS3Reference(java.lang.String s3UriLocation)
```

Convert the local path reference to an S3 reference.

###### `s3UriLocation`<sup>Required</sup> <a name="s3UriLocation" id="wdk-lib.OutputReference.convertToS3Reference.parameter.s3UriLocation"></a>

- *Type:* java.lang.String

The S3 URI location to convert to.

---

##### `isDirectory` <a name="isDirectory" id="wdk-lib.OutputReference.isDirectory"></a>

```java
public java.lang.Boolean isDirectory()
```

Checks if the OutputReference is a directory.

##### `isFile` <a name="isFile" id="wdk-lib.OutputReference.isFile"></a>

```java
public java.lang.Boolean isFile()
```

Checks if the OutputReference is a file.

##### `isNullValue` <a name="isNullValue" id="wdk-lib.OutputReference.isNullValue"></a>

```java
public java.lang.Boolean isNullValue()
```

Checks if this OutputReference represents a null value in an array.

##### `isPrimitive` <a name="isPrimitive" id="wdk-lib.OutputReference.isPrimitive"></a>

```java
public java.lang.Boolean isPrimitive()
```

Checks if the OutputReference is a primitive type (string, boolean, int, float).

##### `toMap` <a name="toMap" id="wdk-lib.OutputReference.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Convert the object to a map representation following the CWL specification.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.OutputReference.boolean">boolean</a></code> | Create a boolean output reference. |
| <code><a href="#wdk-lib.OutputReference.directory">directory</a></code> | Create a local directory reference. |
| <code><a href="#wdk-lib.OutputReference.directoryArray">directoryArray</a></code> | Create a reference to a list of local directories. |
| <code><a href="#wdk-lib.OutputReference.file">file</a></code> | Create a local file reference. |
| <code><a href="#wdk-lib.OutputReference.fileArray">fileArray</a></code> | Create a reference to a list of local files. |
| <code><a href="#wdk-lib.OutputReference.float">float</a></code> | Create a float output reference. |
| <code><a href="#wdk-lib.OutputReference.integer">integer</a></code> | Create an integer output reference. |
| <code><a href="#wdk-lib.OutputReference.s3Directory">s3Directory</a></code> | Create a s3 directory reference. |
| <code><a href="#wdk-lib.OutputReference.s3DirectoryArray">s3DirectoryArray</a></code> | Create a reference to a list of s3 directories. |
| <code><a href="#wdk-lib.OutputReference.s3File">s3File</a></code> | Create a s3 file reference. |
| <code><a href="#wdk-lib.OutputReference.s3FileArray">s3FileArray</a></code> | Create a reference to a list of s3 files. |
| <code><a href="#wdk-lib.OutputReference.string">string</a></code> | Create a string output reference. |
| <code><a href="#wdk-lib.OutputReference.stringArray">stringArray</a></code> | Create a reference to a list of strings. |

---

##### `boolean` <a name="boolean" id="wdk-lib.OutputReference.boolean"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.boolean(java.lang.Boolean value)
```

Create a boolean output reference.

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.OutputReference.boolean.parameter.value"></a>

- *Type:* java.lang.Boolean

The boolean value.

---

##### `directory` <a name="directory" id="wdk-lib.OutputReference.directory"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.directory(java.lang.String relativePath)
```

Create a local directory reference.

###### `relativePath`<sup>Required</sup> <a name="relativePath" id="wdk-lib.OutputReference.directory.parameter.relativePath"></a>

- *Type:* java.lang.String

path to a local directory like `/Users/username/project/`.

---

##### `directoryArray` <a name="directoryArray" id="wdk-lib.OutputReference.directoryArray"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.directoryArray(java.lang.Object relativePaths)
```

Create a reference to a list of local directories.

###### `relativePaths`<sup>Required</sup> <a name="relativePaths" id="wdk-lib.OutputReference.directoryArray.parameter.relativePaths"></a>

- *Type:* java.lang.Object

path to local directories like `["/home/proj1/", "/home/proj2/"]`.

---

##### `file` <a name="file" id="wdk-lib.OutputReference.file"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.file(java.lang.String relativePath)
```

Create a local file reference.

###### `relativePath`<sup>Required</sup> <a name="relativePath" id="wdk-lib.OutputReference.file.parameter.relativePath"></a>

- *Type:* java.lang.String

path to a local file like `/Users/username/file.txt`.

---

##### `fileArray` <a name="fileArray" id="wdk-lib.OutputReference.fileArray"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.fileArray(java.lang.Object relativePaths)
```

Create a reference to a list of local files.

###### `relativePaths`<sup>Required</sup> <a name="relativePaths" id="wdk-lib.OutputReference.fileArray.parameter.relativePaths"></a>

- *Type:* java.lang.Object

Array of file paths.

Can contain null values which will be preserved in the output.
Examples: `["/home/file1.txt", null, "/home/file3.txt"]`

---

##### `float` <a name="float" id="wdk-lib.OutputReference.float"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.float(java.lang.Number value)
```

Create a float output reference.

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.OutputReference.float.parameter.value"></a>

- *Type:* java.lang.Number

The float value.

---

##### `integer` <a name="integer" id="wdk-lib.OutputReference.integer"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.integer(java.lang.Number value)
```

Create an integer output reference.

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.OutputReference.integer.parameter.value"></a>

- *Type:* java.lang.Number

The integer value.

---

##### `s3Directory` <a name="s3Directory" id="wdk-lib.OutputReference.s3Directory"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.s3Directory(java.lang.String s3FileReference)
```

Create a s3 directory reference.

###### `s3FileReference`<sup>Required</sup> <a name="s3FileReference" id="wdk-lib.OutputReference.s3Directory.parameter.s3FileReference"></a>

- *Type:* java.lang.String

Reference to an S3 directory formatted like `s3://bucket-name/path/to/directory/`.

---

##### `s3DirectoryArray` <a name="s3DirectoryArray" id="wdk-lib.OutputReference.s3DirectoryArray"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.s3DirectoryArray(java.lang.Object s3FileReferences)
```

Create a reference to a list of s3 directories.

###### `s3FileReferences`<sup>Required</sup> <a name="s3FileReferences" id="wdk-lib.OutputReference.s3DirectoryArray.parameter.s3FileReferences"></a>

- *Type:* java.lang.Object

Reference to S3 directories formatted like `["s3://bucket-name/path/to/dir1", "s3://bucket-name/dir2"]`.

---

##### `s3File` <a name="s3File" id="wdk-lib.OutputReference.s3File"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.s3File(java.lang.String s3FileReference)
```

Create a s3 file reference.

###### `s3FileReference`<sup>Required</sup> <a name="s3FileReference" id="wdk-lib.OutputReference.s3File.parameter.s3FileReference"></a>

- *Type:* java.lang.String

Reference to an S3 file formatted like `s3://bucket-name/path/to/file`.

---

##### `s3FileArray` <a name="s3FileArray" id="wdk-lib.OutputReference.s3FileArray"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.s3FileArray(java.lang.Object s3FileReferences)
```

Create a reference to a list of s3 files.

###### `s3FileReferences`<sup>Required</sup> <a name="s3FileReferences" id="wdk-lib.OutputReference.s3FileArray.parameter.s3FileReferences"></a>

- *Type:* java.lang.Object

Reference to S3 files formatted like `["s3://bucket-name/path/to/file1", "s3://bucket-name/path/to/file2"]`.

---

##### `string` <a name="string" id="wdk-lib.OutputReference.string"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.string(java.lang.String value)
```

Create a string output reference.

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.OutputReference.string.parameter.value"></a>

- *Type:* java.lang.String

The string value.

---

##### `stringArray` <a name="stringArray" id="wdk-lib.OutputReference.stringArray"></a>

```java
import com.biobam.wdk.lib.OutputReference;

OutputReference.stringArray(java.lang.Object values)
```

Create a reference to a list of strings.

###### `values`<sup>Required</sup> <a name="values" id="wdk-lib.OutputReference.stringArray.parameter.values"></a>

- *Type:* java.lang.Object

Array of string values.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.OutputReference.property.value">value</a></code> | <code>java.lang.Object</code> | *No description.* |
| <code><a href="#wdk-lib.OutputReference.property.location">location</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.OutputReference.property.path">path</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `value`<sup>Required</sup> <a name="value" id="wdk-lib.OutputReference.property.value"></a>

```java
public java.lang.Object getValue();
```

- *Type:* java.lang.Object

---

##### `location`<sup>Optional</sup> <a name="location" id="wdk-lib.OutputReference.property.location"></a>

```java
public java.lang.String getLocation();
```

- *Type:* java.lang.String

---

##### `path`<sup>Optional</sup> <a name="path" id="wdk-lib.OutputReference.property.path"></a>

```java
public java.lang.String getPath();
```

- *Type:* java.lang.String

---


### SynthFiles <a name="SynthFiles" id="wdk-lib.SynthFiles"></a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.SynthFiles.addAsAttachment">addAsAttachment</a></code> | *No description.* |
| <code><a href="#wdk-lib.SynthFiles.addAttached">addAttached</a></code> | *No description.* |
| <code><a href="#wdk-lib.SynthFiles.withMain">withMain</a></code> | *No description.* |

---

##### `addAsAttachment` <a name="addAsAttachment" id="wdk-lib.SynthFiles.addAsAttachment"></a>

```java
public void addAsAttachment(SynthFiles stepSynthInfo)
```

###### `stepSynthInfo`<sup>Required</sup> <a name="stepSynthInfo" id="wdk-lib.SynthFiles.addAsAttachment.parameter.stepSynthInfo"></a>

- *Type:* <a href="#wdk-lib.SynthFiles">SynthFiles</a>

---

##### `addAttached` <a name="addAttached" id="wdk-lib.SynthFiles.addAttached"></a>

```java
public SynthFiles addAttached(java.lang.String file)
```

###### `file`<sup>Required</sup> <a name="file" id="wdk-lib.SynthFiles.addAttached.parameter.file"></a>

- *Type:* java.lang.String

---

##### `withMain` <a name="withMain" id="wdk-lib.SynthFiles.withMain"></a>

```java
public SynthFiles withMain(java.lang.String main)
```

###### `main`<sup>Required</sup> <a name="main" id="wdk-lib.SynthFiles.withMain.parameter.main"></a>

- *Type:* java.lang.String

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.SynthFiles.createWithMain">createWithMain</a></code> | *No description.* |

---

##### `createWithMain` <a name="createWithMain" id="wdk-lib.SynthFiles.createWithMain"></a>

```java
import com.biobam.wdk.lib.SynthFiles;

SynthFiles.createWithMain(java.lang.String cwlFile)
```

###### `cwlFile`<sup>Required</sup> <a name="cwlFile" id="wdk-lib.SynthFiles.createWithMain.parameter.cwlFile"></a>

- *Type:* java.lang.String

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.SynthFiles.property.attachedFiles">attachedFiles</a></code> | <code>java.util.List<java.lang.String></code> | *No description.* |
| <code><a href="#wdk-lib.SynthFiles.property.main">main</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `attachedFiles`<sup>Required</sup> <a name="attachedFiles" id="wdk-lib.SynthFiles.property.attachedFiles"></a>

```java
public java.util.List<java.lang.String> getAttachedFiles();
```

- *Type:* java.util.List<java.lang.String>

---

##### `main`<sup>Required</sup> <a name="main" id="wdk-lib.SynthFiles.property.main"></a>

```java
public java.lang.String getMain();
```

- *Type:* java.lang.String

---


### ToolOutputs <a name="ToolOutputs" id="wdk-lib.ToolOutputs"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>

Represents the values associated with outputs of a workflow or tool step.

This class allows for the management and retrieval of output values that are part of a workflow,
facilitating tasks such as mapping outputs to their values, extracting file paths, and converting
outputs to serializable formats for cwl.output.json generation.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
import com.biobam.wdk.lib.ToolOutputs;
import com.biobam.wdk.lib.Output;
import com.biobam.wdk.lib.Constructs;
Construct root = Constructs.createRoot("root");
Output output1 = Output.string(root, "firstOutput");
Output output2 = Output.file(root, "fileOutput");
ToolOutputs toolOutputs = ToolOutputs.create("MyTask").addOutput(output1, "outputValue").addOutput(output2, new OutputReference("/path/to/output/file"));
toolOutputs.writeToFile();
```


#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ToolOutputs.addOutput">addOutput</a></code> | Associates a value with an output object. |
| <code><a href="#wdk-lib.ToolOutputs.outputFilePath">outputFilePath</a></code> | Gets the current output file path. |
| <code><a href="#wdk-lib.ToolOutputs.toMap">toMap</a></code> | Converts the internal map of outputs to an object for easier serialization. |
| <code><a href="#wdk-lib.ToolOutputs.withOutputFilePath">withOutputFilePath</a></code> | Sets the output file path for the cwl.output.json file. |
| <code><a href="#wdk-lib.ToolOutputs.writeToFile">writeToFile</a></code> | Writes the output values to a cwl.output.json file. |

---

##### `addOutput` <a name="addOutput" id="wdk-lib.ToolOutputs.addOutput"></a>

```java
public ToolOutputs addOutput(Output output, java.lang.Object value)
```

Associates a value with an output object.

###### `output`<sup>Required</sup> <a name="output" id="wdk-lib.ToolOutputs.addOutput.parameter.output"></a>

- *Type:* <a href="#wdk-lib.Output">Output</a>

The output object to reference the value to.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.ToolOutputs.addOutput.parameter.value"></a>

- *Type:* java.lang.Object

The value to be associated with the output.

---

##### `outputFilePath` <a name="outputFilePath" id="wdk-lib.ToolOutputs.outputFilePath"></a>

```java
public java.lang.String outputFilePath()
```

Gets the current output file path.

##### `toMap` <a name="toMap" id="wdk-lib.ToolOutputs.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Converts the internal map of outputs to an object for easier serialization.

Each output's value is mapped either directly or through its `toMap` method
if it is an instance of `OutputReference`.

##### `withOutputFilePath` <a name="withOutputFilePath" id="wdk-lib.ToolOutputs.withOutputFilePath"></a>

```java
public ToolOutputs withOutputFilePath(java.lang.String filePath)
```

Sets the output file path for the cwl.output.json file.

###### `filePath`<sup>Required</sup> <a name="filePath" id="wdk-lib.ToolOutputs.withOutputFilePath.parameter.filePath"></a>

- *Type:* java.lang.String

The path where the cwl.output.json file should be written.

---

##### `writeToFile` <a name="writeToFile" id="wdk-lib.ToolOutputs.writeToFile"></a>

```java
public java.lang.String writeToFile()
public java.lang.String writeToFile(java.lang.String filePath)
```

Writes the output values to a cwl.output.json file.

###### `filePath`<sup>Optional</sup> <a name="filePath" id="wdk-lib.ToolOutputs.writeToFile.parameter.filePath"></a>

- *Type:* java.lang.String

Optional custom file path.

If not provided, uses the default path.

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ToolOutputs.create">create</a></code> | Creates a new instance of ToolOutputs. |

---

##### `create` <a name="create" id="wdk-lib.ToolOutputs.create"></a>

```java
import com.biobam.wdk.lib.ToolOutputs;

ToolOutputs.create()
```

Creates a new instance of ToolOutputs.

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.ToolOutputs.property.filePaths">filePaths</a></code> | <code>java.util.List<java.lang.String></code> | Retrieves the file paths for all outputs that are files. |
| <code><a href="#wdk-lib.ToolOutputs.property.localOutputReferences">localOutputReferences</a></code> | <code>java.util.List<<a href="#wdk-lib.OutputReference">OutputReference</a>></code> | Retrieves all local OutputReferences that have a path defined. |
| <code><a href="#wdk-lib.ToolOutputs.property.outputs">outputs</a></code> | <code>java.util.Map<java.lang.String, java.lang.Object></code> | Returns a map of output IDs to their associated values. |
| <code><a href="#wdk-lib.ToolOutputs.property.taskName">taskName</a></code> | <code>java.lang.String</code> | Retrieves the task name associated with these workflow outputs. |

---

##### `filePaths`<sup>Required</sup> <a name="filePaths" id="wdk-lib.ToolOutputs.property.filePaths"></a>

```java
public java.util.List<java.lang.String> getFilePaths();
```

- *Type:* java.util.List<java.lang.String>

Retrieves the file paths for all outputs that are files.

---

##### `localOutputReferences`<sup>Required</sup> <a name="localOutputReferences" id="wdk-lib.ToolOutputs.property.localOutputReferences"></a>

```java
public java.util.List<OutputReference> getLocalOutputReferences();
```

- *Type:* java.util.List<<a href="#wdk-lib.OutputReference">OutputReference</a>>

Retrieves all local OutputReferences that have a path defined.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.ToolOutputs.property.outputs"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> getOutputs();
```

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

Returns a map of output IDs to their associated values.

---

##### `taskName`<sup>Required</sup> <a name="taskName" id="wdk-lib.ToolOutputs.property.taskName"></a>

```java
public java.lang.String getTaskName();
```

- *Type:* java.lang.String

Retrieves the task name associated with these workflow outputs.

---


### TypeIn <a name="TypeIn" id="wdk-lib.TypeIn"></a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.TypeIn.toMap">toMap</a></code> | Converts the input to a CWL-compatible JSON object. |

---

##### `toMap` <a name="toMap" id="wdk-lib.TypeIn.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Converts the input to a CWL-compatible JSON object.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.TypeIn.arrayOf">arrayOf</a></code> | Specify the type array with elements of the given custom type. |
| <code><a href="#wdk-lib.TypeIn.boolean">boolean</a></code> | Creates a new `TypeIn` instance representing a Boolean type. |
| <code><a href="#wdk-lib.TypeIn.directory">directory</a></code> | Creates a new `TypeIn` instance representing a Directory type. |
| <code><a href="#wdk-lib.TypeIn.double">double</a></code> | Creates a new `TypeIn` instance representing a Double type. |
| <code><a href="#wdk-lib.TypeIn.file">file</a></code> | Creates a new `TypeIn` instance representing a File type. |
| <code><a href="#wdk-lib.TypeIn.float">float</a></code> | Creates a new `TypeIn` instance representing a Float type. |
| <code><a href="#wdk-lib.TypeIn.int">int</a></code> | Creates a new `TypeIn` instance representing an Integer type. |
| <code><a href="#wdk-lib.TypeIn.stdin">stdin</a></code> | Creates a new `TypeIn` instance representing input from Stdin. |
| <code><a href="#wdk-lib.TypeIn.string">string</a></code> | Creates a new `TypeIn` instance representing a String type. |

---

##### `arrayOf` <a name="arrayOf" id="wdk-lib.TypeIn.arrayOf"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.arrayOf(TypeIn contentType),TypeIn.arrayOf(TypeIn contentType, InputProps props)
```

Specify the type array with elements of the given custom type.

###### `contentType`<sup>Required</sup> <a name="contentType" id="wdk-lib.TypeIn.arrayOf.parameter.contentType"></a>

- *Type:* <a href="#wdk-lib.TypeIn">TypeIn</a>

The type of the elements in the array.

---

###### `props`<sup>Optional</sup> <a name="props" id="wdk-lib.TypeIn.arrayOf.parameter.props"></a>

- *Type:* <a href="#wdk-lib.InputProps">InputProps</a>

---

##### `boolean` <a name="boolean" id="wdk-lib.TypeIn.boolean"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.boolean()
```

Creates a new `TypeIn` instance representing a Boolean type.

##### `directory` <a name="directory" id="wdk-lib.TypeIn.directory"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.directory()
```

Creates a new `TypeIn` instance representing a Directory type.

##### `double` <a name="double" id="wdk-lib.TypeIn.double"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.double()
```

Creates a new `TypeIn` instance representing a Double type.

##### `file` <a name="file" id="wdk-lib.TypeIn.file"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.file()
```

Creates a new `TypeIn` instance representing a File type.

##### `float` <a name="float" id="wdk-lib.TypeIn.float"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.float()
```

Creates a new `TypeIn` instance representing a Float type.

##### `int` <a name="int" id="wdk-lib.TypeIn.int"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.int()
```

Creates a new `TypeIn` instance representing an Integer type.

##### `stdin` <a name="stdin" id="wdk-lib.TypeIn.stdin"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.stdin()
```

Creates a new `TypeIn` instance representing input from Stdin.

##### `string` <a name="string" id="wdk-lib.TypeIn.string"></a>

```java
import com.biobam.wdk.lib.TypeIn;

TypeIn.string()
```

Creates a new `TypeIn` instance representing a String type.



### TypeOut <a name="TypeOut" id="wdk-lib.TypeOut"></a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.TypeOut.allowNull">allowNull</a></code> | *No description.* |
| <code><a href="#wdk-lib.TypeOut.combineWith">combineWith</a></code> | *No description.* |
| <code><a href="#wdk-lib.TypeOut.toMap">toMap</a></code> | Converts the input to a CWL-compatible JSON object. |

---

##### `allowNull` <a name="allowNull" id="wdk-lib.TypeOut.allowNull"></a>

```java
public TypeOut allowNull()
```

##### `combineWith` <a name="combineWith" id="wdk-lib.TypeOut.combineWith"></a>

```java
public TypeOut combineWith(TypeOut type)
```

###### `type`<sup>Required</sup> <a name="type" id="wdk-lib.TypeOut.combineWith.parameter.type"></a>

- *Type:* <a href="#wdk-lib.TypeOut">TypeOut</a>

---

##### `toMap` <a name="toMap" id="wdk-lib.TypeOut.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Converts the input to a CWL-compatible JSON object.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.TypeOut.arrayOf">arrayOf</a></code> | Specify the type array with elements of the given custom type. |
| <code><a href="#wdk-lib.TypeOut.boolean">boolean</a></code> | Creates a new `TypeOut` instance representing a Boolean type. |
| <code><a href="#wdk-lib.TypeOut.directory">directory</a></code> | Creates a new `TypeOut` instance representing a Directory type. |
| <code><a href="#wdk-lib.TypeOut.double">double</a></code> | Creates a new `TypeOut` instance representing a Double type. |
| <code><a href="#wdk-lib.TypeOut.file">file</a></code> | Creates a new `TypeOut` instance representing a File type. |
| <code><a href="#wdk-lib.TypeOut.float">float</a></code> | Creates a new `TypeOut` instance representing a Float type. |
| <code><a href="#wdk-lib.TypeOut.int">int</a></code> | Creates a new `TypeOut` instance representing an Integer type. |
| <code><a href="#wdk-lib.TypeOut.stderr">stderr</a></code> | Creates a new `TypeOut` instance representing standard error (stderr). |
| <code><a href="#wdk-lib.TypeOut.stdout">stdout</a></code> | Creates a new `TypeOut` instance representing standard output (stdout). |
| <code><a href="#wdk-lib.TypeOut.string">string</a></code> | Creates a new `TypeOut` instance representing a String type. |

---

##### `arrayOf` <a name="arrayOf" id="wdk-lib.TypeOut.arrayOf"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.arrayOf(TypeOut contentType)
```

Specify the type array with elements of the given custom type.

###### `contentType`<sup>Required</sup> <a name="contentType" id="wdk-lib.TypeOut.arrayOf.parameter.contentType"></a>

- *Type:* <a href="#wdk-lib.TypeOut">TypeOut</a>

The type of the elements in the array.

---

##### `boolean` <a name="boolean" id="wdk-lib.TypeOut.boolean"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.boolean()
```

Creates a new `TypeOut` instance representing a Boolean type.

##### `directory` <a name="directory" id="wdk-lib.TypeOut.directory"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.directory()
```

Creates a new `TypeOut` instance representing a Directory type.

##### `double` <a name="double" id="wdk-lib.TypeOut.double"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.double()
```

Creates a new `TypeOut` instance representing a Double type.

##### `file` <a name="file" id="wdk-lib.TypeOut.file"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.file()
```

Creates a new `TypeOut` instance representing a File type.

##### `float` <a name="float" id="wdk-lib.TypeOut.float"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.float()
```

Creates a new `TypeOut` instance representing a Float type.

##### `int` <a name="int" id="wdk-lib.TypeOut.int"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.int()
```

Creates a new `TypeOut` instance representing an Integer type.

##### `stderr` <a name="stderr" id="wdk-lib.TypeOut.stderr"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.stderr()
```

Creates a new `TypeOut` instance representing standard error (stderr).

##### `stdout` <a name="stdout" id="wdk-lib.TypeOut.stdout"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.stdout()
```

Creates a new `TypeOut` instance representing standard output (stdout).

##### `string` <a name="string" id="wdk-lib.TypeOut.string"></a>

```java
import com.biobam.wdk.lib.TypeOut;

TypeOut.string()
```

Creates a new `TypeOut` instance representing a String type.



### Value <a name="Value" id="wdk-lib.Value"></a>

Helper class for generating CWL valueFrom expressions.


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.Value.boolean">boolean</a></code> | Generates a CWL boolean expression. |
| <code><a href="#wdk-lib.Value.double">double</a></code> | Generates a CWL double expression. |
| <code><a href="#wdk-lib.Value.expression">expression</a></code> | Generates a CWL expression from a custom JavaScript-compatible string. |
| <code><a href="#wdk-lib.Value.float">float</a></code> | Generates a CWL float expression. |
| <code><a href="#wdk-lib.Value.int">int</a></code> | Generates a CWL integer expression. |
| <code><a href="#wdk-lib.Value.long">long</a></code> | Generates a CWL long integer expression. |
| <code><a href="#wdk-lib.Value.null">null</a></code> | Generates a CWL null expression to represent no value. |
| <code><a href="#wdk-lib.Value.string">string</a></code> | Generates a CWL string value. |
| <code><a href="#wdk-lib.Value.stringArray">stringArray</a></code> | Generates a CWL string array expression. |

---

##### `boolean` <a name="boolean" id="wdk-lib.Value.boolean"></a>

```java
import com.biobam.wdk.lib.Value;

Value.boolean(java.lang.Boolean value)
```

Generates a CWL boolean expression.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.boolean(true);
```


###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Value.boolean.parameter.value"></a>

- *Type:* java.lang.Boolean

The boolean value (true or false).

---

##### `double` <a name="double" id="wdk-lib.Value.double"></a>

```java
import com.biobam.wdk.lib.Value;

Value.double(java.lang.Number value)
```

Generates a CWL double expression.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.double(3.14159);
```


###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Value.double.parameter.value"></a>

- *Type:* java.lang.Number

A 64-bit floating-point number.

---

##### `expression` <a name="expression" id="wdk-lib.Value.expression"></a>

```java
import com.biobam.wdk.lib.Value;

Value.expression(java.lang.String expr)
```

Generates a CWL expression from a custom JavaScript-compatible string.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.expression("inputs.my_input * 2");
```


###### `expr`<sup>Required</sup> <a name="expr" id="wdk-lib.Value.expression.parameter.expr"></a>

- *Type:* java.lang.String

A custom JavaScript-compatible expression.

---

##### `float` <a name="float" id="wdk-lib.Value.float"></a>

```java
import com.biobam.wdk.lib.Value;

Value.float(java.lang.Number value)
```

Generates a CWL float expression.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.float(3.14);
```


###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Value.float.parameter.value"></a>

- *Type:* java.lang.Number

A 32-bit floating-point number.

---

##### `int` <a name="int" id="wdk-lib.Value.int"></a>

```java
import com.biobam.wdk.lib.Value;

Value.int(java.lang.Number value)
```

Generates a CWL integer expression.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.int(42);
```


###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Value.int.parameter.value"></a>

- *Type:* java.lang.Number

A 32-bit signed integer.

---

##### `long` <a name="long" id="wdk-lib.Value.long"></a>

```java
import com.biobam.wdk.lib.Value;

Value.long(java.lang.Number value)
```

Generates a CWL long integer expression.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.long(1000000000);
```


###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Value.long.parameter.value"></a>

- *Type:* java.lang.Number

A 64-bit signed integer.

---

##### `null` <a name="null" id="wdk-lib.Value.null"></a>

```java
import com.biobam.wdk.lib.Value;

Value.null()
```

Generates a CWL null expression to represent no value.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.null();
```


##### `string` <a name="string" id="wdk-lib.Value.string"></a>

```java
import com.biobam.wdk.lib.Value;

Value.string(java.lang.String value)
```

Generates a CWL string value.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.string("hello world");
```


###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.Value.string.parameter.value"></a>

- *Type:* java.lang.String

A Unicode character sequence.

---

##### `stringArray` <a name="stringArray" id="wdk-lib.Value.stringArray"></a>

```java
import com.biobam.wdk.lib.Value;

Value.stringArray(java.util.List<java.lang.String> values)
```

Generates a CWL string array expression.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Value.stringArray(List.of("hello", "world"));
```


###### `values`<sup>Required</sup> <a name="values" id="wdk-lib.Value.stringArray.parameter.values"></a>

- *Type:* java.util.List<java.lang.String>

An array of strings.

---



### WdkUtils <a name="WdkUtils" id="wdk-lib.WdkUtils"></a>


#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.WdkUtils.createSynthInfo">createSynthInfo</a></code> | *No description.* |
| <code><a href="#wdk-lib.WdkUtils.getFileBasename">getFileBasename</a></code> | *No description.* |
| <code><a href="#wdk-lib.WdkUtils.getLowercaseInitials">getLowercaseInitials</a></code> | Extracts the capital initials from a given camel case string and converts them to lowercase. |
| <code><a href="#wdk-lib.WdkUtils.mapToJsonString">mapToJsonString</a></code> | *No description.* |
| <code><a href="#wdk-lib.WdkUtils.mapToYamlString">mapToYamlString</a></code> | *No description.* |
| <code><a href="#wdk-lib.WdkUtils.newFilePath">newFilePath</a></code> | *No description.* |
| <code><a href="#wdk-lib.WdkUtils.writeToFile">writeToFile</a></code> | TODO: Take care of await correctly. |

---

##### `createSynthInfo` <a name="createSynthInfo" id="wdk-lib.WdkUtils.createSynthInfo"></a>

```java
import com.biobam.wdk.lib.WdkUtils;

WdkUtils.createSynthInfo(StepConstruct step, java.lang.String workflowDirectory)
```

###### `step`<sup>Required</sup> <a name="step" id="wdk-lib.WdkUtils.createSynthInfo.parameter.step"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

---

###### `workflowDirectory`<sup>Required</sup> <a name="workflowDirectory" id="wdk-lib.WdkUtils.createSynthInfo.parameter.workflowDirectory"></a>

- *Type:* java.lang.String

---

##### `getFileBasename` <a name="getFileBasename" id="wdk-lib.WdkUtils.getFileBasename"></a>

```java
import com.biobam.wdk.lib.WdkUtils;

WdkUtils.getFileBasename(java.lang.String filePath)
```

###### `filePath`<sup>Required</sup> <a name="filePath" id="wdk-lib.WdkUtils.getFileBasename.parameter.filePath"></a>

- *Type:* java.lang.String

---

##### `getLowercaseInitials` <a name="getLowercaseInitials" id="wdk-lib.WdkUtils.getLowercaseInitials"></a>

```java
import com.biobam.wdk.lib.WdkUtils;

WdkUtils.getLowercaseInitials(java.lang.String str)
```

Extracts the capital initials from a given camel case string and converts them to lowercase.

###### `str`<sup>Required</sup> <a name="str" id="wdk-lib.WdkUtils.getLowercaseInitials.parameter.str"></a>

- *Type:* java.lang.String

The input camel case string.

---

##### `mapToJsonString` <a name="mapToJsonString" id="wdk-lib.WdkUtils.mapToJsonString"></a>

```java
import com.biobam.wdk.lib.WdkUtils;

WdkUtils.mapToJsonString(java.util.Map<java.lang.String, java.lang.Object> data)
```

###### `data`<sup>Required</sup> <a name="data" id="wdk-lib.WdkUtils.mapToJsonString.parameter.data"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `mapToYamlString` <a name="mapToYamlString" id="wdk-lib.WdkUtils.mapToYamlString"></a>

```java
import com.biobam.wdk.lib.WdkUtils;

WdkUtils.mapToYamlString(java.util.Map<java.lang.String, java.lang.Object> data)
```

###### `data`<sup>Required</sup> <a name="data" id="wdk-lib.WdkUtils.mapToYamlString.parameter.data"></a>

- *Type:* java.util.Map<java.lang.String, java.lang.Object>

---

##### `newFilePath` <a name="newFilePath" id="wdk-lib.WdkUtils.newFilePath"></a>

```java
import com.biobam.wdk.lib.WdkUtils;

WdkUtils.newFilePath(java.lang.String workflowDirectory, java.lang.String fileName)
```

###### `workflowDirectory`<sup>Required</sup> <a name="workflowDirectory" id="wdk-lib.WdkUtils.newFilePath.parameter.workflowDirectory"></a>

- *Type:* java.lang.String

---

###### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.WdkUtils.newFilePath.parameter.fileName"></a>

- *Type:* java.lang.String

---

##### `writeToFile` <a name="writeToFile" id="wdk-lib.WdkUtils.writeToFile"></a>

```java
import com.biobam.wdk.lib.WdkUtils;

WdkUtils.writeToFile(java.lang.String content, java.lang.String filePath)
```

TODO: Take care of await correctly.

###### `content`<sup>Required</sup> <a name="content" id="wdk-lib.WdkUtils.writeToFile.parameter.content"></a>

- *Type:* java.lang.String

---

###### `filePath`<sup>Required</sup> <a name="filePath" id="wdk-lib.WdkUtils.writeToFile.parameter.filePath"></a>

- *Type:* java.lang.String

---



### WorkflowGraph <a name="WorkflowGraph" id="wdk-lib.WorkflowGraph"></a>

The data flow of a workflow, built from its construct tree.

Steps and parameters come from the tree, and edges from the construct
dependencies that `linkTo()` records, so the graph shows what the generated
CWL wires together. Sub-workflows are nested groups.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
Object graph = WorkflowGraph.of(myWorkflow);
fs.writeFileSync("workflow.html", graph.toHtml()); // interactive page
fs.writeFileSync("workflow.svg", graph.toSvg());
```


#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.WorkflowGraph.toDot">toDot</a></code> | Render the graph in the Graphviz DOT language, to turn into SVG or PNG with `dot -Tsvg workflow.dot -o workflow.svg`. |
| <code><a href="#wdk-lib.WorkflowGraph.toHtml">toHtml</a></code> | An interactive page: open and close sub-workflows, search, follow the data and read how each step runs, down to the generated CWL. |
| <code><a href="#wdk-lib.WorkflowGraph.toMermaid">toMermaid</a></code> | Render the graph as a Mermaid flowchart, which GitHub and many Markdown viewers draw from a fenced `mermaid` code block. |
| <code><a href="#wdk-lib.WorkflowGraph.toSvg">toSvg</a></code> | The same diagram as a picture, for a README or a manual. |

---

##### `toDot` <a name="toDot" id="wdk-lib.WorkflowGraph.toDot"></a>

```java
public java.lang.String toDot()
```

Render the graph in the Graphviz DOT language, to turn into SVG or PNG with `dot -Tsvg workflow.dot -o workflow.svg`.

##### `toHtml` <a name="toHtml" id="wdk-lib.WorkflowGraph.toHtml"></a>

```java
public java.lang.String toHtml()
```

An interactive page: open and close sub-workflows, search, follow the data and read how each step runs, down to the generated CWL.

It is a single file
that works offline.

##### `toMermaid` <a name="toMermaid" id="wdk-lib.WorkflowGraph.toMermaid"></a>

```java
public java.lang.String toMermaid()
```

Render the graph as a Mermaid flowchart, which GitHub and many Markdown viewers draw from a fenced `mermaid` code block.

##### `toSvg` <a name="toSvg" id="wdk-lib.WorkflowGraph.toSvg"></a>

```java
public java.lang.String toSvg()
public java.lang.String toSvg(WorkflowSvgOptions options)
```

The same diagram as a picture, for a README or a manual.

Needs no other program.

###### `options`<sup>Optional</sup> <a name="options" id="wdk-lib.WorkflowGraph.toSvg.parameter.options"></a>

- *Type:* <a href="#wdk-lib.WorkflowSvgOptions">WorkflowSvgOptions</a>

---

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.WorkflowGraph.of">of</a></code> | *No description.* |
| <code><a href="#wdk-lib.WorkflowGraph.page">page</a></code> | One interactive page to explore several workflows. |

---

##### `of` <a name="of" id="wdk-lib.WorkflowGraph.of"></a>

```java
import com.biobam.wdk.lib.WorkflowGraph;

WorkflowGraph.of(Workflow workflow),WorkflowGraph.of(Workflow workflow, WorkflowGraphOptions options)
```

###### `workflow`<sup>Required</sup> <a name="workflow" id="wdk-lib.WorkflowGraph.of.parameter.workflow"></a>

- *Type:* <a href="#wdk-lib.Workflow">Workflow</a>

---

###### `options`<sup>Optional</sup> <a name="options" id="wdk-lib.WorkflowGraph.of.parameter.options"></a>

- *Type:* <a href="#wdk-lib.WorkflowGraphOptions">WorkflowGraphOptions</a>

---

##### `page` <a name="page" id="wdk-lib.WorkflowGraph.page"></a>

```java
import com.biobam.wdk.lib.WorkflowGraph;

WorkflowGraph.page(java.lang.String title, java.util.List<WorkflowGraph> graphs)
```

One interactive page to explore several workflows.

The page is a single
file that works offline.

###### `title`<sup>Required</sup> <a name="title" id="wdk-lib.WorkflowGraph.page.parameter.title"></a>

- *Type:* java.lang.String

Shown at the top of the page.

---

###### `graphs`<sup>Required</sup> <a name="graphs" id="wdk-lib.WorkflowGraph.page.parameter.graphs"></a>

- *Type:* java.util.List<<a href="#wdk-lib.WorkflowGraph">WorkflowGraph</a>>

The workflows to include.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.WorkflowGraph.property.edges">edges</a></code> | <code>java.util.List<<a href="#wdk-lib.GraphEdge">GraphEdge</a>></code> | *No description.* |
| <code><a href="#wdk-lib.WorkflowGraph.property.nodes">nodes</a></code> | <code>java.util.List<<a href="#wdk-lib.GraphNode">GraphNode</a>></code> | *No description.* |

---

##### `edges`<sup>Required</sup> <a name="edges" id="wdk-lib.WorkflowGraph.property.edges"></a>

```java
public java.util.List<GraphEdge> getEdges();
```

- *Type:* java.util.List<<a href="#wdk-lib.GraphEdge">GraphEdge</a>>

---

##### `nodes`<sup>Required</sup> <a name="nodes" id="wdk-lib.WorkflowGraph.property.nodes"></a>

```java
public java.util.List<GraphNode> getNodes();
```

- *Type:* java.util.List<<a href="#wdk-lib.GraphNode">GraphNode</a>>

---


### WorkflowValues <a name="WorkflowValues" id="wdk-lib.WorkflowValues"></a>

- *Implements:* <a href="#wdk-lib.IMappable">IMappable</a>

Represents the values associated with inputs of a workflow.

This class allows for the management and retrieval of input values that are part of a workflow,
facilitating tasks such as mapping inputs to their values, extracting file paths, and converting
inputs to serializable formats.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
import com.biobam.wdk.lib.WorkflowValues;
import com.biobam.wdk.lib.Input;
import com.biobam.wdk.lib.Constructs;
Construct root = Constructs.createRoot("root");
Input input1 = Input.string(root, "firstInput").withDefaultValue("defaultValue");
Input input2 = Input.file(root, "fileInput");
WorkflowValues workflowValues = WorkflowValues.create("MyTask").addInput(input1, "customValue").addInput(input2, new InputReference("/path/to/file"));
```


#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.WorkflowValues.addInput">addInput</a></code> | Associates a value with an input object. |
| <code><a href="#wdk-lib.WorkflowValues.toMap">toMap</a></code> | Converts the internal map of inputs to an object for easier serialization. |

---

##### `addInput` <a name="addInput" id="wdk-lib.WorkflowValues.addInput"></a>

```java
public WorkflowValues addInput(Input input, java.lang.Object value)
```

Associates a value with an input object.

###### `input`<sup>Required</sup> <a name="input" id="wdk-lib.WorkflowValues.addInput.parameter.input"></a>

- *Type:* <a href="#wdk-lib.Input">Input</a>

The input object to reference the value to.

---

###### `value`<sup>Required</sup> <a name="value" id="wdk-lib.WorkflowValues.addInput.parameter.value"></a>

- *Type:* java.lang.Object

The value to be associated with the input.

---

##### `toMap` <a name="toMap" id="wdk-lib.WorkflowValues.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Converts the internal map of inputs to an object for easier serialization.

Each input's value is mapped either directly or through its `toMap` method
if it is an instance of `InputReference`.

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.WorkflowValues.create">create</a></code> | Creates a new instance of WorkflowValues with an optional task name. |

---

##### `create` <a name="create" id="wdk-lib.WorkflowValues.create"></a>

```java
import com.biobam.wdk.lib.WorkflowValues;

WorkflowValues.create(StepConstruct scope)
```

Creates a new instance of WorkflowValues with an optional task name.

###### `scope`<sup>Required</sup> <a name="scope" id="wdk-lib.WorkflowValues.create.parameter.scope"></a>

- *Type:* <a href="#wdk-lib.StepConstruct">StepConstruct</a>

The scope where the values are applied.

This can be a workflow or a Tool.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.WorkflowValues.property.filePaths">filePaths</a></code> | <code>java.util.List<java.lang.String></code> | Retrieves the file paths for all inputs that are files. |
| <code><a href="#wdk-lib.WorkflowValues.property.inputs">inputs</a></code> | <code>java.util.Map<java.lang.String, java.lang.String OR java.lang.Number OR java.lang.Boolean OR java.util.List<java.lang.String> OR <a href="#wdk-lib.InputReference">InputReference</a> OR java.util.List<<a href="#wdk-lib.InputReference">InputReference</a>>></code> | Returns a map of input IDs to their associated values. |
| <code><a href="#wdk-lib.WorkflowValues.property.localInputReferences">localInputReferences</a></code> | <code>java.util.List<<a href="#wdk-lib.InputReference">InputReference</a>></code> | Retrieves all local InputReferences that have a path defined. |
| <code><a href="#wdk-lib.WorkflowValues.property.taskName">taskName</a></code> | <code>java.lang.String</code> | Retrieves the task name associated with these workflow values. |

---

##### `filePaths`<sup>Required</sup> <a name="filePaths" id="wdk-lib.WorkflowValues.property.filePaths"></a>

```java
public java.util.List<java.lang.String> getFilePaths();
```

- *Type:* java.util.List<java.lang.String>

Retrieves the file paths for all inputs that are files.

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.WorkflowValues.property.inputs"></a>

```java
public java.lang.Object getInputs();
```

- *Type:* java.util.Map<java.lang.String, java.lang.String OR java.lang.Number OR java.lang.Boolean OR java.util.List<java.lang.String> OR <a href="#wdk-lib.InputReference">InputReference</a> OR java.util.List<<a href="#wdk-lib.InputReference">InputReference</a>>>

Returns a map of input IDs to their associated values.

---

##### `localInputReferences`<sup>Required</sup> <a name="localInputReferences" id="wdk-lib.WorkflowValues.property.localInputReferences"></a>

```java
public java.util.List<InputReference> getLocalInputReferences();
```

- *Type:* java.util.List<<a href="#wdk-lib.InputReference">InputReference</a>>

Retrieves all local InputReferences that have a path defined.

---

##### `taskName`<sup>Required</sup> <a name="taskName" id="wdk-lib.WorkflowValues.property.taskName"></a>

```java
public java.lang.String getTaskName();
```

- *Type:* java.lang.String

Retrieves the task name associated with these workflow values.

---


## Protocols <a name="Protocols" id="Protocols"></a>

### IBashToolProps <a name="IBashToolProps" id="wdk-lib.IBashToolProps"></a>

- *Extends:* <a href="#wdk-lib.IToolProps">IToolProps</a>

- *Implemented By:* <a href="#wdk-lib.IBashToolProps">IBashToolProps</a>


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.IBashToolProps.property.metadata">metadata</a></code> | <code><a href="#wdk-lib.IToolMetadata">IToolMetadata</a></code> | *No description.* |
| <code><a href="#wdk-lib.IBashToolProps.property.inlineScript">inlineScript</a></code> | <code>java.lang.String</code> | The inline script content. |
| <code><a href="#wdk-lib.IBashToolProps.property.inlineScriptPath">inlineScriptPath</a></code> | <code>java.lang.String</code> | The path to the inline script file. |

---

##### `metadata`<sup>Optional</sup> <a name="metadata" id="wdk-lib.IBashToolProps.property.metadata"></a>

```java
public IToolMetadata getMetadata();
```

- *Type:* <a href="#wdk-lib.IToolMetadata">IToolMetadata</a>

---

##### `inlineScript`<sup>Optional</sup> <a name="inlineScript" id="wdk-lib.IBashToolProps.property.inlineScript"></a>

```java
public java.lang.String getInlineScript();
```

- *Type:* java.lang.String

The inline script content.

Provide either this or `inlineScriptPath`.

---

##### `inlineScriptPath`<sup>Optional</sup> <a name="inlineScriptPath" id="wdk-lib.IBashToolProps.property.inlineScriptPath"></a>

```java
public java.lang.String getInlineScriptPath();
```

- *Type:* java.lang.String

The path to the inline script file.

Provide either this or `inlineScript`.

---

### IConstruct <a name="IConstruct" id="wdk-lib.IConstruct"></a>

- *Extends:* software.constructs.IDependable

- *Implemented By:* <a href="#wdk-lib.IConstruct">IConstruct</a>

Represents a construct.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.IConstruct.property.node">node</a></code> | <code>software.constructs.Node</code> | The tree node. |

---

##### `node`<sup>Required</sup> <a name="node" id="wdk-lib.IConstruct.property.node"></a>

```java
public Node getNode();
```

- *Type:* software.constructs.Node

The tree node.

---

### IDependable <a name="IDependable" id="wdk-lib.IDependable"></a>

- *Implemented By:* <a href="#wdk-lib.IDependable">IDependable</a>

Trait marker for classes that can be depended upon.

The presence of this interface indicates that an object has
an `IDependable` implementation.

This interface can be used to take an (ordering) dependency on a set of
constructs. An ordering dependency implies that the resources represented by
those constructs are deployed before the resources depending ON them are
deployed.



### IExpressionTool <a name="IExpressionTool" id="wdk-lib.IExpressionTool"></a>

- *Implemented By:* <a href="#wdk-lib.IExpressionTool">IExpressionTool</a>



### IFirstOrNullExpressionToolProps <a name="IFirstOrNullExpressionToolProps" id="wdk-lib.IFirstOrNullExpressionToolProps"></a>

- *Implemented By:* <a href="#wdk-lib.IFirstOrNullExpressionToolProps">IFirstOrNullExpressionToolProps</a>

Properties for configuring the FirstOrNullExpressionTool.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.IFirstOrNullExpressionToolProps.property.inputId">inputId</a></code> | <code>java.lang.String</code> | The identifier for the array input parameter (defaults to 'items'). |
| <code><a href="#wdk-lib.IFirstOrNullExpressionToolProps.property.outputId">outputId</a></code> | <code>java.lang.String</code> | The identifier for the output parameter (defaults to 'first'). |

---

##### `inputId`<sup>Optional</sup> <a name="inputId" id="wdk-lib.IFirstOrNullExpressionToolProps.property.inputId"></a>

```java
public java.lang.String getInputId();
```

- *Type:* java.lang.String

The identifier for the array input parameter (defaults to 'items').

---

##### `outputId`<sup>Optional</sup> <a name="outputId" id="wdk-lib.IFirstOrNullExpressionToolProps.property.outputId"></a>

```java
public java.lang.String getOutputId();
```

- *Type:* java.lang.String

The identifier for the output parameter (defaults to 'first').

---

### ILinkable <a name="ILinkable" id="wdk-lib.ILinkable"></a>

- *Implemented By:* <a href="#wdk-lib.Input">Input</a>, <a href="#wdk-lib.LinkableConstruct">LinkableConstruct</a>, <a href="#wdk-lib.Output">Output</a>, <a href="#wdk-lib.ILinkable">ILinkable</a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ILinkable.linkTo">linkTo</a></code> | Link this linkable construct to another one. |
| <code><a href="#wdk-lib.ILinkable.pickValue">pickValue</a></code> | Set the PickValueMethod for this linkable if there are multiple sources linked to it. |

---

##### `linkTo` <a name="linkTo" id="wdk-lib.ILinkable.linkTo"></a>

```java
public ILinkable linkTo(ILinkable link)
```

Link this linkable construct to another one.

###### `link`<sup>Required</sup> <a name="link" id="wdk-lib.ILinkable.linkTo.parameter.link"></a>

- *Type:* <a href="#wdk-lib.ILinkable">ILinkable</a>

---

##### `pickValue` <a name="pickValue" id="wdk-lib.ILinkable.pickValue"></a>

```java
public ILinkable pickValue(PickValueMethod method)
```

Set the PickValueMethod for this linkable if there are multiple sources linked to it.

*Example*

```java
// Example automatically generated from non-compiling source. May contain errors.
myStepTool.input.linkTo(cdHit.clusterFile).linkTo(inputFasta).pickValue(PickValueMethod.getFIRST_NON_NULL());
```


###### `method`<sup>Required</sup> <a name="method" id="wdk-lib.ILinkable.pickValue.parameter.method"></a>

- *Type:* <a href="#wdk-lib.PickValueMethod">PickValueMethod</a>

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.ILinkable.property.idAsReference">idAsReference</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.ILinkable.property.linked">linked</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.ILinkable.property.links">links</a></code> | <code>java.util.List<<a href="#wdk-lib.ILinkable">ILinkable</a>></code> | *No description.* |
| <code><a href="#wdk-lib.ILinkable.property.multiLinked">multiLinked</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.ILinkable.property.referenced">referenced</a></code> | <code>java.lang.Boolean</code> | *No description.* |
| <code><a href="#wdk-lib.ILinkable.property.scope">scope</a></code> | <code><a href="#wdk-lib.Construct">Construct</a></code> | *No description.* |
| <code><a href="#wdk-lib.ILinkable.property.id">id</a></code> | <code>java.lang.String</code> | Access the identified of this construct. |

---

##### `idAsReference`<sup>Required</sup> <a name="idAsReference" id="wdk-lib.ILinkable.property.idAsReference"></a>

```java
public java.lang.String getIdAsReference();
```

- *Type:* java.lang.String

---

##### `linked`<sup>Required</sup> <a name="linked" id="wdk-lib.ILinkable.property.linked"></a>

```java
public java.lang.Boolean getLinked();
```

- *Type:* java.lang.Boolean

---

##### `links`<sup>Required</sup> <a name="links" id="wdk-lib.ILinkable.property.links"></a>

```java
public java.util.List<ILinkable> getLinks();
```

- *Type:* java.util.List<<a href="#wdk-lib.ILinkable">ILinkable</a>>

---

##### `multiLinked`<sup>Required</sup> <a name="multiLinked" id="wdk-lib.ILinkable.property.multiLinked"></a>

```java
public java.lang.Boolean getMultiLinked();
```

- *Type:* java.lang.Boolean

---

##### `referenced`<sup>Required</sup> <a name="referenced" id="wdk-lib.ILinkable.property.referenced"></a>

```java
public java.lang.Boolean getReferenced();
```

- *Type:* java.lang.Boolean

---

##### `scope`<sup>Optional</sup> <a name="scope" id="wdk-lib.ILinkable.property.scope"></a>

```java
public Construct getScope();
```

- *Type:* <a href="#wdk-lib.Construct">Construct</a>

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.ILinkable.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Access the identified of this construct.

---

### IMappable <a name="IMappable" id="wdk-lib.IMappable"></a>

- *Implemented By:* <a href="#wdk-lib.BashTool">BashTool</a>, <a href="#wdk-lib.CheckFileNameTool">CheckFileNameTool</a>, <a href="#wdk-lib.CloudService">CloudService</a>, <a href="#wdk-lib.CwlStep">CwlStep</a>, <a href="#wdk-lib.ExpressionTool">ExpressionTool</a>, <a href="#wdk-lib.FirstOrNullExpressionTool">FirstOrNullExpressionTool</a>, <a href="#wdk-lib.InputReference">InputReference</a>, <a href="#wdk-lib.Output">Output</a>, <a href="#wdk-lib.OutputReference">OutputReference</a>, <a href="#wdk-lib.RenameExpressionTool">RenameExpressionTool</a>, <a href="#wdk-lib.Tool">Tool</a>, <a href="#wdk-lib.ToolOutputs">ToolOutputs</a>, <a href="#wdk-lib.Workflow">Workflow</a>, <a href="#wdk-lib.WorkflowValues">WorkflowValues</a>, <a href="#wdk-lib.IMappable">IMappable</a>

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.IMappable.toMap">toMap</a></code> | Convert the object to a map representation following the CWL specification. |

---

##### `toMap` <a name="toMap" id="wdk-lib.IMappable.toMap"></a>

```java
public java.util.Map<java.lang.String, java.lang.Object> toMap()
```

Convert the object to a map representation following the CWL specification.


### IRenameExpressionToolProps <a name="IRenameExpressionToolProps" id="wdk-lib.IRenameExpressionToolProps"></a>

- *Extends:* <a href="#wdk-lib.IToolProps">IToolProps</a>

- *Implemented By:* <a href="#wdk-lib.IRenameExpressionToolProps">IRenameExpressionToolProps</a>


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.IRenameExpressionToolProps.property.metadata">metadata</a></code> | <code><a href="#wdk-lib.IToolMetadata">IToolMetadata</a></code> | *No description.* |
| <code><a href="#wdk-lib.IRenameExpressionToolProps.property.inFilePropId">inFilePropId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.IRenameExpressionToolProps.property.newNamePropId">newNamePropId</a></code> | <code>java.lang.String</code> | *No description.* |
| <code><a href="#wdk-lib.IRenameExpressionToolProps.property.outFilePropId">outFilePropId</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `metadata`<sup>Optional</sup> <a name="metadata" id="wdk-lib.IRenameExpressionToolProps.property.metadata"></a>

```java
public IToolMetadata getMetadata();
```

- *Type:* <a href="#wdk-lib.IToolMetadata">IToolMetadata</a>

---

##### `inFilePropId`<sup>Optional</sup> <a name="inFilePropId" id="wdk-lib.IRenameExpressionToolProps.property.inFilePropId"></a>

```java
public java.lang.String getInFilePropId();
```

- *Type:* java.lang.String

---

##### `newNamePropId`<sup>Optional</sup> <a name="newNamePropId" id="wdk-lib.IRenameExpressionToolProps.property.newNamePropId"></a>

```java
public java.lang.String getNewNamePropId();
```

- *Type:* java.lang.String

---

##### `outFilePropId`<sup>Optional</sup> <a name="outFilePropId" id="wdk-lib.IRenameExpressionToolProps.property.outFilePropId"></a>

```java
public java.lang.String getOutFilePropId();
```

- *Type:* java.lang.String

---

### IStep <a name="IStep" id="wdk-lib.IStep"></a>

- *Implemented By:* <a href="#wdk-lib.BashTool">BashTool</a>, <a href="#wdk-lib.CheckFileNameTool">CheckFileNameTool</a>, <a href="#wdk-lib.CloudService">CloudService</a>, <a href="#wdk-lib.CwlStep">CwlStep</a>, <a href="#wdk-lib.ExpressionTool">ExpressionTool</a>, <a href="#wdk-lib.FirstOrNullExpressionTool">FirstOrNullExpressionTool</a>, <a href="#wdk-lib.RenameExpressionTool">RenameExpressionTool</a>, <a href="#wdk-lib.StepConstruct">StepConstruct</a>, <a href="#wdk-lib.Tool">Tool</a>, <a href="#wdk-lib.Workflow">Workflow</a>, <a href="#wdk-lib.IStep">IStep</a>

Represents a step in a workflow.

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.IStep.hasSteps">hasSteps</a></code> | Whether the step has sub steps like in case of a workflow step. |
| <code><a href="#wdk-lib.IStep.serialize">serialize</a></code> | Serialize the step to a directory. |

---

##### `hasSteps` <a name="hasSteps" id="wdk-lib.IStep.hasSteps"></a>

```java
public java.lang.Boolean hasSteps()
```

Whether the step has sub steps like in case of a workflow step.

##### `serialize` <a name="serialize" id="wdk-lib.IStep.serialize"></a>

```java
public SynthFiles serialize(java.lang.String dirPath)
```

Serialize the step to a directory.

If the step has substeps, they will be serialized recursively.

###### `dirPath`<sup>Required</sup> <a name="dirPath" id="wdk-lib.IStep.serialize.parameter.dirPath"></a>

- *Type:* java.lang.String

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.IStep.property.inputs">inputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | All inputs of the step. |
| <code><a href="#wdk-lib.IStep.property.linkedInputs">linkedInputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Input">Input</a>></code> | Inputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.IStep.property.linkedOutputs">linkedOutputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | Outputs of the step that are actually being used (linked) in parent workflow. |
| <code><a href="#wdk-lib.IStep.property.outputs">outputs</a></code> | <code>java.util.List<<a href="#wdk-lib.Output">Output</a>></code> | All outputs of the step. |
| <code><a href="#wdk-lib.IStep.property.steps">steps</a></code> | <code>java.util.List<<a href="#wdk-lib.IStep">IStep</a>></code> | All steps nested within this step. |
| <code><a href="#wdk-lib.IStep.property.conditional">conditional</a></code> | <code><a href="#wdk-lib.Conditional">Conditional</a></code> | Get the conditional object if the step is a scatter step. |
| <code><a href="#wdk-lib.IStep.property.scatter">scatter</a></code> | <code><a href="#wdk-lib.Scatter">Scatter</a></code> | Get the scatter object if the step is a scatter step. |
| <code><a href="#wdk-lib.IStep.property.stepInputsValueFrom">stepInputsValueFrom</a></code> | <code><a href="#wdk-lib.StepInputsValue">StepInputsValue</a></code> | Get the stepValueFrom object if the step is a stepValueFrom step. |
| <code><a href="#wdk-lib.IStep.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The name of the step file. |
| <code><a href="#wdk-lib.IStep.property.id">id</a></code> | <code>java.lang.String</code> | Unique identifier for the step in the workflow. |

---

##### `inputs`<sup>Required</sup> <a name="inputs" id="wdk-lib.IStep.property.inputs"></a>

```java
public java.util.List<Input> getInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

All inputs of the step.

---

##### `linkedInputs`<sup>Required</sup> <a name="linkedInputs" id="wdk-lib.IStep.property.linkedInputs"></a>

```java
public java.util.List<Input> getLinkedInputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Input">Input</a>>

Inputs of the step that are actually being used (linked) in parent workflow.

---

##### `linkedOutputs`<sup>Required</sup> <a name="linkedOutputs" id="wdk-lib.IStep.property.linkedOutputs"></a>

```java
public java.util.List<Output> getLinkedOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

Outputs of the step that are actually being used (linked) in parent workflow.

---

##### `outputs`<sup>Required</sup> <a name="outputs" id="wdk-lib.IStep.property.outputs"></a>

```java
public java.util.List<Output> getOutputs();
```

- *Type:* java.util.List<<a href="#wdk-lib.Output">Output</a>>

All outputs of the step.

---

##### `steps`<sup>Required</sup> <a name="steps" id="wdk-lib.IStep.property.steps"></a>

```java
public java.util.List<IStep> getSteps();
```

- *Type:* java.util.List<<a href="#wdk-lib.IStep">IStep</a>>

All steps nested within this step.

---

##### `conditional`<sup>Optional</sup> <a name="conditional" id="wdk-lib.IStep.property.conditional"></a>

```java
public Conditional getConditional();
```

- *Type:* <a href="#wdk-lib.Conditional">Conditional</a>

Get the conditional object if the step is a scatter step.

---

##### `scatter`<sup>Optional</sup> <a name="scatter" id="wdk-lib.IStep.property.scatter"></a>

```java
public Scatter getScatter();
```

- *Type:* <a href="#wdk-lib.Scatter">Scatter</a>

Get the scatter object if the step is a scatter step.

---

##### `stepInputsValueFrom`<sup>Optional</sup> <a name="stepInputsValueFrom" id="wdk-lib.IStep.property.stepInputsValueFrom"></a>

```java
public StepInputsValue getStepInputsValueFrom();
```

- *Type:* <a href="#wdk-lib.StepInputsValue">StepInputsValue</a>

Get the stepValueFrom object if the step is a stepValueFrom step.

---

##### `fileName`<sup>Required</sup> <a name="fileName" id="wdk-lib.IStep.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The name of the step file.

It defaults to the `step id` + '.cwl'. It can be set using the metadata.fileName property.

---

##### `id`<sup>Required</sup> <a name="id" id="wdk-lib.IStep.property.id"></a>

```java
public java.lang.String getId();
```

- *Type:* java.lang.String

Unique identifier for the step in the workflow.

---

### ITool <a name="ITool" id="wdk-lib.ITool"></a>

- *Implemented By:* <a href="#wdk-lib.ITool">ITool</a>



### IToolMetadata <a name="IToolMetadata" id="wdk-lib.IToolMetadata"></a>

- *Implemented By:* <a href="#wdk-lib.IToolMetadata">IToolMetadata</a>

Metadata that needs to be passed as a parameter from the instantiating workflow in some cases.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.IToolMetadata.property.fileName">fileName</a></code> | <code>java.lang.String</code> | The file name used when exporting a tool and referencing in a workflow. |
| <code><a href="#wdk-lib.IToolMetadata.property.label">label</a></code> | <code>java.lang.String</code> | Allow to customize the label in a tool. |

---

##### `fileName`<sup>Optional</sup> <a name="fileName" id="wdk-lib.IToolMetadata.property.fileName"></a>

```java
public java.lang.String getFileName();
```

- *Type:* java.lang.String

The file name used when exporting a tool and referencing in a workflow.

Default is the id + '.cwl'.

---

##### `label`<sup>Optional</sup> <a name="label" id="wdk-lib.IToolMetadata.property.label"></a>

```java
public java.lang.String getLabel();
```

- *Type:* java.lang.String

Allow to customize the label in a tool.

---

### IToolProps <a name="IToolProps" id="wdk-lib.IToolProps"></a>

- *Implemented By:* <a href="#wdk-lib.IBashToolProps">IBashToolProps</a>, <a href="#wdk-lib.IRenameExpressionToolProps">IRenameExpressionToolProps</a>, <a href="#wdk-lib.IToolProps">IToolProps</a>


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.IToolProps.property.metadata">metadata</a></code> | <code><a href="#wdk-lib.IToolMetadata">IToolMetadata</a></code> | *No description.* |

---

##### `metadata`<sup>Optional</sup> <a name="metadata" id="wdk-lib.IToolProps.property.metadata"></a>

```java
public IToolMetadata getMetadata();
```

- *Type:* <a href="#wdk-lib.IToolMetadata">IToolMetadata</a>

---

### IValidation <a name="IValidation" id="wdk-lib.IValidation"></a>

- *Implemented By:* <a href="#wdk-lib.IValidation">IValidation</a>

Implement this interface in order for the construct to be able to validate itself.

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.IValidation.validate">validate</a></code> | Validate the current construct. |

---

##### `validate` <a name="validate" id="wdk-lib.IValidation.validate"></a>

```java
public java.util.List<java.lang.String> validate()
```

Validate the current construct.

This method can be implemented by derived constructs in order to perform
validation logic. It is called on all constructs before synthesis.


### IWorkflow <a name="IWorkflow" id="wdk-lib.IWorkflow"></a>

- *Implemented By:* <a href="#wdk-lib.CloudService">CloudService</a>, <a href="#wdk-lib.Workflow">Workflow</a>, <a href="#wdk-lib.IWorkflow">IWorkflow</a>



### IWorkflowProps <a name="IWorkflowProps" id="wdk-lib.IWorkflowProps"></a>

- *Implemented By:* <a href="#wdk-lib.IWorkflowProps">IWorkflowProps</a>


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#wdk-lib.IWorkflowProps.property.cwlVersion">cwlVersion</a></code> | <code>java.lang.String</code> | *No description.* |

---

##### `cwlVersion`<sup>Optional</sup> <a name="cwlVersion" id="wdk-lib.IWorkflowProps.property.cwlVersion"></a>

```java
public java.lang.String getCwlVersion();
```

- *Type:* java.lang.String

---

## Enums <a name="Enums" id="Enums"></a>

### ConstructOrder <a name="ConstructOrder" id="wdk-lib.ConstructOrder"></a>

In what order to return constructs.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ConstructOrder.PREORDER">PREORDER</a></code> | Depth-first, pre-order. |
| <code><a href="#wdk-lib.ConstructOrder.POSTORDER">POSTORDER</a></code> | Depth-first, post-order (leaf nodes first). |

---

##### `PREORDER` <a name="PREORDER" id="wdk-lib.ConstructOrder.PREORDER"></a>

Depth-first, pre-order.

---


##### `POSTORDER` <a name="POSTORDER" id="wdk-lib.ConstructOrder.POSTORDER"></a>

Depth-first, post-order (leaf nodes first).

---


### GraphNodeKind <a name="GraphNodeKind" id="wdk-lib.GraphNodeKind"></a>

What a node of a workflow graph stands for.

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.GraphNodeKind.INPUT">INPUT</a></code> | An input parameter of a workflow. |
| <code><a href="#wdk-lib.GraphNodeKind.OUTPUT">OUTPUT</a></code> | An output parameter of a workflow. |
| <code><a href="#wdk-lib.GraphNodeKind.PARAMETERS">PARAMETERS</a></code> | Several scalar workflow inputs shown as one node, see `collapseParameters`. |
| <code><a href="#wdk-lib.GraphNodeKind.TOOL">TOOL</a></code> | A CommandLineTool step. |
| <code><a href="#wdk-lib.GraphNodeKind.EXPRESSION_TOOL">EXPRESSION_TOOL</a></code> | An ExpressionTool step. |
| <code><a href="#wdk-lib.GraphNodeKind.WORKFLOW">WORKFLOW</a></code> | A sub-workflow step, drawn as a group holding its own nodes. |

---

##### `INPUT` <a name="INPUT" id="wdk-lib.GraphNodeKind.INPUT"></a>

An input parameter of a workflow.

---


##### `OUTPUT` <a name="OUTPUT" id="wdk-lib.GraphNodeKind.OUTPUT"></a>

An output parameter of a workflow.

---


##### `PARAMETERS` <a name="PARAMETERS" id="wdk-lib.GraphNodeKind.PARAMETERS"></a>

Several scalar workflow inputs shown as one node, see `collapseParameters`.

---


##### `TOOL` <a name="TOOL" id="wdk-lib.GraphNodeKind.TOOL"></a>

A CommandLineTool step.

---


##### `EXPRESSION_TOOL` <a name="EXPRESSION_TOOL" id="wdk-lib.GraphNodeKind.EXPRESSION_TOOL"></a>

An ExpressionTool step.

---


##### `WORKFLOW` <a name="WORKFLOW" id="wdk-lib.GraphNodeKind.WORKFLOW"></a>

A sub-workflow step, drawn as a group holding its own nodes.

---


### PickValueMethod <a name="PickValueMethod" id="wdk-lib.PickValueMethod"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.PickValueMethod.FIRST_NON_NULL">FIRST_NON_NULL</a></code> | For the first level of a list input, pick the first non-null element. |
| <code><a href="#wdk-lib.PickValueMethod.THE_ONLY_NON_NULL">THE_ONLY_NON_NULL</a></code> | For the first level of a list input, pick the single non-null element. |
| <code><a href="#wdk-lib.PickValueMethod.ALL_NON_NULL">ALL_NON_NULL</a></code> | For the first level of a list input, pick all non-null values. |

---

##### `FIRST_NON_NULL` <a name="FIRST_NON_NULL" id="wdk-lib.PickValueMethod.FIRST_NON_NULL"></a>

For the first level of a list input, pick the first non-null element.

The result is a scalar. It is an error if there is no non-null element.
Examples:

* [null, x, null, y] -> x
* [null, [null], null, y] -> [null]
* [null, null, null] -> Runtime Error

Intended use case: If-else pattern where the value comes either from a conditional step or from a default or fallback value. The conditional step(s) should be placed first in the list.

---


##### `THE_ONLY_NON_NULL` <a name="THE_ONLY_NON_NULL" id="wdk-lib.PickValueMethod.THE_ONLY_NON_NULL"></a>

For the first level of a list input, pick the single non-null element.

The result is a scalar. It is an error if there is more than one non-null element.
Examples:

* [null, x, null] -> x
* [null, x, null, y] -> Runtime Error
* [null, [null], null] -> [null]
* [null, null, null] -> Runtime Error

Intended use case: Switch type patterns where developer considers more than one active code path as a workflow error (possibly indicating an error in writing when condition expressions).

---


##### `ALL_NON_NULL` <a name="ALL_NON_NULL" id="wdk-lib.PickValueMethod.ALL_NON_NULL"></a>

For the first level of a list input, pick all non-null values.

The result is a list, which may be empty.
Examples:

* [null, x, null] -> [x]
* [x, null, y] -> [x, y]
* [null, [x], [null]] -> [[x], [null]]
* [null, null, null] -> []

Intended use case: It is valid to have more than one source, but sources are conditional, so null sources (from skipped steps) should be filtered out.

---


### StepClass <a name="StepClass" id="wdk-lib.StepClass"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.StepClass.COMMAND_LINE_TOOL">COMMAND_LINE_TOOL</a></code> | *No description.* |
| <code><a href="#wdk-lib.StepClass.EXPRESSION_TOOL">EXPRESSION_TOOL</a></code> | *No description.* |
| <code><a href="#wdk-lib.StepClass.WORKFLOW">WORKFLOW</a></code> | *No description.* |
| <code><a href="#wdk-lib.StepClass.UNDEFINED">UNDEFINED</a></code> | *No description.* |

---

##### `COMMAND_LINE_TOOL` <a name="COMMAND_LINE_TOOL" id="wdk-lib.StepClass.COMMAND_LINE_TOOL"></a>

---


##### `EXPRESSION_TOOL` <a name="EXPRESSION_TOOL" id="wdk-lib.StepClass.EXPRESSION_TOOL"></a>

---


##### `WORKFLOW` <a name="WORKFLOW" id="wdk-lib.StepClass.WORKFLOW"></a>

---


##### `UNDEFINED` <a name="UNDEFINED" id="wdk-lib.StepClass.UNDEFINED"></a>

---


### ToolRequirementType <a name="ToolRequirementType" id="wdk-lib.ToolRequirementType"></a>

#### Members <a name="Members" id="Members"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#wdk-lib.ToolRequirementType.INITIAL_WORK_DIR">INITIAL_WORK_DIR</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.INLINE_JAVASCRIPT">INLINE_JAVASCRIPT</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.SUBWORKFLOW_FEATURE">SUBWORKFLOW_FEATURE</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.NETWORK_ACCESS">NETWORK_ACCESS</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.DOCKER">DOCKER</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.ENV_VAR">ENV_VAR</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.STEP_INPUT_EXPRESSION">STEP_INPUT_EXPRESSION</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.RESOURCE_REQUIREMENT">RESOURCE_REQUIREMENT</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.SCATTER_FEATURE">SCATTER_FEATURE</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.MULTIPLE_INPUT_FEATURE">MULTIPLE_INPUT_FEATURE</a></code> | *No description.* |
| <code><a href="#wdk-lib.ToolRequirementType.CUDA_REQUIREMENT">CUDA_REQUIREMENT</a></code> | *No description.* |

---

##### `INITIAL_WORK_DIR` <a name="INITIAL_WORK_DIR" id="wdk-lib.ToolRequirementType.INITIAL_WORK_DIR"></a>

---


##### `INLINE_JAVASCRIPT` <a name="INLINE_JAVASCRIPT" id="wdk-lib.ToolRequirementType.INLINE_JAVASCRIPT"></a>

---


##### `SUBWORKFLOW_FEATURE` <a name="SUBWORKFLOW_FEATURE" id="wdk-lib.ToolRequirementType.SUBWORKFLOW_FEATURE"></a>

---


##### `NETWORK_ACCESS` <a name="NETWORK_ACCESS" id="wdk-lib.ToolRequirementType.NETWORK_ACCESS"></a>

---


##### `DOCKER` <a name="DOCKER" id="wdk-lib.ToolRequirementType.DOCKER"></a>

---


##### `ENV_VAR` <a name="ENV_VAR" id="wdk-lib.ToolRequirementType.ENV_VAR"></a>

---


##### `STEP_INPUT_EXPRESSION` <a name="STEP_INPUT_EXPRESSION" id="wdk-lib.ToolRequirementType.STEP_INPUT_EXPRESSION"></a>

---


##### `RESOURCE_REQUIREMENT` <a name="RESOURCE_REQUIREMENT" id="wdk-lib.ToolRequirementType.RESOURCE_REQUIREMENT"></a>

---


##### `SCATTER_FEATURE` <a name="SCATTER_FEATURE" id="wdk-lib.ToolRequirementType.SCATTER_FEATURE"></a>

---


##### `MULTIPLE_INPUT_FEATURE` <a name="MULTIPLE_INPUT_FEATURE" id="wdk-lib.ToolRequirementType.MULTIPLE_INPUT_FEATURE"></a>

---


##### `CUDA_REQUIREMENT` <a name="CUDA_REQUIREMENT" id="wdk-lib.ToolRequirementType.CUDA_REQUIREMENT"></a>

---

