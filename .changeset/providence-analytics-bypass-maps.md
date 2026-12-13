---
'providence-analytics': minor
---

Add `bypassImportMap`/`bypassExportMap` (`providence-analytics/tasks.js`), moved here from the
now-deprecated `@lion/nodejs-helpers`: rewrites a package's import-map (`imports` field) bare
specifiers to relative paths, and expands its `exports` map into real files on disk, both via a
surgical source-span rewrite built on the oxc-parser this package already depends on.

No new dependencies were added to do this: the ported logic that used to lean on `magic-string`,
`prettier` and `es-module-lexer` in `@lion/nodejs-helpers` was reworked to use only what
`providence-analytics` already ships (oxc-parser) plus Node builtins - a small local span-splice
helper replaces `magic-string`, a tiny oxc-AST walk replaces `es-module-lexer`, and the
no-op/output-formatting pass through `prettier` was dropped since the rewrite is already a
surgical edit that preserves the original file's formatting byte-for-byte.

Also adds the small supporting utilities these tasks need: `makeDir`, `asyncConcurrentForEach`,
`byStringAscendingSort`, `getExportSpecifiersByFile`.

`packages/ui`'s `scripts/generate-lion-exports.js` now imports from `providence-analytics/tasks.js`
instead of `@lion/nodejs-helpers` (which was never a declared dependency of `@lion/ui` to begin
with - it only worked by accident through workspace hoisting).
