import * as cwl from 'cwl-ts-auto';
import { Construct } from './ConstructCompat';
import { ILinkable, InputType, InputTypeArray } from './ILinkable';

export enum PickValueMethod {
  /**
   * For the first level of a list input, pick the first non-null element. The result is a scalar. It is an error if there is no non-null element.
   * Examples:
      - [null, x, null, y] -> x
      - [null, [null], null, y] -> [null]
      - [null, null, null] -> Runtime Error

      Intended use case: If-else pattern where the value comes either from a conditional step or from a default or fallback value. The conditional step(s) should be placed first in the list.
   */
  FIRST_NON_NULL = cwl.PickValueMethod.FIRST_NON_NULL,
  /**
   * For the first level of a list input, pick the single non-null element. The result is a scalar. It is an error if there is more than one non-null element.
   * Examples:
    - [null, x, null] -> x
    - [null, x, null, y] -> Runtime Error
    - [null, [null], null] -> [null]
    - [null, null, null] -> Runtime Error

    Intended use case: Switch type patterns where developer considers more than one active code path as a workflow error (possibly indicating an error in writing when condition expressions).
   */
  THE_ONLY_NON_NULL = cwl.PickValueMethod.THE_ONLY_NON_NULL,
  /**
   * For the first level of a list input, pick all non-null values. The result is a list, which may be empty.
   * Examples:
    - [null, x, null] -> [x]
    - [x, null, y] -> [x, y]
    - [null, [x], [null]] -> [[x], [null]]
    - [null, null, null] -> []

    Intended use case: It is valid to have more than one source, but sources are conditional, so null sources (from skipped steps) should be filtered out.
   */
  ALL_NON_NULL = cwl.PickValueMethod.ALL_NON_NULL,
}


export abstract class LinkableConstruct extends Construct implements ILinkable {
  private _links: ILinkable[] = [];
  private referencedIn: ILinkable[] = [];
  private _pickValueMethod: PickValueMethod | undefined;

  constructor(scope: Construct, id: string) {
    super(scope, id);
  }

  /**
   * Get the parent construct scope.
   * @returns the parent construct or undefined if this is the root
   */
  public get scope(): Construct | undefined {
    return this.node.scope as Construct | undefined;
  }

  /**
   * Explicitly declare id getter/setter to satisfy interface requirements for JSII
   */
  public get id(): string {
    return super.id;
  }

  public set id(newID: string) {
    super.id = newID;
  }

  /**
   * @internal
   */
  abstract _toCwlObject(): any;

  /**
   * @internal
   */
  abstract _createMatchingScopeUpper(targetScope: Construct): ILinkable;

  /**
   * @internal
   */
  abstract get _type(): InputType | InputTypeArray;

  public get idAsReference(): string {
    return this.id;
    // throw new Error('Method not implemented.');
  }

  public linkTo(linkInput: ILinkable): ILinkable {
    // if (linkInput.type != this.type) {
    //   throw new Error('Link type mismatch between ' + this.id + '(' + this.type + ') and ' + linkInput.id + '(' + linkInput.type + ')');
    // }
    this._links.push(linkInput);
    linkInput._addReferencedIn(this);
    // Also record the link in the construct tree, so that tools reading
    // `node.dependencies` (graphs, diagram plugins) see the data flow.
    if (Construct.isConstruct(linkInput)) {
      this.node.addDependency(linkInput);
    }
    return this;
  }

  public pickValue(method: PickValueMethod): ILinkable {
    this._pickValueMethod = method;
    return this;
  }

  public get pickValueMethod(): PickValueMethod | undefined {
    return this._pickValueMethod;
  }

  get links(): ILinkable[] {
    return this._links;
  }

  public get linked(): boolean {
    return this._links.length > 0;
  }

  public get multiLinked(): boolean {
    return this._links.length > 1;
  }

  /**
   * @internal
   * @param link
   */
  public _addReferencedIn(link: ILinkable): void {
    this.referencedIn.push(link);
  }

  public get referenced(): boolean {
    return this.referencedIn.length > 0;
  }
}
