---
'@lion/ui': patch
---

`scripts/generate-lion-exports.js` now imports `bypassImportMap`/`bypassExportMap` from
`providence-analytics/tasks.js` instead of `@lion/nodejs-helpers`, which was never a declared
dependency of this package (it only resolved by accident through npm workspace hoisting).
`@lion/nodejs-helpers` is deprecated; `providence-analytics` was already a direct dependency here.
