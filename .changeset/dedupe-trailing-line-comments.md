---
'remark-extend': patch
---

The dedupe pass reads an import followed by a trailing line comment (`import './x.js'; // @demo-only`) as a terminated statement. Before, such a line made the pass skip the whole block, so its duplicate imports were neither dropped nor renamed.
