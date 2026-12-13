# @lion/portal

The Astro-native extension layer for Lion's docs portal. It has two halves:

## 1. Extending Lion's docs in your own design system

White-labels Lion's docs in a design system extension: renames `@lion/*` imports/classes/tags to
your own names in every markdown JS/HTML code block, rewrites GitHub-absolute doc links back to
local paths, and provides the Lit Astro integration the demos render with.

Astro-native successor of `rocket-preset-extend-lion-docs` + `babel-plugin-extend-docs` (both
deprecated on npm, pointing here) - same idea, no Babel.

```js
// astro.config.mjs
import lit from '@lion/portal/lit.js';
import { extendLionDocs } from '@lion/portal';

export default defineConfig({
  integrations: [
    lit(),
    await extendLionDocs({
      classPrefix: 'Wolf',
      classBareImport: 'wolf-web/',
      tagPrefix: 'wolf-',
      tagBareImport: '#',
    }),
  ],
});
```

- `.`: `extendLionDocs`, the Astro integration above.
- `./lit.js`, `./lit/server.js`, `./lit/client.js`, `./lit/client-shim.js`: the Lit SSR/hydration
  integration the demos render with (successor of `@lion/astro-lit`).

## 2. The Lion portal's own remark pipeline

The portal's own page pipeline: `::import` directives, the mdjs demo collectors, and the plugins
that write and link a page's demos. A portal built on Lion consumes this for three things:

- `@lion/portal/mdjs`: everything from `@mdjs/core`, plus the portal's mdjs setup
  (`createMdjsSetupConfig`).
- `@lion/portal/remark`: `createPortalRemarkPlugins`, the remark plugin list in the order it has to
  run. Use it as `markdown.remarkPlugins` in an Astro config.
- `@lion/portal/plugins/*`: the individual plugins, for a portal that composes its own list.

```js
// astro.config.mjs
import { createMdjsSetupConfig } from '@lion/portal/mdjs';
import { createPortalRemarkPlugins } from '@lion/portal/remark';

export default defineConfig({
  markdown: {
    remarkPlugins: createPortalRemarkPlugins({
      rootDir: repoRoot, // where `::import` paths resolve from
      mdjsSetupConfig: createMdjsSetupConfig({ base }),
    }),
  },
});
```

`portalRoot` (the site being built, default: the file's cwd) and `repoRoot` (the repository that
holds `docs/` and `packages/`, default: the parent of `portalRoot`) are optional and match the Lion
portal's layout.

### The pipeline and its order

| #   | Step                                         | Why it is there, and where it has to sit                                                                                                                                  |
| --- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `remarkExtendPages` (extend)                 | Expands `::import` directives by copying blocks from other files. Runs before anything collects code, so the copies are collected too.                                    |
| 2   | `remarkDedupePageImports` (dedupe)           | Gives the page module one declaration per import binding. Reads the marking step 1 leaves on copied blocks, so it follows it; changes the code before step 3 collects it. |
| 3   | `mdjsParse`, `mdjsStoryParse`                | Collect the page's `script`/`client` and `story`/`preview-story` code from the tree as it stands.                                                                         |
| 4   | `mdjsSetupCode`                              | Joins the collected code into one page module (`file.data.setupJsCode`).                                                                                                  |
| 5   | `remarkProcessDemos`                         | Writes that module to the portal's demo folder and rewrites its imports for the browser.                                                                                  |
| 6   | `remarkModifiedTime`, `remarkRewriteMdLinks` | Independent of the mdjs steps. Last, so the links they rewrite are the ones the page ends with.                                                                           |

Steps 1 and 2 are the reason a page with one `js script` per section works. Without them the mdjs
steps concatenate each section's `import { html } from '@mdjs/mdjs-preview'` into one module, and
the page fails with `SyntaxError: Identifier 'html' has already been declared`.

`extendLionDocs` (part 1, above) orders the same two plugins (`remarkExtendPages` +
`remarkDedupePageImports`) the same way, for the same reason.

## Where remark-extend lives

Both halves build on `remarkExtend` (the `::import` directive and its dedupe pass), which used to
be the separate `remark-extend` npm package (now deprecated, pointing here). Its source is copied
into `src/remark-extend/` rather than kept as an external dependency, so this package is
self-contained.

## Tests

```sh
npm run test:node --workspace @lion/portal
```
