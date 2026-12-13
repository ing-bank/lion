import { remarkExtend } from '../remark-extend/remarkExtend.cjs';

/**
 * The extend pass for a site, run once per page. remark-extend resolves `::import` directives
 * against the page it is configured with, and a site configures its remark plugins once, so this
 * wrapper hands every page its own `page` before the pass runs.
 *
 * This is the first step of the portal pipeline (see ../remark.mjs). It runs with dedupe switched
 * off: the dedupe pass is a separate step that the pipeline orders explicitly.
 *
 * @param {{ rootDir?: string }} [options] `rootDir` is the directory `::import` paths resolve from
 *   (the repository root for the Lion portal)
 */
export function remarkExtendPages({ rootDir = process.cwd() } = {}) {
  return (/** @type {any} */ tree, /** @type {any} */ file) => {
    const inputPath = file.path || (file.history && file.history[0]);
    if (!inputPath) {
      return tree;
    }
    return remarkExtend(/** @type {any} */ ({ rootDir, page: { inputPath }, dedupe: false }))(
      tree,
    );
  };
}
