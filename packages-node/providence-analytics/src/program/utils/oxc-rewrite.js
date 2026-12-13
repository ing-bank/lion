import { parseSync } from 'oxc-parser';

/**
 * @typedef {import('oxc-parser').ParseResult} ParseResult
 * @typedef {{ type: string; source: { value: string; raw: string; start: number; end: number } }} DeclarationWithSource
 */

const DECLARATION_TYPES_WITH_SOURCE = [
  'ImportDeclaration',
  'ExportNamedDeclaration',
  'ExportAllDeclaration',
];

/**
 * Parses `code` and returns the resulting oxc AST.
 * @param {string} code
 * @param {string} [filePath] only used for extension-based language detection (ts/jsx/...)
 * @returns {ParseResult}
 */
export function parseCode(code, filePath = 'input.js') {
  const result = parseSync(filePath, code, {});
  if (result.errors?.length) {
    const messages = result.errors.map(e => e.message).join('; ');
    throw new Error(`Failed to parse "${filePath}": ${messages}`);
  }
  return result;
}

/**
 * Returns every top-level import/export declaration in `code` that has a string `source`.
 * Examples matched: `import './x.js'`, `export { a } from './y.js'`, `export * from './z.js'`.
 * Not matched: `export const a = 1;` (no `source`), bare `export default ...` (no `source`).
 * @param {string} code
 * @param {object} [options]
 * @param {string} [options.filePath]
 * @param {string[]} [options.nodeTypes] restrict to a subset of DECLARATION_TYPES_WITH_SOURCE
 * @returns {DeclarationWithSource[]}
 */
export function getDeclarationsWithSource(code, { filePath = 'input.js', nodeTypes } = {}) {
  const allowedTypes = nodeTypes || DECLARATION_TYPES_WITH_SOURCE;
  const { program } = parseCode(code, filePath);
  return /** @type {DeclarationWithSource[]} */ (
    program.body.filter(node => {
      if (!allowedTypes.includes(node.type)) {
        return false;
      }
      const { source } = /** @type {{ source?: { value?: unknown } }} */ (
        /** @type {any} */ (node)
      );
      return typeof source?.value === 'string';
    })
  );
}

/**
 * Re-quotes `value` using the same quote character `rawLiteral` was wrapped in, so a rewritten
 * source keeps the file's existing quoting style (e.g. single quotes) instead of always
 * producing a fixed one.
 * @param {string} rawLiteral raw source text of a string literal, including its quotes
 * @param {string} value
 * @returns {string}
 */
function quoteLike(rawLiteral, value) {
  const quote = rawLiteral[0] === '"' || rawLiteral[0] === "'" ? rawLiteral[0] : "'";
  const escaped = value.replace(/\\/g, '\\\\').replace(new RegExp(quote, 'g'), `\\${quote}`);
  return `${quote}${escaped}${quote}`;
}

/**
 * Splices non-overlapping `[start, end)` spans of `code` with `replacement` text. A thin,
 * dependency-free stand-in for the one `magic-string` operation this module needs (overwriting
 * disjoint spans and joining the result) - providence-analytics already ships oxc-parser for
 * the AST side, so this avoids adding a whole string-editing library for a single operation.
 * @param {string} code
 * @param {{ start: number; end: number; replacement: string }[]} edits
 * @returns {string}
 */
function spliceSpans(code, edits) {
  const sortedEdits = [...edits].sort((a, b) => a.start - b.start);
  let result = '';
  let cursor = 0;
  for (const edit of sortedEdits) {
    result += code.slice(cursor, edit.start) + edit.replacement;
    cursor = edit.end;
  }
  return result + code.slice(cursor);
}

/**
 * Rewrites the string `source` of every import/export declaration in `code` for which
 * `getNewSource` returns a different value.
 *
 * This is a surgical text edit: only the source's own span changes, so the rest of the file's
 * formatting is preserved byte-for-byte rather than being reprinted.
 * @param {string} code
 * @param {(sourceValue: string, node: DeclarationWithSource) => string | undefined} getNewSource
 *   called once per matching declaration; return the new source value, or `undefined`/the
 *   unchanged value to leave the declaration untouched
 * @param {object} [options]
 * @param {string} [options.filePath]
 * @param {string[]} [options.nodeTypes] restrict to a subset of DECLARATION_TYPES_WITH_SOURCE
 * @returns {string}
 */
export function rewriteDeclarationSources(code, getNewSource, options = {}) {
  const declarations = getDeclarationsWithSource(code, options);
  /** @type {{ start: number; end: number; replacement: string }[]} */
  const edits = [];
  declarations.forEach(node => {
    const { source } = node;
    const newValue = getNewSource(source.value, node);
    if (newValue !== undefined && newValue !== source.value) {
      edits.push({
        start: source.start,
        end: source.end,
        replacement: quoteLike(source.raw, newValue),
      });
    }
  });
  return edits.length ? spliceSpans(code, edits) : code;
}
