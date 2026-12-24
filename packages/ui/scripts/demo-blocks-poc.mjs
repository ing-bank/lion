// POC: extract @mdBlock + @jsPreview from a test file, synthesize markdown.
// Proves the mechanism for ONE demo (combobox MatchesOption validation) before
// it gets wired into remark-extend as a real `.js` source resolver.
//
// Usage: node packages/ui/scripts/demo-blocks-poc.mjs <test-file>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as espree from 'espree';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node demo-blocks-poc.mjs <test-file>');
  process.exit(1);
}

const source = fs.readFileSync(file, 'utf8');

const ast = espree.parse(source, {
  ecmaVersion: 2022,
  sourceType: 'module',
  loc: true,
  range: true,
  comment: true,
  tokens: true,
});

/** All comments, sorted by position — used to find "comment directly above node X". */
const comments = ast.comments;

/** @param {number} nodeStart */
function leadingComment(nodeStart) {
  // the comment whose range ends closest-before nodeStart, allowing only whitespace between
  let best;
  for (const c of comments) {
    if (c.range[1] <= nodeStart) {
      const between = source.slice(c.range[1], nodeStart);
      if (/^\s*$/.test(between)) {
        if (!best || c.range[1] > best.range[1]) best = c;
      }
    }
  }
  return best;
}

/** Walk the AST collecting every CallExpression node with its range; tags each node with __parent. */
function walk(node, visit, parent) {
  if (!node || typeof node.type !== 'string') return;
  node.__parent = parent;
  visit(node, parent);
  for (const key of Object.keys(node)) {
    if (key === 'parent' || key === '__parent') continue;
    const value = node[key];
    if (Array.isArray(value)) {
      for (const child of value) walk(child, visit, node);
    } else if (value && typeof value.type === 'string') {
      walk(value, visit, node);
    }
  }
}

/** Climb to the nearest enclosing Statement (declaration/expression statement). */
function enclosingStatement(node) {
  let current = node;
  while (current && !/Statement$/.test(current.type) && current.type !== 'VariableDeclaration') {
    current = current.__parent;
  }
  return current || node;
}

/** @mdBlock heading -> camelCase mdjs export name, e.g. "MatchesOption validation" -> matchesOptionValidation */
function toCamelCase(heading) {
  const words = heading.split(/[^a-zA-Z0-9]+/).filter(Boolean);
  return words
    .map((word, i) => (i === 0 ? word.charAt(0).toLowerCase() + word.slice(1) : word.charAt(0).toUpperCase() + word.slice(1)))
    .join('');
}

/** "LionCombobox" -> "lion-combobox" */
function classNameToTag(className) {
  return className.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

/**
 * Resolve `const tags = { host: unsafeStatic(tagNameHost), option: unsafeStatic(tagNameOption) }`
 * to { host: 'lion-combobox', option: 'lion-option' } by following each role's variable back to
 * `resolveSuiteTag(classes.X, legacyTag, LionSomething)` and kebab-casing LionSomething's name.
 * This is Lion's actual registered tag, not the suite's runtime placeholder.
 */
function resolveTagMap() {
  const tagVarByRole = {};
  const classNameByVar = {};

  walk(ast, node => {
    if (node.type === 'VariableDeclarator' && node.id.type === 'Identifier') {
      // const tags = { host: unsafeStatic(tagNameHost), option: unsafeStatic(tagNameOption) }
      if (node.id.name === 'tags' && node.init && node.init.type === 'ObjectExpression') {
        for (const prop of node.init.properties) {
          if (
            prop.value?.type === 'CallExpression' &&
            prop.value.callee.name === 'unsafeStatic' &&
            prop.value.arguments[0]?.type === 'Identifier'
          ) {
            tagVarByRole[prop.key.name] = prop.value.arguments[0].name;
          }
        }
      }
      // const tagNameHost = resolveSuiteTag(classes.host, legacyTagString, LionCombobox)
      if (
        node.init &&
        node.init.type === 'CallExpression' &&
        node.init.callee.name === 'resolveSuiteTag'
      ) {
        const defaultArg = node.init.arguments[2];
        if (defaultArg && defaultArg.type === 'Identifier') {
          classNameByVar[node.id.name] = defaultArg.name;
        }
      }
    }
  });

  const tagMap = {};
  for (const [role, varName] of Object.entries(tagVarByRole)) {
    const className = classNameByVar[varName];
    if (className) tagMap[role] = classNameToTag(className);
  }
  return tagMap;
}

const tagMap = resolveTagMap();

/** Top-level `import ... from 'specifier'` — bare specifiers only (real packages, not relative files). */
function collectImportMap() {
  const importMap = {}; // localName -> { specifier, imported }
  for (const node of ast.body) {
    if (node.type !== 'ImportDeclaration') continue;
    const specifier = node.source.value;
    if (specifier.startsWith('.') || specifier.startsWith('/')) continue; // local file, not a real package
    // `html` from lit's static-html subpath is only needed for its raw unsafeStatic
    // tag-name trick; once tags.host/tags.option are resolved to literal tag names, plain
    // `lit`'s `html` works and is the import a demo page should show.
    const normalizedSpecifier = specifier === 'lit/static-html.js' ? 'lit' : specifier;
    for (const spec of node.specifiers) {
      if (spec.type === 'ImportSpecifier') {
        importMap[spec.local.name] = { specifier: normalizedSpecifier, imported: spec.imported.name };
      } else if (spec.type === 'ImportDefaultSpecifier') {
        importMap[spec.local.name] = { specifier: normalizedSpecifier, imported: 'default' };
      }
    }
  }
  return importMap;
}

const importMap = collectImportMap();

/** Every function/const-arrow declared IN this file (any scope) — these are demo-helper noise. */
function collectLocalHelperNames() {
  const names = new Set();
  walk(ast, node => {
    if (node.type === 'FunctionDeclaration' && node.id) {
      names.add(node.id.name);
    }
    if (
      node.type === 'VariableDeclarator' &&
      node.id.type === 'Identifier' &&
      node.init &&
      (node.init.type === 'ArrowFunctionExpression' || node.init.type === 'FunctionExpression')
    ) {
      names.add(node.id.name);
    }
  });
  // A name that is also a real import wins as "real" — never local noise.
  for (const name of Object.keys(importMap)) names.delete(name);
  return names;
}

const localHelperNames = collectLocalHelperNames();

/** Replace every `${tags.<role>}` in a template source with Lion's real registered tag. */
function resolveTagPlaceholders(code) {
  let resolved = code;
  for (const [role, tag] of Object.entries(tagMap)) {
    resolved = resolved.replaceAll(`\${tags.${role}}`, tag);
  }
  return resolved;
}

/**
 * Rebuild a TaggedTemplateExpression's source, dropping any `${...}` expression that calls a
 * locally-defined helper (demo noise, e.g. `optionFixture(...)`) — only real package-backed
 * expressions survive. Also returns the set of imported names still referenced, so the caller can
 * emit their `import` lines.
 */
function stripLocalExpressions(taggedTemplate) {
  const { quasis, expressions } = taggedTemplate.quasi;
  const usedImports = new Set();

  let result = quasis[0].value.raw;
  for (let i = 0; i < expressions.length; i += 1) {
    const expr = expressions[i];
    let isLocalHelperCall = false;
    walk(expr, inner => {
      if (
        inner.type === 'CallExpression' &&
        inner.callee.type === 'Identifier' &&
        localHelperNames.has(inner.callee.name)
      ) {
        isLocalHelperCall = true;
      }
      if (inner.type === 'Identifier' && importMap[inner.name]) {
        usedImports.add(inner.name);
      }
    });
    if (!isLocalHelperCall) {
      result += `\${${source.slice(expr.range[0], expr.range[1])}}`;
    }
    // quasis[i + 1] follows this expression regardless of whether it was kept
    result += quasis[i + 1].value.raw;
  }
  // Collapse whitespace left behind by a dropped expression (e.g. two spaces before an attribute).
  result = result.replace(/[ \t]{2,}/g, ' ');
  return { code: result, usedImports };
}

const mdBlocks = [];

walk(ast, node => {
  if (
    node.type === 'CallExpression' &&
    node.callee.type === 'Identifier' &&
    (node.callee.name === 'describe' || node.callee.name === 'it')
  ) {
    const comment = leadingComment(node.range[0]);
    if (!comment) return;

    // Strip the JSDoc `*`-gutter so the remainder reads as plain markdown lines.
    const lines = comment.value
      .split('\n')
      .map(line => line.replace(/^\s*\*\s?/, ''));

    const tagLineIndex = lines.findIndex(line => /^@mdBlock\b/.test(line));
    if (tagLineIndex === -1) return;
    const heading = lines[tagLineIndex].replace(/^@mdBlock\s+/, '').trim();

    // Everything after the @mdBlock line, up to the next @tag or comment end,
    // is the markdown body for this block.
    const bodyLines = [];
    for (let i = tagLineIndex + 1; i < lines.length; i += 1) {
      if (/^@\w+/.test(lines[i].trim())) break;
      bodyLines.push(lines[i]);
    }
    const body = bodyLines.join('\n').trim();

    // Within this describe's body, find every fixture(html`...`) call whose
    // immediately-preceding comment is @jsPreview or @htmlPreview.
    const previews = [];
    walk(node, inner => {
      if (
        inner.type === 'CallExpression' &&
        inner.callee.type === 'Identifier' &&
        inner.callee.name === 'fixture' &&
        inner.arguments[0] &&
        inner.arguments[0].type === 'TaggedTemplateExpression'
      ) {
        const previewComment = leadingComment(enclosingStatement(inner).range[0]);
        if (!previewComment) return;
        const templateNode = inner.arguments[0];
        const { code: stripped, usedImports } = stripLocalExpressions(templateNode);
        // The tag itself (e.g. `html` in html`...`) also needs its import kept.
        if (templateNode.tag.type === 'Identifier' && importMap[templateNode.tag.name]) {
          usedImports.add(templateNode.tag.name);
        }
        const tagName = source.slice(templateNode.tag.range[0], templateNode.tag.range[1]);
        const taggedTemplateSource = resolveTagPlaceholders(`${tagName}\`${stripped}\``);
        if (/@jsPreview/.test(previewComment.value)) {
          previews.push({ kind: 'js', code: taggedTemplateSource, usedImports });
        } else if (/@htmlPreview/.test(previewComment.value)) {
          previews.push({ kind: 'html', code: taggedTemplateSource, usedImports });
        }
      }
    });

    mdBlocks.push({ heading, body, previews });
  }
});

let md = '';
for (const block of mdBlocks) {
  md += `## ${block.heading}\n\n`;
  if (block.body) md += `${block.body}\n\n`;
  const exportName = toCamelCase(block.heading);
  for (const [i, preview] of block.previews.entries()) {
    if (preview.kind === 'js') {
      // mdjs story contract: a named export whose arrow function returns the
      // html`` template — the name is the @mdBlock title in camelCase.
      const name = block.previews.length > 1 ? `${exportName}${i + 1}` : exportName;
      const importLines = [...preview.usedImports]
        .map(local => {
          const { specifier, imported } = importMap[local];
          return imported === 'default'
            ? `import ${local} from '${specifier}';`
            : `import { ${imported === local ? local : `${imported} as ${local}`} } from '${specifier}';`;
        })
        .join('\n');
      md += '```js preview-story\n';
      if (importLines) md += `${importLines}\n\n`;
      md += `export const ${name} = () => ${preview.code};\n`;
      md += '```\n\n';
    } else {
      md += '```html\n';
      md += preview.code.trim();
      md += '\n```\n\n';
    }
  }
}

process.stdout.write(md || '(no @mdBlock found)\n');
