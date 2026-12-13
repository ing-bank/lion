import { visit } from 'unist-util-visit';

/**
 * Ends every `js script` and `js client` block with a newline. mdjsParse joins those blocks into
 * the page module with no separator, so without this a block that ends in a line comment
 * (`import './x.js'; // @demo-only`) comments out the first line of the next block, and a block
 * that ends without a `;` runs into the next statement. It has to run after the dedupe pass (which
 * rewrites these blocks) and before mdjsParse collects them (see ../remark.mjs). Displayed blocks
 * (`preview-story`, `story`) are left alone: mdjsSetupCode already joins those with a newline.
 */
export function remarkSeparateScriptBlocks() {
  return (/** @type {any} */ tree) => {
    visit(tree, 'code', node => {
      if (
        node.lang === 'js' &&
        (node.meta === 'script' || node.meta === 'client') &&
        node.value &&
        !node.value.endsWith('\n')
      ) {
        // eslint-disable-next-line no-param-reassign
        node.value += '\n';
      }
    });
    return tree;
  };
}
