import path from 'path';
import { remarkExtendPages } from './plugins/extend-pages.mjs';
import { remarkDedupePageImports } from './plugins/dedupe-page-imports.mjs';
import { remarkExtendLionDocsTransformJs } from './remarkExtendLionDocsTransformJs.js';
import { remarkUrlToLocal } from './remarkUrlToLocal.js';
import { generateExtendDocsConfig } from './generateExtendDocsConfig.js';

/**
 * Minimal structural subset of Astro's own `AstroIntegration` type: this package only needs
 * `name` + the `astro:config:setup` hook's `updateConfig` callback, and defining it locally
 * (instead of `import('astro').AstroIntegration`) avoids pulling in Astro's full type graph -
 * `astro` is a peerDependency here, not something every consumer has installed at type-check time.
 * @typedef {{
 *   name: string;
 *   hooks: {
 *     'astro:config:setup': (opts: { updateConfig: (config: { markdown: { remarkPlugins: unknown[] } }) => void }) => void;
 *   };
 * }} AstroIntegration
 */

/**
 * Astro integration that white-labels lion's docs in a design system extension: renames
 * `@lion/*` imports/classes/tags to the extension's own names in every markdown JS/HTML code
 * block, and rewrites GitHub-absolute doc links back to local paths.
 *
 * Astro-native successor of `rocket-preset-extend-lion-docs`'s `extendLionDocs` preset: the same
 * remark plugins, wired into Astro's `markdown.remarkPlugins` (a flat ordered array) instead of
 * Rocket's `plugins-manager` (`addPlugin(fn, opts, {location})`-based relative ordering).
 * `remarkExtendPages`/`remarkDedupePageImports` run with `dedupe` split into its own explicit step
 * (see `@lion/portal/remark`'s `createPortalRemarkPlugins`, which orders the same two plugins for
 * the portal's own pipeline) rather than `remarkExtend`'s own default dedupe pass.
 *
 * @param {object} opts
 * @param {string} [opts.rootDir]
 * @param {string} [opts.nodeModulesDir]
 * @param {string} [opts.npmScope]
 * @param {string} opts.classPrefix
 * @param {string} opts.classBareImport
 * @param {string} opts.tagPrefix
 * @param {string} opts.tagBareImport
 * @param {string} [opts.exportsMapJsonFileName]
 * @param {string} [opts.gitHubUrl]
 * @returns {Promise<AstroIntegration>}
 */
export async function extendLionDocs({
  rootDir,
  nodeModulesDir,
  npmScope,
  classPrefix,
  classBareImport,
  tagPrefix,
  tagBareImport,
  exportsMapJsonFileName,
  gitHubUrl = 'https://github.com/ing-bank/lion/',
}) {
  const changes = await generateExtendDocsConfig({
    nodeModulesDir,
    npmScope,
    classPrefix,
    classBareImport,
    tagPrefix,
    tagBareImport,
    exportsMapJsonFileName,
  });
  const extendDocsConfig = { changes };
  const _rootDir = rootDir || path.resolve('.');

  return {
    name: '@lion/portal',
    hooks: {
      'astro:config:setup': ({ updateConfig }) => {
        updateConfig({
          markdown: {
            remarkPlugins: [
              [remarkUrlToLocal, { gitHubUrl, rootDir: _rootDir }],
              [remarkExtendLionDocsTransformJs, { extendDocsConfig }],
              [remarkExtendPages, { rootDir: _rootDir }],
              remarkDedupePageImports,
            ],
          },
        });
      },
    },
  };
}
