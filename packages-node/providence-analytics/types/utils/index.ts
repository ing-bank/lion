/**
 * The AST node shape the traversal works with, shared by every parser this package can use.
 *
 * `AstService.getAst` returns oxc's ESTree for each shipped analyzer and babel's AST behind
 * `--fallback-to-babel`; the traversal only ever reads `type` plus the child fields its visitors
 * add, and narrows through casts. Keeping the node structural - instead of one parser's node union -
 * is what lets the parser itself be an optional runtime dependency, and keeps our shipped
 * declarations free of a parser's typings.
 */
export type AstNode = {
  type: string;
  start?: number | null;
  end?: number | null;
  span?: { start: number; end: number };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [childNode: string]: any;
};
/**
 * What an identifier resolves to, as reported by `oxc-walker`'s `ScopeTracker.getDeclaration()`.
 * Kept structural (not imported from `oxc-walker` itself) for the same reason `AstNode` is: it
 * keeps the parser/walker an implementation detail instead of baking its types into our own
 * shipped declarations.
 * @see https://github.com/oxc-project/oxc-walker#scopetracker
 */
export type OxcDeclaration = {
  type:
    | 'Variable'
    | 'Import'
    | 'Function'
    | 'FunctionParam'
    | 'FunctionArguments'
    | 'CatchParam'
    // Plain name bindings the tracker doesn't further categorize, e.g. a `ClassDeclaration`'s own
    // name (`class Q {}` -> `Q` resolves with this type, not `'Variable'`).
    | 'Identifier';
  /** The identifier/specifier node itself (e.g. the `Identifier` of a `const x`, or the
   * `ImportSpecifier` for an import binding - NOT the enclosing statement). */
  node: AstNode;
  scope: string;
  /** Set when `type` is `'Variable'`: the enclosing `VariableDeclaration` (may declare siblings). */
  variableNode?: AstNode;
  /** Set when `type` is `'Import'`: the enclosing `ImportDeclaration`, for `.source`. */
  importNode?: AstNode;
};

export type OxcScope = {
  getBinding: (identifierName: string) => OxcDeclaration | null;
};

export type OxcPath = {
  node: AstNode;
  parent: AstNode;
  stop: () => void;
  scope: OxcScope;
  parentPath: OxcPath | null | undefined;
  get: (id: string) => OxcPath | undefined;
  type: string;
  traverse: (visitor: OxcVisitor) => void;
};

type OxcVisitorFn = (oxcPath: OxcPath) => void;
export type OxcVisitor = {
  [key: string]: OxcVisitorFn | { enter?: OxcVisitorFn; leave?: OxcVisitorFn };
};

/**
 * The subset of a `@web/dev-server` config that `miniDevServer` supports. `watch` is accepted for
 * compatibility and ignored.
 */
export type MiniDevServerMiddleware = (
  ctx: { url: string; type?: string; body?: unknown },
  next: () => Promise<unknown>,
) => Promise<unknown> | undefined;

export type MiniDevServerConfig = {
  /** Directory the server serves files from */
  rootDir: string;
  /** File served for '/' - wds calls this the app index */
  appIndex?: string;
  /** Rewrite bare module specifiers so the browser can load them (wds: nodeResolve) */
  nodeResolve?: boolean;
  /** Where to look for packages, used together with nodeResolve */
  moduleDirs?: string;
  middleware?: MiniDevServerMiddleware[];
  /** Open the served url in the default browser */
  open?: boolean;
  port?: number;
  hostname?: string;
  /** Legacy alias of hostname */
  host?: string;
  /** Accepted for compatibility with wds, this server does not watch */
  watch?: boolean;
};

/** @see miniDevServer in src/program/utils/mini-dev-server.js */
export type MiniDevServer = {
  config: MiniDevServerConfig;
  /** The node http server */
  server: import('http').Server;
  /** `http://<hostname>:<port>`, set once started */
  url: string;
  start: () => Promise<MiniDevServer>;
  stop: () => Promise<void>;
};
