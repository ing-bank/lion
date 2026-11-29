# @lion/portal

The extension layer of the Lion portal. A portal built on Lion consumes this package for three things:

- `@lion/portal/mdjs`: everything from `@mdjs/core`, plus the portal's mdjs setup
  (`createMdjsSetupConfig`).
- `@lion/portal/remark`: `createPortalRemarkPlugins`, the remark plugin list in the order it has to
  run. Use it as `markdown.remarkPlugins` in an Astro config.
- `@lion/portal/plugins/*`: the individual plugins, for a portal that composes its own list.

This package is `private` for now. It is not published.

## Usage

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

## The pipeline and its order

| #   | Step                                         | Why it is there, and where it has to sit                                                                                                                                  |
| --- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `remarkExtendPages` (extend)                 | Expands `::import` directives by copying blocks from other files. Runs before anything collects code, so the copies are collected too.                                    |
| 2   | `remarkDedupePageImports` (dedupe)           | Gives the page module one declaration per import binding. Reads the marking step 1 leaves on copied blocks, so it follows it; changes the code before step 3 collects it. |
| 3   | `mdjsParse`, `mdjsStoryParse`                | Collect the page's `script`/`client` and `story`/`preview-story` code from the tree as it stands.                                                                         |
| 4   | `mdjsSetupCode`                              | Joins the collected code into one page module (`file.data.setupJsCode`).                                                                                                  |
| 5   | `remarkProcessDemos`                         | Writes that module to the portal's demo folder and rewrites its imports for the browser.                                                                                  |
| 6   | `remarkModifiedTime`, `remarkRewriteMdLinks` | Independent of the mdjs steps. Last, so the links they rewrite are the ones the page ends with.                                                                           |

Steps 1 and 2 are the reason a page with one `js script` per section works. Without them the mdjs
steps concatenate each section's `import { html } from '@mdjs/mdjs-preview'` into one module, and
the page fails with `SyntaxError: Identifier 'html' has already been declared`.

## Where the dedupe pass lives

The dedupe implementation is in `remark-extend` (`remark-extend/dedupe`), not in this package. The
extend pass and the dedupe pass share a marking on copied blocks (`IMPORTED_FROM`, `PAGE_ORIGIN`),
and the dedupe pass is tested through `remark-extend` alongside that marking. Moving it here would
either make `remark-extend` depend on `@lion/portal` (a cycle, since this package depends on
`remark-extend`) or remove the pass from `remark-extend`, which changes what `remarkExtend` does for
its other consumers. `@lion/portal/plugins/dedupe-page-imports` re-exports it, and the pipeline runs
it as its own step, after `remarkExtendPages` has switched `remarkExtend`'s built-in dedupe off.

## Peer dependency

`@mdjs/core` is a peer dependency. Install the version your portal uses; this package re-exports it
rather than bundling a copy.

## Tests

```sh
npm run test:node --workspace @lion/portal
```
