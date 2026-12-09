import lit from '@lion/astro-lit';
import { defineConfig } from 'astro/config';
import pagefind from 'astro-pagefind';
import path from 'path';
import { createMdjsSetupConfig } from '@lion/portal/mdjs';
import { createPortalRemarkPlugins } from '@lion/portal/remark';

// The portal is published under a prefix: '/' for the production site (astro owns the site root,
// the legacy rocket site moved to '/prev'), and another prefix for a branch preview (see
// scripts/deploy-portal-preview.mjs). Everything inside the portal resolves its urls against
// import.meta.env.BASE_URL, so the prefix is a build time concern.
// Astro keeps BASE_URL as given, which is '/' at the root and '/next-preview/<branch>' (no
// trailing slash) for a preview, so every join below is written as `${base.replace(/\/$/, '')}/x`
// to be correct for both.
const base = process.env.ASTRO_BASE_URL || '/';

// The portal is its own (non-workspace) package, yet it renders the repository's own site: the
// pages are the library's `docs/` tree (see src/content.config.ts), and the `::import` directives and
// the demos resolve against the repository root.
const repoRoot = path.resolve(import.meta.dirname, '..');

// https://astro.build/config
export default defineConfig({
  base,
  trailingSlash: 'never',
  // The built site lands in the repository root, where the root deploy and the preview script expect it.
  outDir: '../_site',
  integrations: [lit(), pagefind()],
  markdown: {
    // The ordered remark pipeline of the portal extension layer, see packages-node/portal.
    remarkPlugins: createPortalRemarkPlugins({
      rootDir: repoRoot,
      mdjsSetupConfig: createMdjsSetupConfig({ base }),
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
