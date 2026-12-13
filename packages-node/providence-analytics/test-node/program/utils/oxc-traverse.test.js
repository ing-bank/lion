import { expect } from 'chai';
import { it } from 'mocha';
import { oxcTraverse, getPathFromNode, nameOf, isProperty } from '#utils/oxc-traverse.js';
import { AstService } from '#core/AstService.js';

/**
 * @typedef {import('#types/index.js').AstNode} AstModule
 * @typedef {import('#types/index.js').OxcPath} OxcPath
 */

describe('oxcTraverse', () => {
  describe('Visitor', () => {
    it('traverses an oxc AST based on <Node.type> visitor', async () => {
      const code = `import x from 'y';`;
      const oxcAst = await AstService._getOxcAst(code);

      let foundImportDeclarationPath;
      const visitor = {
        ImportDeclaration(/** @type {OxcPath} */ path) {
          foundImportDeclarationPath = path;
        },
      };
      oxcTraverse(oxcAst, visitor);

      expect(foundImportDeclarationPath).to.not.be.undefined;
    });

    it('supports "enter" as a generic arrival handler', async () => {
      const code = `import x from 'y';`;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {string[]} */
      const foundTypes = [];
      const visitor = {
        /**
         * @param {any} path
         */
        enter(path) {
          foundTypes.push(path.node.type);
        },
      };
      oxcTraverse(oxcAst, visitor);

      expect(foundTypes).to.deep.equal([
        // 'Module',
        'Program',
        'ImportDeclaration',
        'ImportDefaultSpecifier',
        'Identifier',
        'Literal',
      ]);
    });

    it('supports "enter" and "exit" as generic handlers inside <Node.type> handlers', async () => {
      const code = `import x from 'y';`;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {any[]} */
      const visitedPaths = [];
      const visitor = {
        /**
         * @param {any} path
         */
        ImportDeclaration: {
          /**
           * @param {any} path
           */
          enter(path) {
            visitedPaths.push({ path, phase: 'enter' });
          },
          /**
           * @param {any} path
           */
          exit(path) {
            visitedPaths.push({ path, phase: 'exit' });
          },
        },
      };
      oxcTraverse(oxcAst, visitor);

      expect(visitedPaths[0].path).to.equal(visitedPaths[1].path);
      expect(visitedPaths[0].phase).to.equal('enter');
      expect(visitedPaths[1].phase).to.equal('exit');
    });

    it('supports "root" as alternative for Program', async () => {
      const code = `import x from 'y';`;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {any} */
      let rootPath;
      const visitor = {
        /**
         * @param {any} path
         */
        root(path) {
          rootPath = path;
        },
      };
      oxcTraverse(oxcAst, visitor);

      // TODO: also add case for Script
      expect(rootPath.node.type).to.equal('Program');
    });

    it('does not fail on object prototype built-ins (like "toString")', async () => {
      const code = `const { toString } = x;`;
      const oxcAst = await AstService._getOxcAst(code);

      expect(oxcTraverse(oxcAst, {})).to.not.throw;
    });
  });

  describe('Paths', () => {
    it('adds { node, parent, stop, scope, parentPath } to every visited node', async () => {
      const code = `import x from 'y';`;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath|undefined} */
      let importDeclPath;
      oxcTraverse(oxcAst, {
        ImportDeclaration(/** @type {OxcPath} */ path) {
          importDeclPath = path;
        },
      });

      const path = /** @type {OxcPath} */ (importDeclPath);
      expect(path.node.type).to.equal('ImportDeclaration');
      expect(path.parent.type).to.equal('Program');
      expect(path.parentPath?.node.type).to.equal('Program');
      expect(path.stop).to.be.a('function');
      expect(path.scope.getBinding).to.be.a('function');
    });

    it('supports getPathFromNode: later lookups for the same node return the same path object', async () => {
      const code = `import x from 'y';`;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath|undefined} */
      let capturedPath;
      oxcTraverse(oxcAst, {
        ImportDeclaration(/** @type {OxcPath} */ path) {
          capturedPath = path;
        },
      });

      expect(getPathFromNode(/** @type {OxcPath} */ (capturedPath).node)).to.equal(capturedPath);
    });
  });

  describe('Scopes', () => {
    it('resolves let/const declarations to their own block, not a sibling block with the same name', async () => {
      const code = `
        {
          const middleScope = 1;
        }
        {
          const middleScope = 2;
        }
      `;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath[]} */
      const blockPaths = [];
      oxcTraverse(
        oxcAst,
        {
          BlockStatement(/** @type {OxcPath} */ path) {
            blockPaths.push(path);
          },
        },
        { needsAdvancedPaths: true },
      );

      const firstBlockDecl = blockPaths[0].scope.getBinding('middleScope');
      const secondBlockDecl = blockPaths[1].scope.getBinding('middleScope');

      expect(firstBlockDecl).to.not.be.null;
      expect(secondBlockDecl).to.not.be.null;
      // Different declarations (different source positions), not the same binding leaking across
      // sibling blocks.
      expect(firstBlockDecl?.node.start).to.not.equal(secondBlockDecl?.node.start);
    });

    it('resolves identically named function parameters to their own function scope (shadowing)', async () => {
      const code = `
        function outer(x) {
          function inner(x) {
            return x;
          }
          return x;
        }
      `;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath[]} */
      const returnPaths = [];
      oxcTraverse(
        oxcAst,
        {
          ReturnStatement(/** @type {OxcPath} */ path) {
            returnPaths.push(path);
          },
        },
        { needsAdvancedPaths: true },
      );

      // inner's `return x` is visited (depth-first) before outer's own `return x`
      const innerXDecl = returnPaths[0].scope.getBinding('x');
      const outerXDecl = returnPaths[1].scope.getBinding('x');

      expect(innerXDecl).to.not.be.null;
      expect(outerXDecl).to.not.be.null;
      expect(innerXDecl?.node.start).to.not.equal(outerXDecl?.node.start);
    });

    it('resolves a class name reference back to its ClassDeclaration', async () => {
      const code = `
        class X extends HTMLElement {
          static get() { return X; }
        }
      `;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath|undefined} */
      let staticMethodPath;
      oxcTraverse(
        oxcAst,
        {
          MethodDefinition(/** @type {OxcPath} */ path) {
            staticMethodPath = path;
          },
        },
        { needsAdvancedPaths: true },
      );

      const decl = /** @type {OxcPath} */ (staticMethodPath).scope.getBinding('X');
      expect(decl).to.not.be.null;
      // A class binding resolves to the bare name Identifier; step up to get the ClassDeclaration.
      const classDeclPath = getPathFromNode(/** @type {AstModule} */ (decl?.node))?.parentPath;
      expect(classDeclPath?.node.type).to.equal('ClassDeclaration');
      expect(nameOf(/** @type {AstModule} */ (classDeclPath?.node.id))).to.equal('X');
    });

    it('scopes a const declared inside a switch case to the switch, not the module scope', async () => {
      const code = `
        const myCases = { a: true };
        switch (myCases) {
          case myCases.a:
            const x = 1;
            break;
          default:
        }
      `;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath|undefined} */
      let switchPath;
      /** @type {OxcPath|undefined} */
      let programPath;
      oxcTraverse(
        oxcAst,
        {
          root(/** @type {OxcPath} */ path) {
            programPath = path;
          },
          SwitchStatement(/** @type {OxcPath} */ path) {
            switchPath = path;
          },
        },
        { needsAdvancedPaths: true },
      );

      expect(/** @type {OxcPath} */ (switchPath).scope.getBinding('x')).to.not.be.null;
      // `x` is block-scoped to the switch; it must not leak into module scope.
      expect(/** @type {OxcPath} */ (programPath).scope.getBinding('x')).to.be.null;
    });

    it('resolves an imported specifier to its ImportDeclaration source', async () => {
      const code = `import { Foo as Bar } from 'foo-lib';\nconsole.log(Bar);`;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath|undefined} */
      let programPath;
      oxcTraverse(
        oxcAst,
        {
          root(/** @type {OxcPath} */ path) {
            programPath = path;
          },
        },
        { needsAdvancedPaths: true },
      );

      const decl = /** @type {OxcPath} */ (programPath).scope.getBinding('Bar');
      expect(decl?.type).to.equal('Import');
      expect(decl?.node.type).to.equal('ImportSpecifier');
      expect(nameOf(decl?.importNode?.source)).to.equal('foo-lib');
    });

    it('does not resolve a name that was never declared', async () => {
      const code = `console.log(doesNotExist);`;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath|undefined} */
      let programPath;
      oxcTraverse(
        oxcAst,
        {
          root(/** @type {OxcPath} */ path) {
            programPath = path;
          },
        },
        { needsAdvancedPaths: true },
      );

      expect(/** @type {OxcPath} */ (programPath).scope.getBinding('doesNotExist')).to.be.null;
    });
  });

  describe('References (shadow-safe rename support)', () => {
    /**
     * Narrow declaration/binding-position check for this test's own fixtures (a full
     * `isReferenceIdentifier` lives in oxc-walker, not re-exported through this facade).
     * @param {OxcPath} path
     */
    function isBindingPosition(path) {
      const { parent } = /** @type {{ parent: AstModule|undefined }} */ (path);
      if (!parent) return false;
      if (parent.type === 'VariableDeclarator' && parent.id === path.node) return true;
      if (
        (parent.type === 'FunctionDeclaration' || parent.type === 'ClassDeclaration') &&
        parent.id === path.node
      ) {
        return true;
      }
      return false;
    }

    /**
     * Collects every Identifier reference in `code` that resolves to the *same* declaration as
     * `declarationPath`, skipping any shadowed same-named reference in a nested scope. This is
     * the building block a codemod/rename tool needs: Babel exposes it as
     * `binding.referencePaths`; oxc-walker's `ScopeTracker` only exposes `getDeclaration()`
     * (query, not an enumerable reference list), so it is built here from that primitive.
     * @param {import("oxc-parser").ParseResult|AstModule} oxcAst
     * @param {string} identifierName
     * @param {OxcPath} declarationPath
     */
    function collectReferencesTo(oxcAst, identifierName, declarationPath) {
      /** @type {OxcPath[]} */
      const refs = [];
      oxcTraverse(
        oxcAst,
        {
          Identifier(/** @type {OxcPath} */ path) {
            if (nameOf(path.node) !== identifierName) return;
            if (isProperty(/** @type {AstModule} */ (path.parent))) return; // e.g. `{ x: 1 }`'s key
            if (isBindingPosition(path)) return;
            const decl = path.scope.getBinding(identifierName);
            if (decl && getPathFromNode(decl.node)?.parentPath?.node === declarationPath.node) {
              refs.push(path);
            }
          },
        },
        { needsAdvancedPaths: true },
      );
      return refs;
    }

    it('collects only references to the targeted declaration, not a shadowed one', async () => {
      const code = `
        const x = 1;
        function fn() {
          const x = 99; // shadows the outer x - must NOT be collected
          console.log(x);
          return x + 1;
        }
        console.log(x); // outer x
        const y = x + 2; // outer x
      `;
      const oxcAst = await AstService._getOxcAst(code);

      /** @type {OxcPath|undefined} */
      let outerDeclaratorPath;
      oxcTraverse(
        oxcAst,
        {
          VariableDeclarator(/** @type {OxcPath} */ path) {
            if (!outerDeclaratorPath && nameOf(/** @type {AstModule} */ (path.node.id)) === 'x') {
              outerDeclaratorPath = path;
            }
          },
        },
        { needsAdvancedPaths: true },
      );

      const refs = collectReferencesTo(oxcAst, 'x', /** @type {OxcPath} */ (outerDeclaratorPath));

      // Exactly the 2 outer-scope uses; the shadowed inner `x` uses are excluded.
      expect(refs).to.have.lengthOf(2);
    });
  });
});
