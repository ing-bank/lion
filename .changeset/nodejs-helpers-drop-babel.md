---
'@lion/nodejs-helpers': major
---

Drop the Babel dependency (`@babel/parser`, `@babel/generator`, `@babel/traverse`, `@babel/types`).
`parseCode`/`transformCode` are replaced with `parseCode` (now oxc-based), `getDeclarationsWithSource`
and `rewriteDeclarationSources`: every real usage only ever rewrote an import/export declaration's
`source` string, so the new API performs a surgical `magic-string` text edit instead of a full
parse -> mutate AST -> `@babel/generate` roundtrip. This also means rewritten files now keep their
original formatting (blank lines, etc.) instead of Babel's generator reprinting them.

**Breaking change** for any direct consumer of `parseCode`/`transformCode`: `transformCode` accepted
a Babel-style visitor object and mutated AST nodes in place; the replacement functions work with
plain source-string callbacks instead.

`bypassImportMap`/`bypassExportMap` have moved to `providence-analytics` (`providence-analytics/tasks.js`)
and are removed from this package - see the `providence-analytics` changeset. This package is deprecated
on npm; use `providence-analytics` instead going forward.
