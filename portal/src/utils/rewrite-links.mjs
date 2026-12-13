import fs from 'node:fs/promises';
import path from 'node:path';
import { fsGlob } from 'providence-analytics/utils.js';

// Astro owns the site root (base '/'). A branch preview publishes the same astro output under
// '/next-preview/<branch>' instead (see scripts/deploy-portal-preview.mjs), which is the ordinary
// build with a different ASTRO_BASE_URL - markdown content carries absolute, root-relative links
// (links astro did not author itself), so those need the preview's base prefixed on top. This is
// a no-op when the portal owns the root, which is the production build.
const base = (process.env.ASTRO_BASE_URL || '/').replace(/\/$/, '');

// Astro's outDir (astro.config.mjs) is the repository root's `_site/`. This file sits in
// portal/src/utils/, so the site directory is resolved from the file rather than from the cwd, and
// the script works both through the portal's own build script and from the repository root.
const SITE = path.resolve(import.meta.dirname, '..', '..', '..', '_site');
const inSite = relativePath => path.join(SITE, relativePath);

const astroFiles = base ? (await fsGlob('**/*.html', { cwd: SITE })).map(inSite) : [];

await Promise.all(
  astroFiles.map(async file => {
    const html = await fs.readFile(file, 'utf-8');
    const updatedHtml = html.replace(/href="(\/[^"]*)"/g, (match, p1) => {
      // Leave urls that already live under the build base alone, and never touch links that
      // point at the production portal: a preview sits next to it, not instead of it.
      if (p1 === base || p1.startsWith(`${base}/`) || p1.startsWith('/next')) {
        return match;
      }
      return `href="${base}${p1}"`;
    });
    await fs.writeFile(file, updatedHtml);
  }),
);

console.log(`✓ Processed ${astroFiles.length} astro html file(s)`);
