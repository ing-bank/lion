# Diagnosis: the three use-case cells below 100% (2026-12-02)

Diagnosis only. Nothing here edits a doc, a check or a scenario. Each cell was run through
`propose-doc-improvements` at n=3 on `anthropic-claude-haiku-5-5` (skill `lion-ui`, scenario
`use-case/<name>`). The run records are under `.tmp/recursive-skill-improvement/reports/` (untracked).

The CLI's attribution labels these cells `model-behaviour` with the note "no keyword match, so the
default bucket; not a diagnosis". That label is a default, not a finding. The classifications below
are from the transcripts.

## Summary

| Cell (newest ledger) | Failing check (verbatim) | Failing sample(s) in diagnosis run | Classification |
| --- | --- | --- | --- |
| `use-case/switch--validation` (91.7%) | `consumes lion rather than subclassing it` | sample 3 of 3 (09:53 run) | **model-behaviour** |
| `use-case/input-amount-dropdown--suffix-or-prefix` (94.4%) | `consumes lion rather than subclassing it` | sample 3 of 3 (09:54 run); samples 2 and 3 of the 00:31 ledger run | **harness-defect** |
| `use-case/input-tel--allowed-regions` (97.2%) | `src/my-elem.js imports PhoneUtilManager without using it` (check `noUnusedImports`, "imports nothing it does not use") | sample 2 of 3 (00:38 ledger run); **none** in the 09:54 diagnosis run (3/3 at 100%) | **model-behaviour** (intermittent, not reproduced) |

## The check that drives two of the cells

`src/scenarios/useCases.ts:311-315` gives every derived use-case scenario this check:

```ts
{
  type: 'notMatches',
  file: target,
  pattern: 'extends\\s+Lion[A-Za-z]*',
  description: 'consumes lion rather than subclassing it',
}
```

The prompt for each use case says only: `Create <file>. Create that file only. It must export a class
named <Class>. Goal: <use-case goal>`. The prompt does not forbid subclassing. The rule comes from the
skill, `packages/ui/skills/lion-ui/SKILL.md`: app-level work composes lion components, and subclassing
is "out of scope for the lion-ui skill tests" (lines 14-28). The check therefore enforces the skill rule
on every use case, including ones whose documented example is itself a subclass.

## Cell 1: `use-case/switch--validation`

- **Failing check:** `consumes lion rather than subclassing it`.
- **Doc section:** `docs/components/switch/use-cases.md`, `## Validation`. Its example is
  `class CustomSwitch extends LionSwitch { static get validationTypes() {...} _showFeedbackConditionFor(...) {...} }`,
  with no note that the subclass is for subclassers only.
- **Transcript evidence (09:53 run):**
  - Sample 1 (100%): composed the stock `LionSwitch` in `static scopedElements`. Set
    `_showFeedbackConditionFor` on the instance. Its final message flags that `'info'` was never added to
    `validationTypes`, so the info message may not render. No check tests that.
  - Sample 2 (100%): composed the stock switch and used the documented `.feedbackCondition` property
    (`systems/form.md`). Final message: "The skill says app code should compose lion components, not extend them."
  - Sample 3 (91.7%, the failing sample): wrote `class InfoSwitch extends LionSwitch` with `validationTypes`
    adding `'info'`, then `MyElem`. Final message: "I kept the subclass … this is the one place I could not
    avoid it." It followed the doc example rather than the skill.
- **Classification: model-behaviour.** Clear guidance existed (`SKILL.md` lines 21-25; `form.md`'s
  `.feedbackCondition`). Two of three samples followed it, and the failing sample departed from it and said so.
- **Caveat:** the `## Validation` example shows a subclass with no subclasser note, which pulls the other way.
  That is a docs-quality issue worth fixing separately, but it does not make the cell a docs-gap, because the
  compose route is documented and was used. Separately, sample 1 scored 100% without `'info'` in
  `validationTypes`, so the check set does not verify that the info message actually renders.

## Cell 2: `use-case/input-amount-dropdown--suffix-or-prefix`

- **Failing check:** `consumes lion rather than subclassing it`.
- **Doc section:** `docs/components/input-amount-dropdown/use-cases.md`, `## Suffix or prefix`. The text reads
  "Subclassers can decide the dropdown location via `_dropdownSlot`", and the example is
  `class DemoAmountDropdown extends LionInputAmountDropdown { constructor() { super(); this._dropdownSlot = 'suffix'; } }`.
- **Transcript evidence (09:54 run):**
  - Sample 3 (91.7%, the failing sample): built `SuffixAmountDropdown extends LionInputAmountDropdown`
    setting `this._dropdownSlot = 'suffix'`, which is the only documented mechanism. The model's final
    message says `_dropdownSlot` is protected and "not part of the public consumption API".
  - Sample 1 (100%): composed `lion-input-amount-dropdown` and did not implement suffix/prefix placement at
    all. Its final message says it "does not implement the suffix/prefix placement you asked for". It still scored 100%.
  - The 00:31 ledger run shows the same pattern: samples 2 and 3 failed the subclass check, sample 1 passed.
- **Classification: harness-defect.** The doc is explicit that the behaviour is subclasser-only, so it is not a
  docs-gap. The skill places subclassing out of scope for app work, and the scenario asks for an app-level
  deliverable. The blanket `notMatches` check then forbids the only route the docs give, so the check is wrong
  for this use case. A second defect compounds it: no check verifies the suffix/prefix placement, so a file
  that does not implement it passes (sample 1 scored 100%).
- **Not decided here:** whether this scenario should be scoped to subclassers, or the check made per use case.
  Either is a fix, and fixing is out of scope for this diagnosis.

## Cell 3: `use-case/input-tel--allowed-regions`

- **Failing check (00:38 ledger run, sample 2):** `src/my-elem.js imports PhoneUtilManager without using it`.
  The underlying check is `noUnusedImports`, described as `imports nothing it does not use`
  (`src/scenarios/useCases.ts:303`).
- **Doc section:** `docs/components/input-tel/use-cases.md`, `## Allowed regions`. The page's script block
  imports `PhoneUtilManager` at line 21. The example uses it only as `.readyPromise="${PhoneUtilManager.loadComplete}"` on an
  `h-output` helper (line 133).
- **Transcript evidence:** the sample built `MyElem` with `ScopedElementsMixin` mapping `LionInputTel`, with
  `.allowedRegions` set to `['NL', 'BE', 'DE']`. Its final message says it "did not add the
  `PhoneUtilManager.loadComplete` readiness wait" and left out `h-output`. It did not remove the import.
- **Classification: model-behaviour.** The doc's example uses `PhoneUtilManager` only for the helper the
  deliverable drops. The import was left behind. The check is correct: an unused import is unused.
- **Keyword trap:** the failing check name matches `/import/`, so a keyword rule would label it `docs-gap`.
  The transcript does not support that.
- **Not reproduced:** the 09:54 diagnosis run scored 3/3 at 100%. Across the two runs the cell failed 1 of 6
  samples. The cause is intermittent, and I cannot say from these runs how often it recurs.

## What this diagnosis does not establish

- Whether composing `LionSwitch` yields a visible info message. Sample 1 and sample 2 did not verify this, and the
  checks do not test rendering.
- The suffix/prefix placement. No check verifies it, and no sample built a working composed version.
- Whether the tel failure recurs. It did not in the 09:54 run.
