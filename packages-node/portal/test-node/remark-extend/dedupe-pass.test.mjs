import path from 'path';
import url from 'url';
import { expect } from 'chai';
import unified from 'unified';
import markdown from 'remark-parse';
import gfm from 'remark-gfm';

import { remarkExtend } from '../../src/remark-extend/remarkExtend.cjs';
import { remarkDedupePageImports } from '../../src/remark-extend/dedupePageImports.cjs';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

const input = [
  "```js ::importBlock('./fixtures/tabs-with-script.md', '## More Tabs')",
  '```',
  '',
  "```js ::importBlock('./fixtures/tabs-with-script.md', '## Additional Tabs')",
  '```',
].join('\n');

/**
 * Runs the page through the given plugin chain and returns the mdast tree.
 * @param {Array<Function|[Function, object]>} plugins
 */
function toTree(plugins) {
  const processor = unified().use(markdown).use(gfm);
  plugins.forEach(plugin =>
    Array.isArray(plugin) ? processor.use(...plugin) : processor.use(plugin),
  );
  return processor.runSync(processor.parse(input));
}

describe('dedupe pass as its own step', () => {
  it('remarkExtend with dedupe: false, followed by remarkDedupePageImports, equals remarkExtend()', () => {
    const extendOptions = { rootDir: __dirname, page: { inputPath: 'test-file.md' } };

    const defaultTree = toTree([[remarkExtend, extendOptions]]);
    const splitTree = toTree([
      [remarkExtend, { ...extendOptions, dedupe: false }],
      remarkDedupePageImports,
    ]);

    expect(splitTree).to.deep.equal(defaultTree);
  });

  it('leaves the duplicate imports in place when the dedupe pass is not run', () => {
    const tree = toTree([
      [remarkExtend, { rootDir: __dirname, page: { inputPath: 'test-file.md' }, dedupe: false }],
    ]);
    const scriptNodes = tree.children.filter(
      node => node.type === 'code' && node.lang === 'js' && node.meta === 'script',
    );
    expect(scriptNodes.length).to.equal(2);
  });
});

describe('dedupe pass on import lines with a trailing comment', () => {
  it('reads `import ...; // comment` as a terminated import and drops its exact duplicate', () => {
    const page = [
      '```js script',
      "import { html } from 'lit';",
      "import './src/demo-element.js'; // @demo-only",
      '```',
      '',
      '```js script',
      "import { html } from 'lit';",
      "import '@lion/ui/define/lion-tabs.js';",
      '```',
    ].join('\n');
    const processor = unified().use(markdown).use(remarkDedupePageImports);
    const tree = processor.runSync(processor.parse(page));
    const scripts = tree.children
      .filter(node => node.type === 'code' && node.meta === 'script')
      .map(node => node.value);
    expect(scripts).to.deep.equal([
      "import { html } from 'lit';\nimport './src/demo-element.js'; // @demo-only",
      "import '@lion/ui/define/lion-tabs.js';",
    ]);
  });
});
