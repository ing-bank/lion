import fs from 'fs';
import path from 'path';
// eslint is a devDependency on purpose: this module runs in tests and skills:check only.
// eslint-disable-next-line import/no-extraneous-dependencies
import eslint from 'eslint';
import { DEMO_ONLY_NOTE_PREFIX } from './strip-doc-noise.mjs';

/**
 * Scope check for the runnable code in a generated skill reference.
 *
 * mdjs runs the `js script`, `js preview-story` and `js story` blocks of one doc page as one
 * module. After the generator has stripped the demo-only lines, that module must still be
 * self-contained: a reader who copies it must not find a name or an element that nothing provides.
 *
 * A name is provided when the page declares or imports it, or when it is a browser/ES global.
 * A custom element is provided when the page registers it (its tag name appears as a string
 * literal: `customElements.define('x-y', ...)`, a scoped-elements key, a `tagName` variable),
 * or when it is a documented `@lion/ui` tag.
 * Either is also accepted when a demo-only note on the page names it (`DEMO_ONLY_NOTE_PREFIX`):
 * the note tells the reader the name stands for docs demo material that they replace.
 *
 * A relative import never provides anything: it names a module next to the doc page, which does
 * not resolve from a consumer's code. It is reported itself.
 *
 * Plain ```js blocks are illustrative snippets, often partial, and are not checked.
 */

const RUNNABLE_FENCE = /^(`{3,})js (?:script|preview-story|story)[ \t]*\n([\s\S]*?)^\1[ \t]*$/gm;
const ANY_FENCE_LINE = /^\s*(```|~~~)/;

/**
 * Splits a generated reference into the doc pages it was merged from. The generator joins pages
 * with a `---` line; a `---` inside a fenced block is code, not a separator.
 * @param {string} markdown
 * @returns {string[]}
 */
export function splitPages(markdown) {
  const pages = [[]];
  let inFence = false;
  for (const line of markdown.split('\n')) {
    if (ANY_FENCE_LINE.test(line)) inFence = !inFence;
    if (!inFence && line === '---') pages.push([]);
    else pages[pages.length - 1].push(line);
  }
  return pages.map(lines => lines.join('\n'));
}

/**
 * Pages repeat `import { html } from 'lit'` in every section's script block, as the docs do; mdjs
 * builds them into one module. A repeated import that binds nothing new is dropped so the module
 * parses; it changes no binding.
 * @param {string} code
 */
function dedupeImports(code) {
  const bound = new Set();
  return code
    .split('\n')
    .map(line => {
      const match = /^import\s+(.+?)\s+from\s*(['"][^'"]+['"]);?\s*$/.exec(line);
      if (!match) return line;
      const [, clause, specifier] = match;
      const named = /^\{([^}]*)\}$/.exec(clause.trim());
      if (named) {
        // `import { LitElement, html }` after `import { html }`: keep only the new bindings.
        const fresh = named[1]
          .split(',')
          .map(part => part.trim())
          .filter(part => part && !bound.has(part.split(/\s+as\s+/).pop()));
        fresh.forEach(part => bound.add(part.split(/\s+as\s+/).pop()));
        return fresh.length ? `import { ${fresh.join(', ')} } from ${specifier};` : '';
      }
      const names = clause
        .replace(/[{}]/g, ',')
        .split(',')
        .map(part =>
          part
            .trim()
            .split(/\s+as\s+/)
            .pop()
            ?.replace(/^\*\s*/, '')
            .trim(),
        )
        .filter(Boolean);
      if (names.every(name => bound.has(name))) return '';
      names.forEach(name => bound.add(name));
      return line;
    })
    .join('\n');
}

/**
 * @param {string} page
 * @returns {string} the page's runnable code, as the one module mdjs builds from it
 */
export function runnableCode(page) {
  return dedupeImports([...page.matchAll(RUNNABLE_FENCE)].map(m => m[2]).join('\n'));
}

/**
 * @param {string} code
 * @returns {string} every demo-only note on the page, joined
 */
function demoOnlyNotes(code) {
  return code
    .split('\n')
    .filter(line => line.includes(DEMO_ONLY_NOTE_PREFIX))
    .join('\n');
}

const linter = new eslint.Linter();
const LINT_CONFIG = {
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  env: { browser: true, es2022: true },
  rules: { 'no-undef': 'error' },
};

/**
 * @param {string} code
 * @returns {string[]} names the code reads or calls that it neither declares nor imports, and that
 *   are not browser or ES globals
 */
export function unboundNames(code) {
  const messages = linter.verify(code, LINT_CONFIG);
  const fatal = messages.find(m => m.fatal);
  if (fatal) throw new Error(`cannot parse runnable code: ${fatal.message} (line ${fatal.line})`);
  return [
    ...new Set(messages.map(m => /^'([^']+)' is not defined/.exec(m.message)?.[1]).filter(Boolean)),
  ];
}

/**
 * @param {string} code
 * @returns {string[]} custom-element tags the code renders (comments excluded)
 */
export function renderedTags(code) {
  const withoutComments = code.replace(/<!--[\s\S]*?-->/g, '').replace(/(^|[\s;])\/\/.*$/gm, '$1');
  return [
    ...new Set([...withoutComments.matchAll(/<([a-z][a-z0-9]*-[a-z0-9-]*)[\s>/]/g)].map(m => m[1])),
  ];
}

/**
 * Tag names `@lion/ui` documents: every `tagName` and custom-element definition in the CEM.
 * @param {string} repoRoot
 * @returns {Set<string>}
 */
export function lionTags(repoRoot) {
  const cem = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'packages/ui/custom-elements.json'), 'utf8'),
  );
  const tags = new Set();
  for (const mod of cem.modules ?? []) {
    for (const decl of mod.declarations ?? []) if (decl.tagName) tags.add(decl.tagName);
    for (const exp of mod.exports ?? []) {
      if (exp.kind === 'custom-element-definition') tags.add(exp.name);
    }
  }
  return tags;
}

/**
 * @param {string} markdown a generated reference
 * @param {Set<string>} knownTags documented `@lion/ui` tags
 * @returns {{ page: number, kind: 'name' | 'element' | 'import', name: string }[]} every name and
 *   element the runnable code uses that nothing provides, and every relative import left in it (a
 *   docs-folder module that does not resolve from a consumer's code)
 */
export function findUnprovided(markdown, knownTags) {
  const problems = [];
  splitPages(markdown).forEach((page, index) => {
    const code = runnableCode(page);
    if (!code.trim()) return;
    const notes = demoOnlyNotes(code);
    for (const [, specifier] of code.matchAll(/^\s*import\b[^'"\n]*['"](\.\.?\/[^'"]+)['"]/gm)) {
      problems.push({ page: index + 1, kind: 'import', name: specifier });
    }
    const namedInNote = name =>
      new RegExp(String.raw`(?<![\w$-])${name.replace(/\$/g, '\\$')}(?![\w$-])`).test(notes);
    for (const name of unboundNames(code)) {
      if (!namedInNote(name)) problems.push({ page: index + 1, kind: 'name', name });
    }
    for (const tag of renderedTags(code)) {
      const registered = code.includes(`'${tag}'`) || code.includes(`"${tag}"`);
      if (!registered && !knownTags.has(tag) && !namedInNote(tag)) {
        problems.push({ page: index + 1, kind: 'element', name: tag });
      }
    }
  });
  return problems;
}
