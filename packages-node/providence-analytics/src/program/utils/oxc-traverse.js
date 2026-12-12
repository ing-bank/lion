import { walk, ScopeTracker } from 'oxc-walker';

/**
 * @deprecated Thin Babel-shaped facade kept for the existing call sites in this package
 * (find-imports, find-exports, find-classes, find-customelements, match-imports,
 * match-subclasses, track-down-identifier, get-source-code-fragment-of-declaration). New code
 * should use `oxc-walker` (`walk`, `ScopeTracker`) directly instead of adding more visitors here.
 * This file used to hand-roll its own scope/binding resolution (no hoisting/TDZ handling, several
 * TODOs, 2 untested `describe.skip` paths); that is now delegated to `oxc-walker`'s `ScopeTracker`,
 * the oxc-project's own maintained scope analyzer.
 *
 * @typedef {import('../../../types/index.js').AstNode} OxcNode
 * @typedef {import('../../../types/index.js').AstNode & {
 *   value?: string;
 *   name?: string;
 *   imported?: AstNode;
 *   orig?: AstNode;
 *   local?: AstNode;
 *   exported?: AstNode;
 *   id?: AstNode;
 *   identifier?: AstNode;
 *   kind?: string;
 *   source?: AstNode;
 *   init?: AstNode;
 *   declaration?: AstNode;
 *   expression?: AstNode;
 *   specifiers?: AstNode[];
 *   body?: AstNode[];
 * }} AstNode
 * @typedef {import('../../../types/index.js').OxcVisitor} OxcVisitor
 * @typedef {import('../../../types/index.js').OxcDeclaration} OxcDeclaration
 * @typedef {import('../../../types/index.js').OxcPath} OxcPath
 */

/**
 * Caches a `path` wrapper per AST node, so repeat lookups (`getPathFromNode`, `.get()`,
 * `.parentPath`) return the same object instead of rebuilding it. Shared across separate/nested
 * `oxcTraverse()` calls on the same tree by design (that's what lets a path captured in one call
 * still resolve `.parentPath`/`.get()` correctly when queried from another, later call).
 * @type {WeakMap<AstNode,OxcPath>}
 */
const pathCache = new WeakMap();

/**
 * Remembers which top-level Program/Module node a given node belongs to, so a nested
 * `path.traverse(visitor)` call (which re-enters `oxcTraverse` with a sub-node as "ast") still
 * resolves `path.scope` against the *real* file root, not just the sub-tree.
 * @type {WeakMap<AstNode, AstNode>}
 */
const nodeRootCache = new WeakMap();

/**
 * Because path objects are cached/shared across separate `oxcTraverse()` calls (see `pathCache`),
 * `.stop()` can't be a closure baked into the path at creation time - the call that happens to
 * visit (and cache) a node first would "win", and a `.stop()` invoked from a later, nested call on
 * that same cached path would wrongly stop the *first* call's traversal instead of its own. This
 * stack holds the `stop` function of whichever `oxcTraverse()` call is currently running (top of
 * stack = innermost/active one), so every path's shared `.stop` dispatches to the right call.
 * @type {(() => void)[]}
 */
const stopStack = [];

/**
 * @param {AstNode|OxcNode|undefined|null} node
 */
export function nameOf(node) {
  return node?.value || node?.name;
}

/**
 * @param {AstNode|OxcNode|undefined|null} node
 */
export function importedOf(node) {
  // babel names the specifier `local`, oxc names it `imported`
  return node?.imported || node?.local;
}

/**
 * @param {AstNode|OxcNode} node
 */
export function isProperty(node) {
  if (!node) return false;

  switch (node.type) {
    case 'ObjectProperty':
    case 'ClassProperty':
    case 'ClassAccessorProperty':
    case 'ClassPrivateProperty':
      return true;
    default:
      return false;
  }
}

/**
 * @param {AstNode} node
 */
export function getPathFromNode(node) {
  return pathCache.get(node);
}

/**
 * Stops whichever `oxcTraverse()` call is currently active (top of `stopStack`), regardless of
 * which call originally created/cached the path this was invoked on.
 */
function stopActiveTraversal() {
  const stop = stopStack[stopStack.length - 1];
  if (stop) stop();
}

/**
 * Resolves what `identifierName` refers to, from the vantage point of `atNode`, via a fresh
 * `ScopeTracker` pass over `root`.
 *
 * This re-walks `root` on every call rather than reusing a live tracker, because `ScopeTracker` is
 * stack-based: it is only valid *during* one walk. Callers of `path.scope.getBinding()` routinely
 * stash a path during a sync traversal (e.g. `classesToTraverse.push({ astPath })`) and query it
 * later, asynchronously, after cross-file resolution - by which point any tracker from the
 * original walk has long since unwound back to the root scope. Re-walking is cheap here: single
 * files, and only called for names a consumer actually needs (per class/export/custom-element
 * definition, not per node).
 * @param {AstNode} root
 * @param {AstNode} atNode
 * @param {string} identifierName
 * @returns {OxcDeclaration|null}
 */
function getDeclarationAt(root, atNode, identifierName) {
  const tracker = new ScopeTracker({ preserveExitedScopes: true });
  /** @type {OxcDeclaration|null} */
  let found = null;
  let hasCaptured = false;
  let insideAtNode = false;
  const query = () =>
    /** @type {OxcDeclaration|null} */ (
      tracker.isDeclared(identifierName) ? tracker.getDeclaration(identifierName) : null
    );
  walk(/** @type {any} */ (root), {
    scopeTracker: tracker,
    enter(node) {
      if (node === atNode) insideAtNode = true;
    },
    // Query on `leave` of atNode's *descendants*, not atNode's own `leave`: if atNode itself owns
    // a scope (e.g. a BlockStatement/SwitchStatement), oxc-walker pops that scope before calling
    // our `leave(atNode)`, so a lookup made then would already miss everything atNode declared
    // directly. Capturing on every descendant's `leave` instead means the last capture - right
    // before atNode's own `leave` - reflects the fullest state while atNode's scope is still open.
    // For a leaf atNode (no descendants, e.g. a bare `Identifier`) there is nothing to capture
    // from, and no scope of its own to have popped either, so its own `leave` is safe to use.
    leave(node) {
      if (insideAtNode && node !== atNode) {
        found = query();
        hasCaptured = true;
      }
      if (node === atNode) {
        if (!hasCaptured) found = query();
        insideAtNode = false;
      }
    },
  });
  return found;
}

/**
 * @param {AstNode} node
 * @param {AstNode|null} parent
 * @param {AstNode} root
 * @returns {OxcPath}
 */
function createPath(node, parent, root) {
  const cached = pathCache.get(node);
  if (cached) return cached;

  const castParent = /** @type {AstNode} */ (parent);

  /** @type {OxcPath} */
  const path = {
    node,
    parent: castParent,
    stop: stopActiveTraversal,
    parentPath: parent ? getPathFromNode(parent) : null,
    get(/** @type {string} */ id) {
      const childNode = /** @type {any} */ (node)[id];
      if (!childNode) return undefined;
      // Only resolves if `childNode` was already visited (cached). Use
      // `{needsAdvancedPaths: true}` to guarantee that for every child, regardless of visit order.
      return getPathFromNode(childNode);
    },
    get type() {
      return node.type;
    },
    traverse(/** @type {OxcVisitor} */ visitor) {
      // eslint-disable-next-line no-use-before-define
      return oxcTraverse(node, visitor);
    },
    get scope() {
      return {
        getBinding: (/** @type {string} */ identifierName) =>
          getDeclarationAt(nodeRootCache.get(node) || root, node, identifierName),
      };
    },
  };
  pathCache.set(node, path);
  return path;
}

/**
 * Is the node the root of the ast (Program in oxc/ESTree, Module/Script in babel)?
 * @param {AstNode} node
 * @returns {boolean}
 */
function isRootNode(node) {
  return node.type === 'Program' || node.type === 'Module' || node.type === 'Script';
}

/**
 * Traverses an AST result (an oxc `ParseResult`/its `program`, or a babel AST), dispatching to a
 * Babel-shaped visitor (`{ <NodeType>(path) {}, enter, exit, root }`).
 *
 * Internally a thin wrapper around `oxc-walker`'s `walk()`; it exists so the call sites in this
 * package keep a stable, Babel-familiar Path API (`.get()`, `.traverse()`, `.stop()`,
 * `.scope.getBinding()`) instead of oxc-walker's lower-level `(node, parent, ctx)` callbacks.
 * @param {import("oxc-parser").ParseResult|AstNode} oxcAst
 * @param {OxcVisitor} visitor
 * @param {object} config
 * @param {boolean} [config.needsAdvancedPaths] does a full pre-pass caching every path before
 * running the visitor, so `path.get()` resolves children regardless of visit order. Costs an
 * extra full tree walk, so only enable when `path.get()` is actually used.
 */
export function oxcTraverse(oxcAst, visitor, { needsAdvancedPaths = false } = {}) {
  // Before traversing, normalize the parse result to its root node
  const ast = /** @type {AstNode} */ (/** @type {any} */ (oxcAst).program || oxcAst);
  const root = nodeRootCache.get(ast) || ast;

  /**
   * For performance, the author of a visitor can call this to stop further traversal. Pushed onto
   * `stopStack` for the duration of this call so `path.stop()` (shared across all cached paths)
   * always resolves to *this* call while it's the active/innermost one - see `stopStack`.
   */
  let isStopped = false;
  const stop = () => {
    isStopped = true;
  };

  if (needsAdvancedPaths) {
    walk(/** @type {any} */ (ast), {
      enter(node, parent) {
        const castNode = /** @type {AstNode} */ (node);
        if (!nodeRootCache.has(castNode)) nodeRootCache.set(castNode, root);
        createPath(castNode, /** @type {AstNode|null} */ (parent), root);
      },
    });
  }

  stopStack.push(stop);
  try {
    walk(/** @type {any} */ (ast), {
      enter(node, parent) {
        if (isStopped) return;
        const castNode = /** @type {AstNode} */ (node);
        if (!nodeRootCache.has(castNode)) nodeRootCache.set(castNode, root);
        const path = createPath(castNode, /** @type {AstNode|null} */ (parent), root);

        if (visitor.enter) {
          // @ts-expect-error
          visitor.enter(path);
        }
        if (isRootNode(path.node) && visitor.root) {
          // @ts-expect-error
          visitor.root(path);
        }
        const nodeVisitor = /** @type {any} */ (visitor)[path.node.type];
        if (typeof nodeVisitor === 'function') {
          nodeVisitor(path);
        } else if (nodeVisitor?.enter) {
          nodeVisitor.enter(path);
        }
      },
      leave(node) {
        if (isStopped) return;
        const nodeVisitor = /** @type {any} */ (visitor)[/** @type {AstNode} */ (node).type];
        if (nodeVisitor?.exit) {
          nodeVisitor.exit(/** @type {OxcPath} */ (getPathFromNode(/** @type {AstNode} */ (node))));
        }
      },
    });
  } finally {
    stopStack.pop();
  }
}
