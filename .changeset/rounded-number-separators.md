---
'@lion/ui': patch
---

[localize] formatNumber: detect group and decimal separators from the number Intl displays, so values rounded or scaled to 1000 or more (e.g. `999.6` with `maximumFractionDigits: 0`, or percentages) keep their group separator
