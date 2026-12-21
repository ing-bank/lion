---
'@lion/ui': patch
---

[input-amount] parseAmount: round halves away from zero for negative amounts too (e.g. `-1.005` now becomes `-1.01`, matching `1.005` becoming `1.01`)
