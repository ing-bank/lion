import path from 'path';
import url from 'url';
import { expect } from 'chai';
import unified from 'unified';
import markdown from 'remark-parse';
import gfm from 'remark-gfm';

import { remarkExtend } from '../src/remarkExtend.js';
import { remarkDedupePageImports } from '../src/dedupePageImports.js';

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
