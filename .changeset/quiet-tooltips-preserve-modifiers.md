---
'@lion/ui': patch
---

Fix duplicate initial Popper modifiers in OverlayController so placement-only updates preserve tooltip arrow and offset configuration. Default, initial and update-specific modifiers retain their existing override order.
