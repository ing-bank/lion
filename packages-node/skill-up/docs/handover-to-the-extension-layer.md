# Handover: run this skill-quality harness in the extension layer

This document is written so that an agent working in the **extension layer** (the `@lion/portal` /
extension-layers effort, a separate chat session) can do the same thing this package does, without
re-reading this chat: measure the quality of a generated skill, fix the documentation it came from,
and keep the two in sync.

## The one-sentence summary

The docs are the single source of truth. The skill is a build output of the docs. Quality of that
output is measured by running scenarios against a real model, scored on two independent axes
(convention checks on the produced file, and behaviour checks that mount it in a real browser), and
every score traces back to a row in a ledger.

## What exists today (in `@lion/ui`)

- `packages/ui/scripts/skills-generation/generate-skills.mjs` builds the `lion-ui` skill from
  `docs/`, with `npm run skills:generate`. It writes an index, per-component references, a
  per-component subclasser companion, and it strips demo-only material.
- `npm run skills:check` is the gate: it regenerates and fails if the tree is dirty, plus `cem:check`,
  the skill-check tests, `scenario-docs.json` and the use-case coverage page.
- `packages/ui/custom-elements.json` (the CEM) is what the generator reads. If a type is not
  resolvable in the manifest, the skill cannot show it — see "Pitfalls" below.
- Synonyms live in the skill **index** for routing (`packages/ui/scripts/lib/component-synonyms.mjs`).
  Prompts stay realistic user scenarios; never leak component vocabulary into a prompt that is
  supposed to test routing.

## What this package adds (the harness)

- `src/scenarios/` derives one scenario per documented use case (`useCases.ts`, from `use-cases.md`
  sections), plus hand-authored scenarios (`lionUi.ts`, `manual.ts`, `runs.ts`).
- Two axes per cell: **convention** (static checks on the produced file: exists, exports the class,
  imports the documented entrypoint, resolves, no unused imports, no extra files, never a global
  define entrypoint, consumes rather than subclasses) and **behaviour** (a real browser mounts the
  produced code and asserts the documented behaviour).
- `src/behaviour/runner.ts` runs the behaviour specs; `src/report/ledger.ts` writes
  `results/ledger.json`; `src/report/docsPage.ts` renders the quality page.
- CLI: `node src/cli.ts sweep --provider … --models … --samples 3 --behaviour --docs` measures,
  publishes the ledger and the page. `--scenario` is a **substring** match, so use exact names.

## The four rules that keep it honest

1. **Never average routes.** A model route and an agent route are separate rows (`provider` and
   `subject` are part of the key). Never quote a blended number.
2. **n/a is not 0.** A run that wrote nothing is a no-op: it is excluded from the score, and shown
   as n/a. Never let it count as zero, and never let it disappear silently.
3. **Only cite n ≥ 3.** One sample of a stochastic model is a coin toss (0, 100, 0, 100 is normal).
4. **Fix the source, never tune to the model.** If a measurement fails, decide whether it is
   (a) a docs/skill gap, (b) a harness defect, or (c) model behaviour — with evidence from the
   produced file. Fix (a) and (b) at the source; report (c) as a finding. Never weaken an assertion
   to make a cell pass, and never soften a check to raise a score.

## How a round goes (the loop that produced 26 → 3 failing cells)

1. **Measure**: run the sweep at n=3 with behaviour, on a cached route if available.
2. **Attribute**: for each cell below 100%, read the produced file in the sandbox and decide
   (a)/(b)/(c). Group cells that share a cause — one cause is worth more than twenty stories.
3. **Fix** the docs or the harness. A docs fix means: edit the doc at the source, regenerate the
   skill, and re-measure the affected cells.
4. **Gate**: `npm run skills:check` plus the package tests, then commit.

## Pitfalls found the hard way (do not rediscover these)

- A behaviour spec must never build an element through `document.createElement(tag)` or
  `new Class()` against the **global** registry: the skill teaches `ScopedElementsMixin`, so a
  consumer-correct file is never registered globally. Build the fresh reference through a
  `ScopedElementsMixin(LitElement)` host that declares the class in its own scoped registry.
- An assertion that can never fail when the feature is missing is worse than no assertion. A
  never-passing probe is a measurement bug: it hides that the real assertions never ran.
- Timing: Popper attaches asynchronously. Wait for `data-popper-placement` before measuring geometry
  — or exclude placement assertions from a config-only tier.
- Interaction is not initial configuration. Typing-to-narrow, hover, long-press and scrolling belong
  in an interaction tier, not in "does the component honour its documented configuration". Keep an
  explicit, documented exclusion list with a reason per entry, and a test that keeps it honest.
- When a type like `config: Partial<OverlayConfig>` is not resolved into the CEM, the config members
  are invisible to the skill. Enrich the manifest (`packages/ui/scripts/cem.js` already runs the
  type parser with a real TS program) rather than writing the shape into prose.
- Parallel agent runs break the OAuth refresh (`another Claude Code process is refreshing it`).
  Run one at a time. The access token lasts ~11 hours, the refresh token ~28 days.

## What an extension layer must bring

- Its own docs as the SSOT, and its own generator + gate (`skills:generate` / `skills:check`
  equivalents). No skill may be edited by hand.
- Its own scenario derivation from its own `use-cases.md` headings, and its own CEM if its
  components ship their own manifest.
- The same rules, ledger shape and exclusion-list discipline, so the two layers' numbers stay
  comparable.
- Its own prompt/route separation: synonyms in the index, realistic prompts only.
