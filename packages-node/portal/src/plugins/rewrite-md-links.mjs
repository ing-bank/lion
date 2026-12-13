import { visit } from 'unist-util-visit';
import path from 'path';

export function remarkRewriteMdLinks({ hasTrailingSlash = false } = {}) {
  return function (/** @type {any} */ tree, /** @type {any} */ file) {
    const currentDir = path.dirname(file.path);

    visit(tree, 'link', node => {
      if (node.url && node.url.endsWith('.md')) {
        // Resolve relative to current file, then rewrite
        const resolvedUrl = path.resolve(currentDir, node.url);
        const relativePath = path.relative(currentDir, resolvedUrl);
        // eslint-disable-next-line no-param-reassign
        node.url = relativePath.replace(/\.md$/, hasTrailingSlash ? '/' : '');
      }
    });
  };
}
