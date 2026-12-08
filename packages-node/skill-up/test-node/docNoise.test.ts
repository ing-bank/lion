import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_ONLY_NOTE_PREFIX, stripDocNoise } from '../../../scripts/lib/strip-doc-noise.mjs';

test('stripDocNoise rewrites every mdjs-preview import shape to lit', () => {
  const cases = [
    ["import { html } from '@mdjs/mdjs-preview';", "import { html } from 'lit';"],
    [
      "import { LitElement, html } from '@mdjs/mdjs-preview';",
      "import { LitElement, html } from 'lit';",
    ],
    [
      "import { html, render, LitElement } from '@mdjs/mdjs-preview';",
      "import { html, render, LitElement } from 'lit';",
    ],
    [
      "import { html as previewHtml } from '@mdjs/mdjs-preview';",
      "import { html as previewHtml } from 'lit';",
    ],
    ["import { html, css } from '@mdjs/mdjs-preview';", "import { html, css } from 'lit';"],
    ["import { css, html } from '@mdjs/mdjs-preview';", "import { css, html } from 'lit';"],
  ];
  for (const [input, expected] of cases) {
    assert.equal(stripDocNoise(input), expected, input);
  }
});

test('stripDocNoise removes mdjs-only bindings', () => {
  assert.equal(
    stripDocNoise("import { html, preview } from '@mdjs/mdjs-preview';"),
    "import { html } from 'lit';",
  );
  assert.equal(stripDocNoise("import { preview } from '@mdjs/mdjs-preview';"), '');
});

test('stripDocNoise drops nothing by guessing: an unmarked relative import is kept as written', () => {
  // The reference-scope test reports it; the doc author marks it `@demo-only` or makes it resolve.
  for (const line of [
    "import './src/demoStyle.js';",
    "import { listboxData } from '../listbox/src/listboxData.js';",
    "import './my-app.js';",
  ]) {
    assert.equal(stripDocNoise(line), line);
  }
});

test('stripDocNoise unwraps mdjs-preview elements and collapses blank runs', () => {
  // The wrapper is removed; surrounding blank lines are the page's, not the transform's business.
  assert.equal(stripDocNoise('<mdjs-preview>\nsome code\n</mdjs-preview>').trim(), 'some code');
});

test('stripDocNoise keeps a lit directive that the kept body uses, from the module that exports it', () => {
  // `repeat` is not exported from the `lit` root; dropping it left `repeat(` in the kept code without an import.
  assert.equal(
    stripDocNoise("import { LitElement, html, repeat } from '@mdjs/mdjs-preview';"),
    "import { LitElement, html } from 'lit';\nimport { repeat } from 'lit/directives/repeat.js';",
  );
  assert.equal(
    stripDocNoise("import { repeat as r } from '@mdjs/mdjs-preview';"),
    "import { repeat as r } from 'lit/directives/repeat.js';",
  );
});

test('a trailing @demo-only marker removes its own line', () => {
  const page = [
    '```js script',
    "import { html } from '@mdjs/mdjs-preview';",
    "import './src/demo-selection-display.js'; // @demo-only",
    "import { applyMenuDemoStyles } from './applyMenuDemoStyles.js'; // @demo-only",
    'applyMenuDemoStyles(); // @demo-only',
    '```',
  ].join('\n');
  assert.equal(
    stripDocNoise(page),
    ['```js script', "import { html } from 'lit';", '```'].join('\n'),
  );
});

test('an own-line @demo-only marker governs the next line, and a note replaces it', () => {
  const page = [
    '```js script',
    '// @demo-only: lazyRender only defers rendering; pass the templates directly',
    "import { lazyRender } from './src/lazyRender.js';",
    '// @demo-only',
    "import levenshtein from './src/levenshtein.js';",
    'export const kept = 1;',
    '```',
  ].join('\n');
  const out = stripDocNoise(page, { sourceDir: 'docs/components/combobox' });
  assert.equal(
    out,
    [
      '```js script',
      `// ${DEMO_ONLY_NOTE_PREFIX} lazyRender only defers rendering; pass the templates directly` +
        ' (docs/components/combobox/src/lazyRender.js in the lion repository)',
      'export const kept = 1;',
      '```',
    ].join('\n'),
  );
});

test('the note names a helper outside the component folder by its repo path', () => {
  const out = stripDocNoise(
    "// @demo-only: sample data\nimport { listboxData } from '../listbox/src/listboxData.js';",
    { sourceDir: 'docs/components/combobox' },
  );
  assert.match(out, /docs\/components\/listbox\/src\/listboxData\.js in the lion repository/);
  assert.doesNotMatch(out, /^import/m);
});

test('an html @demo-only marker governs a multi-line element through its closing tag', () => {
  const template = [
    '  <lion-combobox multiple-choice>',
    '    <!-- @demo-only: put your own element in slot="selection-display" -->',
    '    <demo-selection-display',
    '      slot="selection-display"',
    '    ></demo-selection-display>',
    '    <lion-option>A</lion-option>',
    '  </lion-combobox>',
  ].join('\n');
  assert.equal(
    stripDocNoise(template),
    [
      '  <lion-combobox multiple-choice>',
      `    <!-- ${DEMO_ONLY_NOTE_PREFIX} put your own element in slot="selection-display" -->`,
      '    <lion-option>A</lion-option>',
      '  </lion-combobox>',
    ].join('\n'),
  );
  // Without a note the element goes, and nothing replaces it.
  assert.equal(
    stripDocNoise('<!-- @demo-only -->\n<demo-tree>\n  <p>x</p>\n</demo-tree>\n<p>kept</p>'),
    '<p>kept</p>',
  );
});

test('a multi-line import under an own-line marker is removed whole', () => {
  const out = stripDocNoise("// @demo-only\nimport {\n  a,\n  b,\n} from './src/ab.js';\nkept();");
  assert.equal(out, 'kept();');
});

test('a marker that governs nothing is an authoring error, not a silent no-op', () => {
  assert.throws(() => stripDocNoise('x();\n// @demo-only'), /governs no line/);
  assert.throws(
    () => stripDocNoise('/* @demo-only */ x();'),
    /neither on its own line nor trailing/,
  );
});
