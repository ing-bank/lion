import { readFile } from 'fs/promises';
import { parseCode } from './oxc-rewrite.js';

/**
 * Collects every bound identifier name from a (possibly destructured) binding target.
 * @param {any} pattern an oxc AST binding target
 * @param {string[]} names
 */
function collectBindingNames(pattern, names) {
  if (!pattern) return;
  if (pattern.type === 'Identifier') {
    names.push(pattern.name);
  } else if (pattern.type === 'ObjectPattern') {
    for (const prop of pattern.properties) {
      collectBindingNames(prop.type === 'RestElement' ? prop.argument : prop.value, names);
    }
  } else if (pattern.type === 'ArrayPattern') {
    for (const element of pattern.elements) {
      collectBindingNames(element, names);
    }
  } else if (pattern.type === 'AssignmentPattern' || pattern.type === 'RestElement') {
    collectBindingNames(pattern.type === 'RestElement' ? pattern.argument : pattern.left, names);
  }
}

/**
 * Get export specifiers declared in a js file given with `filePath`, using the oxc-parser this
 * package already depends on (no separate module-parsing dependency needed).
 * @param {string} absFilePath
 * @returns {Promise<string[]>}
 */
export const getExportSpecifiersByFile = async absFilePath => {
  const code = await readFile(absFilePath, 'utf-8');
  const { program } = parseCode(code, absFilePath);
  /** @type {string[]} */
  const names = [];
  for (const node of /** @type {any[]} */ (program.body)) {
    if (node.type === 'ExportNamedDeclaration') {
      if (node.declaration?.type === 'VariableDeclaration') {
        for (const declarator of node.declaration.declarations) {
          collectBindingNames(declarator.id, names);
        }
      } else if (node.declaration?.id?.name) {
        names.push(node.declaration.id.name);
      }
      for (const specifier of node.specifiers || []) {
        names.push(specifier.exported.name ?? specifier.exported.value);
      }
    } else if (node.type === 'ExportDefaultDeclaration') {
      names.push('default');
    } else if (node.type === 'ExportAllDeclaration' && node.exported) {
      names.push(node.exported.name ?? node.exported.value);
    }
  }
  return names;
};
