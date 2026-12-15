---
'@lion/portal': minor
---

Merge PR #3007's independently-built, in-repo-only `packages-node/portal` (the portal's own
remark pipeline: mdjs setup, `::import` extend/dedupe, demo writing, link rewriting) into this
package, which collided with it on name and path. New exports: `./mdjs`, `./remark`,
`./plugins/extend-pages`, `./plugins/dedupe-page-imports`, `./plugins/process-demos`,
`./plugins/modified-time`, `./plugins/rewrite-md-links`.

`src/remark-extend/` (the `::import` directive) now carries PR #3007's newer implementation,
which splits the dedupe pass out of `remarkExtend` itself (`dedupePageImports.cjs`,
`importOrigin.cjs`, `remarkExtend({ dedupe: false })` + `remarkDedupePageImports` run
separately) and reads a trailing `// comment` on an import line as part of that import rather
than a second statement.

Fixes a bug this merge exposed: `extendLionDocs` called `remarkExtend({})` directly, which
throws on any real (non-empty-options) Astro render - `remarkExtend` always required
`page.inputPath`, on `master` and on PR #3007 alike. It now wraps it the same way PR #3007's
own pipeline does (`remarkExtendPages`/`remarkDedupePageImports`), which supplies
`page.inputPath` per rendered file.

Also removes `prev-portal` and `.github/dependabot.yml`: the legacy rocket site's last build
stays live at `/prev` (`gh-pages` only adds, never removes), but nothing has rebuilt it since
this package took over the site root, and its rocket toolchain is unmaintained.
