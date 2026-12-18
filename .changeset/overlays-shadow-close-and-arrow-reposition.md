---
'@lion/ui': patch
---

- [overlays] support `[data-close]` clicks inside nested Shadow DOM and guard `deepClosest` against unslotted / document boundaries in `OverlayController`
- [overlays] register `ArrowMixin` positioning sync as a Popper v2 `afterWrite` modifier so `repositionComplete` resolves on `repositionOverlay()` updates
