/**
 * The runnable code in a generated lion-ui reference must be self-contained once demo-only lines are
 * stripped: every name it calls is imported, declared or a browser/ES global, every element it
 * renders is registered on the page or a documented `@lion/ui` tag, and no docs-folder module is
 * imported. A name or element may also be one that a `@demo-only: <note>` comment names, which tells
 * the reader it is docs demo material to replace.
 *
 * A failure here means a doc page uses demo material that is not marked. Mark the line in the doc
 * source with `// @demo-only` or `<!-- @demo-only -->` (see packages/ui/skills/dual-audience-docs).
 * No model calls: ESLint's `no-undef` does the scope analysis.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findUnprovided, lionTags } from '../../../scripts/lib/demo-scope.mjs';
import { DEMO_ONLY_NOTE_PREFIX } from '../../../scripts/lib/strip-doc-noise.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const referencesDir = path.join(repoRoot, 'packages/ui/skills/lion-ui/references');
const knownTags = lionTags(repoRoot);

/** @param {string} dir */
function markdownFiles(dir: string): string[] {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap(entry =>
      entry.isDirectory()
        ? markdownFiles(path.join(dir, entry.name))
        : entry.name.endsWith('.md')
          ? [path.join(dir, entry.name)]
          : [],
    );
}

const fence = (info: string, body: string) => ['```js ' + info, body, '```'].join('\n');

test('reports a call to a name that nothing imports or declares', () => {
  const md =
    fence('script', "import { html } from 'lit';") +
    '\n' +
    fence('preview-story', 'export const s = () => html`${lazyRender([])}`;');
  assert.deepEqual(findUnprovided(md, knownTags), [{ page: 1, kind: 'name', name: 'lazyRender' }]);
});

test('reports an element that nothing registers, and accepts lion tags and page-registered ones', () => {
  const md = fence(
    'preview-story',
    [
      "import { html, LitElement } from 'lit';",
      "customElements.define('my-own', class extends LitElement {});",
      'export const s = () => html`<lion-button></lion-button><my-own></my-own><demo-tree></demo-tree>`;',
    ].join('\n'),
  );
  assert.deepEqual(findUnprovided(md, knownTags), [
    { page: 1, kind: 'element', name: 'demo-tree' },
  ]);
});

test('reports a relative import left in runnable code', () => {
  const md = fence('script', "import './src/demo-selection-display.js';");
  assert.deepEqual(findUnprovided(md, knownTags), [
    { page: 1, kind: 'import', name: './src/demo-selection-display.js' },
  ]);
});

test('accepts a name or element that a demo-only note names', () => {
  const md = fence(
    'preview-story',
    [
      "import { html } from 'lit';",
      `// ${DEMO_ONLY_NOTE_PREFIX} demo-tree is a docs example element; lazyRender defers rendering`,
      'export const s = () => html`<demo-tree>${lazyRender([])}</demo-tree>`;',
    ].join('\n'),
  );
  assert.deepEqual(findUnprovided(md, knownTags), []);
});

test('scopes each merged doc page on its own: a name declared on one page does not cover another', () => {
  const md = [
    fence('script', 'const helper = () => 1;'),
    '',
    '---',
    '',
    fence('preview-story', 'export const s = () => helper();'),
  ].join('\n');
  assert.deepEqual(findUnprovided(md, knownTags), [{ page: 2, kind: 'name', name: 'helper' }]);
});

test('ignores plain ```js snippets, which are illustrative and often partial', () => {
  assert.deepEqual(findUnprovided('```js\nfoo(bar);\n```', knownTags), []);
});

test('every generated reference: runnable code uses nothing that is not provided', () => {
  const files = markdownFiles(referencesDir);
  assert.ok(files.length > 30, `expected the generated references, found ${files.length}`);
  const problems = files.flatMap(file =>
    findUnprovided(fs.readFileSync(file, 'utf8'), knownTags).map(
      p => `${path.relative(repoRoot, file)} (page ${p.page}): ${p.kind} ${p.name}`,
    ),
  );
  assert.deepEqual(
    problems,
    [],
    `mark the demo material in the doc source with @demo-only:\n${problems.join('\n')}`,
  );
});
