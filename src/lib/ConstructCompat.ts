import { Construct as AWSConstruct } from 'constructs';

/**
 * Compatibility layer for wdk-lib Construct class
 * This extends the AWS Constructs library while maintaining backward compatibility
 * with the existing wdk-lib API
 */
export class Construct extends AWSConstruct {

  /**
   * Returns `base` if no direct child of `scope` uses it, either as construct id
   * or as (renamed) wdk id; otherwise the first free `base_2`, `base_3`, ...
   * Keeps generated ids deterministic while avoiding the duplicate-id error of
   * the constructs library.
   * @internal
   */
  public static _uniqueChildId(scope: AWSConstruct, base: string, kind?: any): string {
    // Only siblings of the same kind clash in the generated CWL: an input and
    // an output may share an id.
    const siblings = scope.node.children.filter(child => kind === undefined || child instanceof kind);
    const taken = (candidate: string) => siblings.some(
      child => child.node.id === candidate || (child as any).id === candidate);
    let id = base;
    for (let n = 2; taken(id); n++) {
      id = `${base}_${n}`;
    }
    return id;
  }

  /**
   * Construct tree id for a parameter called `id`. CWL keeps inputs and outputs
   * in separate namespaces, the construct tree has a single one, so when a
   * sibling of another kind already uses the id the tree id gets a suffix.
   * Two siblings of the same kind still raise the duplicate-id error.
   * @internal
   */
  public static _parameterNodeId(scope: AWSConstruct | undefined, id: string, kind: any, suffix: string): string {
    const clash = scope?.node?.tryFindChild(id);
    return clash && !(clash instanceof kind) ? `${id}-${suffix}` : id;
  }

  private _metadata: { [key: string]: any };
  private _renamedId?: string;

  // Overloaded constructors for backward compatibility
  constructor(id: string);
  constructor(scope: Construct, id: string);
  constructor(scopeOrId: Construct | string, id?: string) {
    if (typeof scopeOrId === 'string') {
      // When only the `id` is provided, set `scope` as undefined
      super(undefined as any, scopeOrId);
    } else {
      // When both `scope` and `id` are provided
      super(scopeOrId, id!);
    }
    this._metadata = {};
  }

  /**
   * Add a node to this construct
   * @internal
   * @param _node
   */
  public _addNode(_node: Construct) {
    // This is handled automatically by the AWS Constructs library
    // We keep this method for backward compatibility but it's a no-op
  }

  /**
   * Find all nodes of a certain type
   * @internal
   * @param type
   * @returns
   */
  public _nodesOf(type: any): Construct[] {
    return this.node.children.filter(child => child instanceof type) as Construct[];
  }

  /**
   * Find the first node of a certain type
   * @internal
   * @param type
   * @returns
   */
  public _nodeOf(type: any): Construct | undefined {
    return this.node.children.find(child => child instanceof type) as Construct | undefined;
  }

  /**
   * Return a direct child by id, or undefined
   * @internal
   * @param id Identifier of direct child
   * @returns the child if found, or undefined
   */
  public _tryFindChild(id: string): Construct | undefined {
    return this.node.children.find(child => (child as any).id === id) as Construct | undefined;
  }

  /**
   * The scope in which this construct is defined.
   */
  public get scope(): Construct | undefined {
    return this.node.scope as Construct | undefined;
  }

  /**
   * Unique identifier for the construct in it's scope.
   * This is the id used in the generated CWL. It matches `node.id` unless the
   * construct was renamed.
   */
  public get id() {
    return this._renamedId ?? this.node.id;
  }

  /**
   * set or update the id of this construct
   * The construct tree id (`node.id`, and so `path`) is immutable in the AWS
   * Constructs library, so the new id only changes the wdk id: the one used in
   * the generated CWL and when looking up children by id.
   */
  public set id(newID: string) {
    this._renamedId = newID;
  }

  /**
   * Add metadata to this construct
   * @param key The key of the metadata
   * @param value The value of the metadata
   */
  public addMetadata(key: string, value: any): void {
    this._metadata[key] = value;
    // Also add to AWS Constructs metadata system for better integration
    this.node.addMetadata('wdk-lib', { [key]: value });
  }

  /**
   * Get metadata for this construct
   * @returns An object containing all metadata entries
   */
  public get metadata(): { [key: string]: any } {
    return this._metadata;
  }

  /**
   * Traverses the construct tree and returns an array of nodes that have the given metadata key-value pair.
   * If value is not provided, returns all constructs that have the specified metadata key.
   * @param key The metadata key to match.
   * @param value The metadata value to match (optional).
   * @returns An array of constructs with matching metadata.
   */
  findNodesWithMetadata(key: string, value?: any): Construct[] {
    const matches: Construct[] = [];
    if (value === undefined) {
      if (this._metadata?.[key] !== undefined) {
        matches.push(this);
      }
    } else {
      if (this._metadata?.[key] === value) {
        matches.push(this);
      }
    }
    for (const child of this.node.children) {
      if (child instanceof Construct) {
        matches.push(...child.findNodesWithMetadata(key, value));
      }
    }
    return matches;
  }

  /**
   * Get all direct children of this construct
   * @returns Array of direct child constructs
   */
  get children(): Construct[] {
    return this.node.children as Construct[];
  }

  /**
   * Get the root of the construct tree
   * @returns The root construct
   */
  get root(): Construct {
    return this.node.root as Construct;
  }

  /**
   * Get the path of this construct in the tree
   * @returns The path of this construct
   */
  get path(): string {
    return this.node.path;
  }

  /**
   * Get the unique address of this construct
   * @returns The unique address
   */
  get uniqueId(): string {
    return (this.node as any).uniqueId;
  }
}