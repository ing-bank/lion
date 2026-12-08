import { mdjsParse, mdjsStoryParse, mdjsSetupCode } from '@mdjs/core';
import { remarkExtendPages } from './plugins/extend-pages.mjs';
import { remarkDedupePageImports } from './plugins/dedupe-page-imports.mjs';
import { remarkSeparateScriptBlocks } from './plugins/separate-script-blocks.mjs';
import { remarkProcessDemos } from './plugins/process-demos.mjs';
import { remarkModifiedTime } from './plugins/modified-time.mjs';
import { remarkRewriteMdLinks } from './plugins/rewrite-md-links.mjs';

/**
 * The remark plugins of the Lion portal, in the order they have to run. Pass the result to
 * `markdown.remarkPlugins` in astro.config.mjs.
 *
 * Order, and why:
 *
 * 1. remarkExtendPages: expands `::import` directives, which copies blocks from other files into
 *    the page. It has to run before anything collects the page's code.
 * 2. remarkDedupePageImports: gives the page's module one declaration per import binding. It reads
 *    the marking step 1 leaves on copied blocks, so it must follow it, and it must change the code
 *    before step 3 collects it.
 * 2b. remarkSeparateScriptBlocks: ends every `js script`/`client` block with a newline, because
 *    mdjsParse joins them with no separator and a block ending in a line comment would otherwise
 *    comment out the first line of the next one. It runs after step 2 rewrites those blocks.
 * 3. mdjsParse, mdjsStoryParse: collect the page's `js script`/`client` and `story`/`preview-story`
 *    code. They read the tree as it stands, so steps 1 and 2 must already be done.
 * 4. mdjsSetupCode: joins the collected code into the page module (file.data.setupJsCode). It needs
 *    steps 3's output.
 * 5. remarkProcessDemos: writes the joined module to the portal's demo folder. It needs step 4.
 * 6. remarkModifiedTime, remarkRewriteMdLinks: independent of the mdjs steps. They run last so
 *    the links they rewrite are the ones the page ends with.
 *
 * @param {object} options
 * @param {string} options.rootDir the directory `::import` paths resolve from (the repository root)
 * @param {object} options.mdjsSetupConfig the config for mdjsSetupCode, see createMdjsSetupConfig in
 *   `@lion/portal/mdjs`
 * @param {string} [options.portalRoot] the site being built, defaults to the file's cwd
 * @param {string} [options.repoRoot] the repository holding docs/ and packages/, defaults to the
 *   parent of portalRoot
 * @returns {Array<Function | [Function, object]>} remark plugins, in run order
 */
export function createPortalRemarkPlugins({ rootDir, mdjsSetupConfig, portalRoot, repoRoot } = {}) {
  if (!rootDir) {
    throw new Error('createPortalRemarkPlugins needs the rootDir `::import` paths resolve from');
  }
  if (!mdjsSetupConfig) {
    throw new Error(
      'createPortalRemarkPlugins needs an mdjsSetupConfig, see createMdjsSetupConfig',
    );
  }
  return [
    [remarkExtendPages, { rootDir }],
    remarkDedupePageImports,
    remarkSeparateScriptBlocks,
    mdjsParse,
    mdjsStoryParse,
    [mdjsSetupCode, mdjsSetupConfig],
    [remarkProcessDemos, { portalRoot, repoRoot }],
    remarkModifiedTime,
    remarkRewriteMdLinks,
  ];
}
