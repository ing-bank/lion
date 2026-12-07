---
parts:
  - Node Tools
title: 'recursive-skill-improvement: quality'
eleventyNavigation:
  key: Node Tools >> recursive-skill-improvement quality
  parent: Node Tools >> recursive-skill-improvement
  title: Quality
  order: 20
---

# recursive-skill-improvement: quality

> Generated from `packages-node/recursive-skill-improvement/results/ledger.json` by `npm run eval:docs -w packages-node/recursive-skill-improvement`. Do not edit by hand.

Scores are the recursive-skill-improvement convention checks plus behaviour in a real browser, on small isolated scenarios. They say whether the skill produced working code for **these** prompts, not how good the skill is in general.

`Rev` is the skill revision the row was measured against — the git tree hash of the skill directory, so it changes when the skill does and not when an unrelated commit lands. A scenario can hold rows from more than one revision; they are listed newest first, and only rows on the same revision are comparable.

`Prompt` is the prompt version: a short hash of what the scenario is scored against (its prompt, starting files, golden, checks and behaviour test). Changing any of them is a new measurement, so it is a new row, and the row it replaces stays on this page. `unversioned` marks a row measured before prompt versions were recorded. The `History` column marks the current row of each cell and counts the older measured rows it supersedes.

`Route` is the provider and the subject. `openai-compatible` is a raw model call through an OpenAI-compatible endpoint (`model`); `anthropic-compatible` is the same kind of call through the Anthropic Messages shape, with prompt caching (`model`); `copilot` and `claude-code` are agent runtimes that bring their own prompt and plan (`agent`). A number is only ever read against its own route. `unknown` marks a row written before the route was recorded: it is kept, it is never assigned a route, and it is left out of the live picture. The metered routes are priced; a subscription route shows no cost.

Ledger updated: 2026-12-07T22:02:05.785Z

## Live picture

Each route is its own group: nothing is averaged or summed across routes. Newest measured (n>0) row per route × model × scenario, retired models excluded.

- **anthropic-compatible · model**: 227 live cell(s) — **225 at 100%**, 2 below 100%. Cost: $1.88 over 227 priced cell(s).
- **claude-code · agent**: 1 live cell(s) — **0 at 100%**, 1 below 100%. Subscription route, not priced: the CLI's notional cost is not recorded, so no cost is shown or summed.
- **openai-compatible · model**: 217 live cell(s) — **215 at 100%**, 2 below 100%. Cost: $4.91 over 212 priced cell(s); 5 unpriced cell(s) are not counted as $0.
- **`unknown` (legacy)**: 145 measured row(s) across 49 cell(s), written before the route was recorded. They are kept and shown in the tables marked `unknown`, and are left out of every route above; they are not assigned a route.

292 live cell(s) also have older measured rows for an earlier prompt version or skill revision; those rows are kept, marked `superseded` in their scenario table, and counted in the `History` column.

## component/accordion (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7bee2bb` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7bee2bb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,010 | $0.0092 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e5419a3` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 53,643 | $0.0088 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 65,624 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,719 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,903 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/accordion-run (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e7968c2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e7968c2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7de6620` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,244 | $0.0074 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,975 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 68,551 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 50,015 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/button (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `153dd2d` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `153dd2d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,552 | $0.0036 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `49e356d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,333 | $0.0048 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 84,082 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,942 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,493 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/calendar (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bb4dcd3` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bb4dcd3` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,122 | $0.0054 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `14c629f` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,301 | $0.0081 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 67,661 | $0.03 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 119,557 | $0.06 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 140,841 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 132,468 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 59,488 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/checkbox-group (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8adaa5e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8adaa5e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,290 | $0.0070 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7291d57` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,494 | $0.0057 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 85,249 | $0.04 | `ea05f86` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 116,263 | $0.06 | `578381a` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 107,996 | $0.06 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 57,884 | no published rate | `d17f055` | **current** |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 0 | 63,657 | $0.01 | `7f45d90` | superseded |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 135,993 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 199,779 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 108,015 | unknown route — not priced | `166718c` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **0.0%** | 0.0% | 0.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 122,821 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/collapsible (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `33e22ff` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `33e22ff` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 28,097 | $0.0032 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c6dc583` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,725 | $0.0038 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 66,454 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 74,925 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,634 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/combobox (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `14bde41` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `14bde41` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 123,763 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `30a5418` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 102,594 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 117,489 | $0.04 | `868a313` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 162,680 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 130,634 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 181,004 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/dialog (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `db8d514` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `db8d514` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,653 | $0.0060 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d7f6579` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 71,748 | $0.0088 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 78,277 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 71,299 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,044 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/drawer (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0887b1c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0887b1c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 40,389 | $0.0054 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ec16977` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 40,269 | $0.0054 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 61,796 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 62,874 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 89,477 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/fieldset (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7414bc2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7414bc2` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,306 | $0.0073 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `80cd321` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,101 | $0.0089 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 170,201 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 109,924 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 71,997 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/form (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9e5713c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9e5713c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 116,661 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `076879e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 142,397 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 124,198 | $0.06 | `b9cf47e` | **current** · 5 older |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,265 | no published rate | `fcc7e1a` | **current** |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 165,677 | $0.08 | `ea05f86` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 5 | 5/5 | 5/5 | 0 | 192,304 | $0.15 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 280,659 | $0.13 | `709dd6c` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 292,299 | $0.15 | `578381a` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 208,605 | $0.10 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 295,076 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 77,343 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,641 | unknown route — not priced | `166718c` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **66.7%** | 0.0% | 100.0% | 0.5 | 3 | 2/3 | 3/3 | 0 | 101,664 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a46be47` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a46be47` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,691 | $0.0033 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `81222bd` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,860 | $0.0040 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 61,898 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 67,165 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,861 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-amount (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1f65c86` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1f65c86` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,347 | $0.0041 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5dddb79` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 40,226 | $0.0051 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 73,909 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 80,109 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 60,356 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-amount-dropdown (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `be0210c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `be0210c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 52,757 | $0.0072 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7a49ad0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,979 | $0.0058 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 110,852 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 114,450 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,624 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-date (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `584b43c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `584b43c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,040 | $0.0051 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8721c27` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,540 | $0.0032 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,115 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,578 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,116 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-datepicker (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `97acd8c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `97acd8c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 67,624 | $0.0084 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1d6fdf4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 59,615 | $0.0086 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,096 | $0.03 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 209,890 | $0.10 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 118,791 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 86,079 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **66.7%**² | 0.0% | 100.0% | 0.5 | 3 | 2/3 | 2/3 | 0 | 50,569 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-email (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `15521b6` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `15521b6` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,019 | $0.0036 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a0c930e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,533 | $0.0044 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 142,211 | $0.07 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 164,748 | $0.08 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 114,642 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 48,776 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,173 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-file (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6788d4d` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6788d4d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 68,858 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e053efa` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,834 | $0.0098 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 80,238 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 97,144 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,193 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-iban (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `84fa1f6` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `84fa1f6` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,108 | $0.0048 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f1aff93` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,683 | $0.0057 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 95,168 | $0.05 | `ea05f86` | **current** |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `claude-code · agent` | unversioned | **80.0%** | 80.0% | 80.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 222,247 | subscription — not priced | `7f45d90` | **current** |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 73,175 | unknown route — not priced | `7f45d90` | legacy · not aggregated |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 68,656 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 76,093 | unknown route — not priced | `1b90deb` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 69,094 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,978 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-range (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9b6d68d` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9b6d68d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,265 | $0.0060 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0723280` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,684 | $0.0052 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 82,238 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,409 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,384 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-stepper (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d338dca` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d338dca` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 53,217 | $0.0067 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9f6c0a3` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,132 | $0.0060 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 95,218 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 69,803 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,674 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-tel (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e71d346` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e71d346` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 53,968 | $0.0087 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ae2bb15` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,865 | $0.0062 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 155,068 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 97,688 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,600 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/input-tel-dropdown (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2036c01` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2036c01` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,670 | $0.0086 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3b6306d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,987 | $0.0064 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 119,810 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 118,614 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,555 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/listbox (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `db5773e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `db5773e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,210 | $0.0064 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `75d52ef` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,564 | $0.0064 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,429 | $0.04 | `ea05f86` | **current** · 4 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 114,522 | $0.05 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 74,913 | $0.04 | `709dd6c` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 134,574 | $0.07 | `578381a` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,098 | $0.03 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 215,554 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 159,893 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 89,251 | unknown route — not priced | `166718c` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **66.7%** | 0.0% | 100.0% | 0.5 | 3 | 2/3 | 3/3 | 0 | 95,408 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/menu (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `53c6877` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `53c6877` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 52,143 | $0.0076 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1e38e3f` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,379 | $0.0071 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,853 | no published rate | `fcc7e1a` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 50,346 | no published rate | `ea05f86` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 107,281 | $0.05 | `ea05f86` | **current** · 6 older |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 68,314 | no published rate | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 5 | 5/5 | 5/5 | 0 | 77,180 | $0.06 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,418 | $0.04 | `ca785a4` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **66.7%** | 0.0% | 100.0% | 0.5 | 3 | 0/3 | 3/3 | 0 | 93,050 | $0.05 | `709dd6c` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 157,390 | $0.08 | `578381a` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 261,082 | $0.13 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,002 | no published rate | `d17f055` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 0 | 144,862 | $0.02 | `7f45d90` | superseded |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 305,297 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 5 | — | 5/5 | 0 | 101,294 | unknown route — not priced | `5e6fda9` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 114,353 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 3 | — | 0/3 | 0 | 65,507 | unknown route — not priced | `166718c` | legacy · not aggregated |

## component/pagination (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `774a364` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `774a364` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,946 | $0.0052 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7785a56` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,779 | $0.0060 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 82,110 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,977 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,471 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/progress-indicator (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3eaa64c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3eaa64c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,776 | $0.0036 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `334b00b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,943 | $0.0050 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 21,860 | no published rate | `fcc7e1a` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | 0/3 | 3/3 | 0 | 19,616 | no published rate | `ea05f86` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 76,413 | $0.04 | `ea05f86` | **current** · 4 older |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **83.3%** | 83.3% | 83.3% | 0.0 | 3 | 0/3 | 3/3 | 0 | 19,143 | no published rate | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 5 | 4/5 | 5/5 | 0 | 80,020 | $0.06 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 83,547 | $0.04 | `709dd6c` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 88,966 | $0.05 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 0/3 | 3/3 | 0 | 21,369 | no published rate | `d17f055` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **80.0%** | 80.0% | 80.0% | 0.0 | 1¹ | 0/1 | 1/1 | 0 | 53,748 | $0.0090 | `7f45d90` | superseded |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **80.0%** | 80.0% | 80.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 52,867 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,279 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 30,757 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/radio-group (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `efb7c9b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `efb7c9b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,494 | $0.0076 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a1f71e9` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,834 | $0.0081 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 68,076 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 108,957 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,445 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/select (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `aaf1203` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `aaf1203` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,052 | $0.0051 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `18810c9` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,142 | $0.0055 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 119,182 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 77,732 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,418 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/select-rich (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `76955f7` | **94.9%** | 84.6% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 121,276 | $0.02 | `30877bd` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `76955f7` | **94.9%** | 84.6% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 74,037 | $0.01 | `b0f60ce` | superseded |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5aa1075` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 111,744 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,891 | $0.03 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 71,668 | $0.03 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 138,319 | $0.07 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 147,298 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 86,778 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 79,454 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/steps (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `dbbcd62` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `dbbcd62` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 69,132 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7a69030` | **89.7%** | 84.6% | 100.0% | 0.1 | 3 | 1/3 | 3/3 | 0 | 49,099 | $0.0079 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 94,184 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,390 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,474 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/switch (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c4ce50c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c4ce50c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,768 | $0.0050 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4c1e258` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,030 | $0.0050 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 52,817 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 63,438 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,720 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/tabs (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2f55068` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2f55068` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,970 | $0.0041 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c41ed88` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,681 | $0.0050 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 50,882 | $0.02 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 74,873 | $0.04 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 60,873 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 70,484 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 47,073 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/textarea (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0dace6b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0dace6b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,955 | $0.0043 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0b7a659` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,014 | $0.0042 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 65,550 | $0.03 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,945 | $0.05 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 87,292 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,566 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,308 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## component/tooltip (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9a4e4dc` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9a4e4dc` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,266 | $0.0068 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0f0206e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,161 | $0.0053 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 101,550 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 29,516 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,822 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## field/iban-field (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,145 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## form/iban-in-form (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7b1ebf2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7b1ebf2` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 87,931 | $0.0086 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7b2595d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 69,638 | $0.0093 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,332 | $0.02 | `b9cf47e` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 80,401 | $0.04 | `ea05f86` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 83,122 | $0.04 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 126,820 | $0.06 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | **97.0%** | 90.9% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 100,501 | unknown route — not priced | `7f45d90` | legacy · not aggregated |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 96,163 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 194,609 | unknown route — not priced | `1b90deb` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 83,674 | unknown route — not priced | `3a54364` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 138,730 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 93,782 | unknown route — not priced | `451cadf` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 106,622 | unknown route — not priced | `9d07772` | legacy · not aggregated |

## integration/mortgage-calculator (integration)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2ade7e1` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2ade7e1` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2ade7e1` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 91,017 | $0.02 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 114,824 | $0.04 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |

## integration/native-form-to-lion-form (integration)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2b7c257` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2b7c257` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 114,486 | $0.0061 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5fc1aa1` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 189,683 | $0.03 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 130,514 | $0.04 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 164,895 | $0.06 | `0958d28` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 164,727 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 121,338 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **71.4%** | 71.4% | 71.4% | 0.0 | 3 | — | 3/3 | 0 | 181,768 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## repair/iban-field (repair)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `02ec488` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `02ec488` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 84,630 | $0.0078 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `02ec488` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 77,830 | $0.0099 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 76,454 | $0.02 | `0958d28` | **current** |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,867 | $0.03 | `b9cf47e` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,088 | $0.03 | `ea05f86` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 78,633 | $0.04 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 136,114 | $0.07 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 118,948 | unknown route — not priced | `7f45d90` | legacy · not aggregated |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 231,179 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 141,057 | unknown route — not priced | `1b90deb` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **99.5%** | 98.5% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 157,597 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **92.8%** | 92.8% | 92.8% | 0.0 | 3 | 3/3 | 3/3 | 0 | 135,732 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## system/core (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `882dc9f` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 61,217 | $0.0089 | `30877bd` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `882dc9f` | **93.3%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 116,439 | $0.01 | `b0f60ce` | superseded |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `70a2bf2` | **93.3%** | 90.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 85,964 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **93.3%** | 90.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 97,141 | $0.03 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 324,804 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 101,397 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 96,593 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## system/form (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a9e24c6` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a9e24c6` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 191,175 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ae7bcfb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 127,018 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 124,050 | $0.04 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 133,509 | $0.06 | `b9cf47e` | **current** · 5 older |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 61,717 | no published rate | `fcc7e1a` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **88.9%** | 88.9% | 88.9% | 0.0 | 3 | — | 3/3 | 0 | 72,029 | no published rate | `ea05f86` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 119,346 | $0.06 | `ea05f86` | superseded |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **92.6%** | 88.9% | 100.0% | 0.1 | 3 | — | 3/3 | 0 | 53,960 | no published rate | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 111,479 | $0.05 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **66.7%** | 0.0% | 100.0% | 0.5 | 3 | — | 3/3 | 0 | 141,856 | $0.07 | `578381a` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **95.2%** | 85.7% | 100.0% | 0.1 | 3 | — | 3/3 | 0 | 162,371 | $0.08 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `openai-compatible · model` | unversioned | **95.2%** | 85.7% | 100.0% | 0.1 | 3 | — | 3/3 | 0 | 63,562 | no published rate | `d17f055` | superseded |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | — | 1/1 | 0 | 234,631 | $0.04 | `7f45d90` | superseded |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 236,392 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 259,030 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 220,707 | unknown route — not priced | `166718c` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **33.3%** | 0.0% | 100.0% | 0.5 | 3 | — | 3/3 | 0 | 147,312 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## system/icon (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0248687` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0248687` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,784 | $0.0066 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e675410` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,737 | $0.0070 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,723 | $0.02 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 82,673 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 68,568 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,003 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## system/localize (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ac04bee` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ac04bee` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 91,206 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `510d22a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 77,878 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 89,182 | $0.03 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 73,224 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 74,789 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 55,027 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## system/overlays (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0c67af6` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0c67af6` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 97,385 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ba0dc23` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,543 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,588 | $0.03 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `0958d28` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 170,277 | $0.08 | `ea05f86` | **current** · 2 older |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **88.9%** | 88.9% | 88.9% | 0.0 | 3 | — | 3/3 | 0 | 171,128 | $0.08 | `45a6365` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **85.7%** | 85.7% | 85.7% | 0.0 | 3 | — | 3/3 | 0 | 107,752 | $0.05 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `f50d5ca` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **85.7%** | 85.7% | 85.7% | 0.0 | 3 | — | 3/3 | 0 | 129,311 | unknown route — not priced | `cfa84f5` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `1b90deb` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `5e6fda9` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `3a54364` | — |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 94,007 | unknown route — not priced | `3f8ac1e` | legacy · not aggregated |
| `deepseek-v4-flash` † | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 64,491 | unknown route — not priced | `3df6d83` | legacy · not aggregated |

## use-case/accordion--default-accordion-collapsed (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `403d65d` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `403d65d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,533 | $0.0043 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4b48bf7` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,580 | $0.0073 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,492 | $0.01 | `0958d28` | **current** |

## use-case/accordion--distribute-new-elements (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0b5a3e0` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0b5a3e0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,057 | $0.0080 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6394668` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 56,356 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 74,557 | $0.03 | `0958d28` | **current** |

## use-case/accordion--exclusive (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8290021` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8290021` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,245 | $0.0075 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c530cea` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,459 | $0.0061 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 49,035 | $0.02 | `0958d28` | **current** |

## use-case/accordion--expanded (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `13023f4` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `13023f4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 47,846 | $0.0074 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7f824a7` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,928 | $0.0048 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,592 | $0.01 | `0958d28` | **current** |

## use-case/accordion--multiline-header (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ed0bb1d` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ed0bb1d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,171 | $0.0052 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a455044` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,551 | $0.0063 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,701 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 26,333 | $0.0095 | `0958d28` | superseded |

## use-case/accordion--slots-order (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5fe5e59` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5fe5e59` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,852 | $0.0067 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d0110e7` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,625 | $0.0054 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,592 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 101,393 | $0.03 | `0958d28` | superseded |

## use-case/button--considerations (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2a3effc` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2a3effc` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,067 | $0.0067 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d4efd9d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 70,674 | $0.0084 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 71,815 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 73,249 | $0.02 | `0958d28` | superseded |

## use-case/button--disabled-button (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e35bda7` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e35bda7` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,992 | $0.0041 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ff0cc35` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,235 | $0.0025 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,108 | $0.01 | `0958d28` | **current** |

## use-case/button--icon-button (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e87fc4e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e87fc4e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,080 | $0.0072 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `59bc1cb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 54,128 | $0.0074 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,255 | $0.01 | `0958d28` | **current** |

## use-case/button--icon-only-button (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e71d830` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e71d830` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 53,773 | $0.0066 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a46278c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,674 | $0.0058 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 39,374 | $0.01 | `0958d28` | **current** |

## use-case/button--minimum-click-area (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a867a4a` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a867a4a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,426 | $0.0040 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a606c99` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,316 | $0.0038 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,643 | $0.01 | `0958d28` | **current** |

## use-case/button--multiple-buttons-inline (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `13e5eb1` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `13e5eb1` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,485 | $0.0043 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a677c67` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,636 | $0.0030 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,583 | $0.01 | `0958d28` | **current** |

## use-case/button--usage-with-native-form (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8887dbe` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8887dbe` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 93,898 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0d974a0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 95,286 | $0.0098 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 92,929 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 84,010 | $0.03 | `0958d28` | superseded |

## use-case/button--with-click-handler (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `21a13e0` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `21a13e0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,366 | $0.0032 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `022c350` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,253 | $0.0025 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,269 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,000 | $0.01 | `0958d28` | superseded |

## use-case/calendar--central-date (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `225aed2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `225aed2` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 34,496 | $0.0041 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2684e6e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 34,408 | $0.0040 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,237 | $0.01 | `0958d28` | **current** |

## use-case/calendar--controlling-focus (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1f20fd4` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1f20fd4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,059 | $0.0041 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1112f81` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,484 | $0.0055 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 38,987 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 79,226 | $0.03 | `0958d28` | superseded |

## use-case/calendar--limiting-selectable-values (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b1fb390` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b1fb390` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,384 | $0.0055 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2e36c66` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,939 | $0.0056 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,938 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 166,116 | $0.05 | `0958d28` | superseded |

## use-case/calendar--selected-date (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f4df98b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f4df98b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,994 | $0.0049 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2c575a9` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,283 | $0.0055 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 44,897 | $0.01 | `0958d28` | **current** |

## use-case/checkbox-group--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8d59832` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8d59832` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 52,594 | $0.0080 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3876fc3` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 59,092 | $0.0080 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 39,698 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 35,813 | $0.01 | `0958d28` | superseded |

## use-case/checkbox-group--event (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8bc2bdd` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8bc2bdd` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 71,897 | $0.0096 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b62bdab` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,718 | $0.0053 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 63,284 | $0.02 | `0958d28` | **current** |

## use-case/checkbox-group--example (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8a67c62` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8a67c62` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 68,021 | $0.0087 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0c604c4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 48,892 | $0.0072 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 57,183 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 20,432 | $0.0071 | `0958d28` | superseded |

## use-case/checkbox-group--help-text (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `dedff46` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `dedff46` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,166 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9bd7ba5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,583 | $0.0067 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,054 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 29,288 | $0.0099 | `0958d28` | superseded |

## use-case/checkbox-group--indeterminate (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3a6fd47` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3a6fd47` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,682 | $0.0075 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `804c09a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,583 | $0.0075 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 49,895 | $0.02 | `0958d28` | **current** |

## use-case/checkbox-group--label (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f4adb31` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f4adb31` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 40,175 | $0.0062 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `48c2754` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,595 | $0.0065 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 54,742 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 38,654 | $0.01 | `0958d28` | superseded |

## use-case/checkbox-group--model-value (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `39085d5` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `39085d5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 50,955 | $0.0078 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `72c853b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,026 | $0.0088 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,261 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 70,901 | $0.02 | `0958d28` | superseded |

## use-case/checkbox-group--pre-select (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c878851` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c878851` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,979 | $0.0052 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cd30928` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 40,193 | $0.0055 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 66,029 | $0.02 | `0958d28` | **current** |

## use-case/checkbox-group--the-name-attribute (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `941cecd` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `941cecd` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,618 | $0.0039 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f838f42` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,678 | $0.0059 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 39,750 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 30,656 | $0.01 | `0958d28` | superseded |

## use-case/collapsible--default-open (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `693ad74` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `693ad74` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,440 | $0.0032 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `28d8e51` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 27,725 | $0.0022 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 60,816 | $0.02 | `0958d28` | **current** |

## use-case/collapsible--events (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `51aefb4` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `51aefb4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,475 | $0.0041 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `06b2a4a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 28,317 | $0.0033 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,820 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 114,752 | $0.04 | `0958d28` | superseded |

## use-case/collapsible--methods (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7c3496a` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7c3496a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,168 | $0.0040 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `86c39b8` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,982 | $0.0040 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,498 | $0.01 | `0958d28` | **current** |

## use-case/combobox--autocomplete (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bb66854` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bb66854` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 143,314 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `da6825b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 149,856 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 90,660 | $0.03 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 124,350 | $0.04 | `0958d28` | superseded |

## use-case/combobox--complex-options (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1279f90` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1279f90` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 101,561 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2a14f32` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 150,389 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 116,267 | $0.04 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 103,534 | $0.03 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 111,835 | $0.04 | `0958d28` | superseded |

## use-case/combobox--disabled-option (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ee55ad0` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ee55ad0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 84,579 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5fbb962` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 107,327 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 117,343 | $0.04 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 59,971 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 62,256 | $0.02 | `0958d28` | superseded |

## use-case/combobox--invoker-button (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `956ed50` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `956ed50` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 119,723 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b499181` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 89,697 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 78,767 | $0.03 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 59,315 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 45,916 | $0.02 | `0958d28` | superseded |

## use-case/combobox--listbox-compatibility (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8745f45` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8745f45` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 78,559 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `257cdd9` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,780 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 106,374 | $0.03 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 39,712 | $0.01 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 54,452 | $0.02 | `0958d28` | superseded |

## use-case/combobox--match-mode (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3f481ab` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3f481ab` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 99,675 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5a41b4c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 120,275 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 103,682 | $0.03 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 129,605 | $0.04 | `0958d28` | superseded |

## use-case/combobox--multiple-choice (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `fd86f16` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `fd86f16` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 124,363 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `758735e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 101,642 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 131,697 | $0.04 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 57,473 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 53,924 | $0.02 | `0958d28` | superseded |

## use-case/combobox--narrow-a-long-list-by-typing (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6da06b0` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6da06b0` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7accf9c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 117,480 | $0.01 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 111,179 | $0.04 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 96,881 | $0.03 | `0958d28` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 118,988 | $0.06 | `ea05f86` | **current** |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | n/a - interaction, not initial configuration | 1/1 | 0 | 125,625 | unknown route — not priced | `f50d5ca` | legacy · not aggregated |

## use-case/combobox--options (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `08a8396` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `08a8396` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 131,825 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `47c2d6e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 100,162 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 101,173 | $0.03 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 73,009 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 55,255 | $0.02 | `0958d28` | superseded |

## use-case/combobox--readonly-option (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bb4cee8` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bb4cee8` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 139,790 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1e73c1c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 115,698 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 101,804 | $0.03 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 36,911 | $0.01 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 51,991 | $0.02 | `0958d28` | superseded |

## use-case/combobox--require-option-match (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2efe76f` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2efe76f` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,041 | $0.0098 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2af6cac` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 122,572 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 111,509 | $0.04 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 120,198 | $0.04 | `0958d28` | superseded |

## use-case/combobox--server-interaction (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `050aa91` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `050aa91` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 101,165 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c77af39` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 117,170 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 138,107 | $0.05 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 60,153 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 36,680 | $0.01 | `0958d28` | superseded |

## use-case/combobox--suggest-while-you-type (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `07c0907` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `07c0907` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `10500ee` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 85,961 | $0.01 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 103,411 | $0.03 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 104,683 | $0.03 | `0958d28` | superseded |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `ea05f86` | — |
| `deepseek-v4-1-flash` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 119,797 | $0.06 | `ea05f86` | **current** |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `45a6365` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `ca785a4` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `709dd6c` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `578381a` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `d17f055` | — |
| `claude-haiku-4-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `7f45d90` | — |
| `deepseek-v4-1-flash` | `unknown` (legacy) | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | n/a - interaction, not initial configuration | 1/1 | 0 | 81,531 | unknown route — not priced | `f50d5ca` | legacy · not aggregated |

## use-case/combobox--validation (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `017a78c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `017a78c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 82,674 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6ffe0b5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 118,865 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 141,111 | $0.05 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 126,409 | $0.04 | `0958d28` | superseded |

## use-case/dialog--alert-dialog (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c269874` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c269874` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,892 | $0.0052 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9d7f59f` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,861 | $0.0039 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 55,853 | $0.02 | `0958d28` | **current** |

## use-case/dialog--external-trigger (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ac54b96` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ac54b96` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,737 | $0.0086 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `51b68f4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,653 | $0.0062 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 44,474 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 69,071 | $0.02 | `0958d28` | superseded |

## use-case/dialog--other-overrides (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c0c67bc` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c0c67bc` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 32,960 | $0.0033 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cc2232c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 42,491 | $0.0065 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 64,168 | $0.02 | `0958d28` | **current** |

## use-case/dialog--placement-overrides (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `69aca13` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `69aca13` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 65,688 | $0.0094 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `03493a0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 53,080 | $0.0079 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,099 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 87,905 | $0.03 | `0958d28` | superseded |

## use-case/drawer--events (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1a78a77` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1a78a77` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 40,549 | $0.0057 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5807e3f` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,919 | $0.0055 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,925 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 80,160 | $0.03 | `0958d28` | superseded |

## use-case/drawer--methods (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8e8d447` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8e8d447` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,924 | $0.0055 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ef34a8a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,825 | $0.0060 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,655 | $0.01 | `0958d28` | **current** |

## use-case/drawer--opened (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `af7322a` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `af7322a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,118 | $0.0051 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a233b0a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,838 | $0.0048 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,208 | $0.01 | `0958d28` | **current** |

## use-case/drawer--positioning (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ed77e6a` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ed77e6a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,475 | $0.0066 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6d406d7` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 36,184 | $0.0051 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,101 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 110,268 | $0.04 | `0958d28` | superseded |

## use-case/fieldset--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b979bd4` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b979bd4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,118 | $0.0056 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3d6bc68` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 51,610 | $0.0067 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,082 | $0.01 | `0958d28` | **current** |

## use-case/fieldset--nesting-fieldsets (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7a00601` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7a00601` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 47,794 | $0.0075 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `eb20d8c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,853 | $0.0076 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,537 | $0.02 | `0958d28` | **current** |

## use-case/fieldset--validation (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `061fdd4` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `061fdd4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 67,562 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `025dc4a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 115,801 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 97,714 | $0.03 | `0958d28` | **current** |

## use-case/fieldset--with-data (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3d9c945` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3d9c945` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 47,522 | $0.0066 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e59883e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,948 | $0.0080 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 70,619 | $0.02 | `0958d28` | **current** |

## use-case/form--prefilled-data (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d63e372` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d63e372` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 101,901 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f621804` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 126,587 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 103,273 | $0.03 | `0958d28` | **current** |

## use-case/form--sub-forms (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9a4d577` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9a4d577` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 127,531 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9565d36` | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 81,187 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 112,380 | $0.04 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 74,612 | $0.03 | `0958d28` | superseded |

## use-case/form--submit-reset (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f8f917b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f8f917b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 139,406 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3573da6` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 163,939 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 86,024 | $0.03 | `0958d28` | **current** |

## use-case/form--umbrella-form (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `04504aa` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `04504aa` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 1,752,747 | $0.17 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `40d68a8` | **100.0%**² | 100.0% | 100.0% | 0.0 | 3 | 2/2 | 2/3 | 0 | 2,280,444 | $0.21 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 92,412 | $0.03 | `0958d28` | **current** |

## use-case/icon--accessibility (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c29c9aa` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c29c9aa` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 30,128 | $0.0039 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b924597` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 31,151 | $0.0029 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,337 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 31,895 | $0.01 | `0958d28` | superseded |

## use-case/icon--icon-sets (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `be44fab` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `be44fab` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 76,726 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6e3378e` | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 40,817 | $0.0061 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,708 | $0.01 | `0958d28` | **current** |

## use-case/icon--styling (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1236c01` | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,613 | $0.0037 | `30877bd` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1236c01` | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 61,859 | $0.0078 | `b0f60ce` | superseded |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cfb92c8` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 31,356 | $0.0033 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 65,853 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 70,043 | $0.02 | `0958d28` | superseded |

## use-case/input--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3a7bff5` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3a7bff5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,151 | $0.0032 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `43eae70` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,179 | $0.0030 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 29,133 | $0.0097 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,175 | $0.01 | `0958d28` | superseded |

## use-case/input--help-text (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bc30531` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bc30531` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3bf1f4a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,004 | $0.0036 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,951 | $0.02 | `0958d28` | **current** |

## use-case/input--label (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4b5f135` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4b5f135` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,452 | $0.0034 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d9a134a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,113 | $0.0026 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,071 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 30,137 | $0.01 | `0958d28` | superseded |

## use-case/input--label-sr-only-a11y (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ed4e566` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ed4e566` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,799 | $0.0043 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e58013a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,896 | $0.0039 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,910 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,609 | $0.01 | `0958d28` | superseded |

## use-case/input--prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7d20224` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7d20224` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 28,992 | $0.0011 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f6d2242` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,787 | $0.0035 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 29,305 | $0.0098 | `0958d28` | **current** |

## use-case/input--read-only (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `763c6c2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `763c6c2` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,500 | $0.0032 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a82653d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,800 | $0.0043 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,839 | $0.01 | `0958d28` | **current** |

## use-case/input-amount--faulty-prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ca9a9c0` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ca9a9c0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,314 | $0.0035 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a2ae127` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,266 | $0.0034 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,247 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 75,323 | $0.02 | `0958d28` | superseded |

## use-case/input-amount--force-digits-as-input (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `31f4df8` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `31f4df8` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 37,449 | $0.0017 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6df05ac` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,327 | $0.0035 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 34,744 | $0.01 | `0958d28` | **current** |

## use-case/input-amount--force-locale (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7874889` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7874889` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 59,453 | $0.0091 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1314ce3` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 59,544 | $0.0092 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 65,773 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 70,841 | $0.02 | `0958d28` | superseded |

## use-case/input-amount--modifying-the-amount-of-decimals (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bf2dc14` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bf2dc14` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 40,386 | $0.0051 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8e54fc0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,918 | $0.0052 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,092 | $0.01 | `0958d28` | **current** |

## use-case/input-amount--negative-number (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d0f6dff` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d0f6dff` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,333 | $0.0041 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4badb91` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,771 | $0.0036 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,755 | $0.02 | `0958d28` | **current** |

## use-case/input-amount--paste-behavior (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cc33f61` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cc33f61` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | n/a - interaction, not initial configuration | 1/1 | 2 | 77,386 | $0.0028 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b5b920f` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 82,864 | $0.0093 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 67,807 | $0.02 | `0958d28` | **current** |

## use-case/input-amount--set-currency (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cd4ee70` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cd4ee70` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,611 | $0.0046 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b3ad3a1` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,668 | $0.0049 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 44,381 | $0.01 | `0958d28` | **current** |

## use-case/input-amount-dropdown--allowed-currencies (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2b0fcc8` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2b0fcc8` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 50,553 | $0.0063 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1390bda` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 34,390 | $0.0046 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,188 | $0.01 | `0958d28` | **current** |

## use-case/input-amount-dropdown--input-amount-dropdown (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e897803` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e897803` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 47,394 | $0.0063 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c275b41` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,987 | $0.0049 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,546 | $0.01 | `0958d28` | **current** |

## use-case/input-amount-dropdown--preferred-currencies (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f2af263` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f2af263` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,520 | $0.0054 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `58f977c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 30,713 | $0.0040 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,688 | $0.01 | `0958d28` | **current** |

## use-case/input-amount-dropdown--suffix-or-prefix (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.9%** | 92.3% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 67,005 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 69,502 | $0.03 | `0958d28` | superseded |

## use-case/input-date--faulty-prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e076c11` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e076c11` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 35,671 | $0.0027 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c4e7437` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,458 | $0.0047 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,399 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 65,392 | $0.02 | `0958d28` | superseded |

## use-case/input-date--is-a-date (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4de84e0` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4de84e0` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 41,499 | $0.0035 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `71fa62c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,624 | $0.0038 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 34,124 | $0.01 | `0958d28` | **current** |

## use-case/input-date--with-maximum-date (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9291717` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9291717` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 30,217 | $0.0040 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9d94990` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,175 | $0.0046 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,518 | $0.01 | `0958d28` | **current** |

## use-case/input-date--with-minimum-and-maximum-date (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cbfcb8b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cbfcb8b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 48,141 | $0.0060 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `95198e1` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 53,856 | $0.0072 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 58,254 | $0.02 | `0958d28` | **current** |

## use-case/input-date--with-minimum-date (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0df7936` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0df7936` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,781 | $0.0057 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `87a19de` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,129 | $0.0068 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 53,004 | $0.02 | `0958d28` | **current** |

## use-case/input-datepicker--accessibility (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a96e01b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a96e01b` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 33,854 | $0.0015 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1905217` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,530 | $0.0037 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,376 | $0.01 | `0958d28` | **current** |

## use-case/input-datepicker--calendar-heading (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `48e486b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `48e486b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,462 | $0.0056 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7dd46d2` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,229 | $0.0049 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 80,377 | $0.03 | `0958d28` | **current** |

## use-case/input-datepicker--disable-specific-dates (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `04c46c5` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `04c46c5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,868 | $0.0071 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0396e54` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,379 | $0.0072 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 50,676 | $0.02 | `0958d28` | **current** |

## use-case/input-datepicker--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0bfda09` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0bfda09` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,524 | $0.0051 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7232cf0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,394 | $0.0042 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,931 | $0.01 | `0958d28` | **current** |

## use-case/input-datepicker--faulty-prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1b6fdfa` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1b6fdfa` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,668 | $0.0031 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `eb16f95` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,648 | $0.0039 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,371 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 78,217 | $0.03 | `0958d28` | superseded |

## use-case/input-datepicker--minimum-and-maximum-date (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c1b393d` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c1b393d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 130,361 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d80aa56` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 143,195 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 95,064 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 65,483 | $0.02 | `0958d28` | superseded |

## use-case/input-datepicker--read-only (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7bd9c99` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7bd9c99` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,117 | $0.0039 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c774899` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,972 | $0.0040 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,409 | $0.01 | `0958d28` | **current** |

## use-case/input-email--custom-validator (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3f12984` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3f12984` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 79,992 | $0.0086 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c50a666` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 86,312 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 79,756 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 134,403 | $0.04 | `0958d28` | superseded |

## use-case/input-email--faulty-prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2c7123b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2c7123b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d6f5301` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 76,962 | $0.01 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 105,126 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 74,140 | $0.02 | `0958d28` | superseded |

## use-case/input-file--events (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3a0549a` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3a0549a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 62,026 | $0.0097 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c5f420a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,756 | $0.0064 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 58,992 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 80,582 | $0.03 | `0958d28` | superseded |

## use-case/input-file--features (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a86bff4` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a86bff4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 209,363 | $0.03 | `b0f60ce` | **current** |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c59a5a3` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `740b947` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 108,736 | $0.04 | `0958d28` | **current** |

## use-case/input-file--parameters (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5aeebda` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5aeebda` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,558 | $0.0072 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `63ead5d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 43,235 | $0.0066 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,560 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 35,745 | $0.01 | `0958d28` | superseded |

## use-case/input-file--usage (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3f873cb` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3f873cb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 66,286 | $0.0092 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `19eb8bc` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 60,947 | $0.0072 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 73,631 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 37,624 | $0.01 | `0958d28` | superseded |

## use-case/input-iban--blacklisted-country (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e40d0a7` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e40d0a7` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,727 | $0.0095 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5c71bb5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 38,518 | $0.0052 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 86,807 | $0.03 | `0958d28` | **current** |

## use-case/input-iban--country-restrictions (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `978f166` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `978f166` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 36,728 | $0.0021 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `aa2a853` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,555 | $0.0074 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 52,935 | $0.02 | `0958d28` | **current** |

## use-case/input-iban--faulty-prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `96690dd` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `96690dd` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b059661` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,983 | $0.0044 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,225 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 92,387 | $0.03 | `0958d28` | superseded |

## use-case/input-iban--prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `01848b0` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `01848b0` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,829 | $0.0039 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a222fe5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,889 | $0.0051 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 30,277 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 32,992 | $0.01 | `0958d28` | superseded |

## use-case/input-range--custom-min-max-labels (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `663339e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `663339e` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 41,205 | $0.0034 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5ad2f43` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,523 | $0.0038 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,327 | $0.01 | `0958d28` | **current** |

## use-case/input-range--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7cd3789` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7cd3789` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,676 | $0.0035 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `34009bb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,495 | $0.0024 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 38,953 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 31,779 | $0.01 | `0958d28` | superseded |

## use-case/input-range--steps (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `21b09da` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `21b09da` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 60,190 | $0.0080 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4bc327c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 48,218 | $0.0055 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 51,918 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 50,525 | $0.02 | `0958d28` | superseded |

## use-case/input-range--units (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `aaeed71` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `aaeed71` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,488 | $0.0048 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e87521b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,152 | $0.0041 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,503 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,327 | $0.02 | `0958d28` | superseded |

## use-case/input-range--without-min-max-labels (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `86757e4` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `86757e4` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 43,391 | $0.0016 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c107a91` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,517 | $0.0025 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 44,780 | $0.01 | `0958d28` | **current** |

## use-case/input-stepper--attributes-properties (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7563ee8` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7563ee8` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `07fd905` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,624 | $0.0069 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 63,922 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 36,018 | $0.01 | `0958d28` | superseded |

## use-case/input-stepper--default (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ee8f2ba` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ee8f2ba` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 35,024 | $0.0032 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ad3a3ed` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,181 | $0.0069 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,572 | $0.01 | `0958d28` | **current** |

## use-case/input-tel--active-phone-number-type (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `80c6b0b` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `80c6b0b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,885 | $0.0084 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a538c10` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,412 | $0.0077 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 54,784 | $0.02 | `0958d28` | **current** |

## use-case/input-tel--allowed-regions (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `fb03526` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `fb03526` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,367 | $0.0073 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ac30ef6` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,852 | $0.0050 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,728 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 47,189 | $0.02 | `0958d28` | superseded |

## use-case/input-tel--format (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e5dafef` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e5dafef` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 50,566 | $0.0082 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `708b628` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 65,934 | $0.0089 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 47,369 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 70,760 | $0.02 | `0958d28` | superseded |

## use-case/input-tel--regions-some-context (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ee54d00` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ee54d00` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,642 | $0.0069 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1858d73` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,919 | $0.0085 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 64,217 | $0.02 | `0958d28` | **current** |

## use-case/input-tel-dropdown--allowed-regions (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9685068` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9685068` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 48,722 | $0.0046 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2f3706e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 35,554 | $0.0036 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 39,323 | $0.01 | `0958d28` | **current** |

## use-case/input-tel-dropdown--format (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e05b4ff` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e05b4ff` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 37,909 | $0.0062 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e0678cf` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 48,229 | $0.0077 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 42,481 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 50,711 | $0.02 | `0958d28` | superseded |

## use-case/input-tel-dropdown--input-tel-dropdown (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e227bf8` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e227bf8` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `208f56a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,800 | $0.0065 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,850 | $0.01 | `0958d28` | **current** |

## use-case/input-tel-dropdown--preferred-regions (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9a6f958` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9a6f958` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 47,167 | $0.0046 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3e1d5f3` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,090 | $0.0058 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 59,775 | $0.02 | `0958d28` | **current** |

## use-case/listbox--disabled-options (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `10182ad` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `10182ad` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 36,826 | $0.0038 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3c8845e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,538 | $0.0061 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,902 | $0.02 | `0958d28` | **current** |

## use-case/listbox--multiple-choice (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `07df9e0` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `07df9e0` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `03809a1` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 34,182 | $0.0050 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 61,932 | $0.02 | `0958d28` | **current** |

## use-case/listbox--orientation (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9c64fc9` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9c64fc9` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d8f7f80` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,535 | $0.0049 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,255 | $0.01 | `0958d28` | **current** |

## use-case/listbox--rotate-keyboard-navigation (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `85d9dfc` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `85d9dfc` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 48,575 | $0.0054 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3460b7d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,448 | $0.0059 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,622 | $0.01 | `0958d28` | **current** |

## use-case/listbox--selection-follows-focus (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `92affd6` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `92affd6` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 34,044 | $0.0016 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `47aa3a3` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 34,229 | $0.0044 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 48,389 | $0.02 | `0958d28` | **current** |

## use-case/listbox--validation (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6d1ae6e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6d1ae6e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `239755a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 113,545 | $0.02 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 91,947 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 79,876 | $0.03 | `0958d28` | superseded |

## use-case/localize--localizemanager (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1554622` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1554622` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 117,069 | $0.02 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7988abd` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 86,457 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 104,054 | $0.03 | `0958d28` | **current** |

## use-case/localize--usage-for-application-developers (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1940035` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1940035` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 53,663 | $0.0075 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `253bc22` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 53,468 | $0.0088 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 60,854 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 102,553 | $0.03 | `0958d28` | superseded |

## use-case/localize--usage-for-component-developers (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5ffde6e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5ffde6e` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 123,438 | $0.0054 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `66feeda` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 67,755 | $0.0073 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 76,174 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **88.9%** | 83.3% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 89,488 | $0.03 | `0958d28` | superseded |

## use-case/menu--attributes-properties (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d954407` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d954407` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 50,124 | $0.0080 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `992c74f` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 51,053 | $0.0076 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 47,319 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 40,925 | $0.01 | `0958d28` | superseded |

## use-case/menu--default (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1f15c33` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1f15c33` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 55,281 | $0.0032 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `46168fb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,144 | $0.0073 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,069 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 28,430 | $0.0097 | `0958d28` | superseded |

## use-case/menu--overflow (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `da2aeb6` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `da2aeb6` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 59,509 | $0.0091 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `04a3a6b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 85,823 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 82,307 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 45,565 | $0.02 | `0958d28` | superseded |

## use-case/overlays--configuration (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b150e50` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b150e50` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 171,954 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `085e70a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 162,646 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 161,033 | $0.05 | `0958d28` | **current** |

## use-case/overlays--intercepting-open-close (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a8d6612` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 107,804 | $0.02 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 84,076 | $0.03 | `0958d28` | **current** |

## use-case/overlays--local-backdrop (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `13f1fb9` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `13f1fb9` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `019bfa5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 176,960 | $0.02 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 150,025 | $0.05 | `0958d28` | **current** |

## use-case/overlays--local-overlay-with-an-arrow (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `48c97ab` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `48c97ab` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9fbd569` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 105,345 | $0.01 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 121,933 | $0.04 | `0958d28` | **current** |

## use-case/overlays--opened-state (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `71873fb` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `71873fb` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `811c3df` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,912 | $0.01 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 99,139 | $0.03 | `0958d28` | **current** |

## use-case/overlays--overlaycontroller (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `dce9fb7` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 129,772 | $0.02 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 70,608 | $0.02 | `0958d28` | **current** |

## use-case/overlays--overlaymixin (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `74abbe9` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 125,481 | $0.02 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 67,170 | $0.02 | `0958d28` | **current** |

## use-case/overlays--overlaysmanager (system)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `46ed8f7` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `46ed8f7` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1dcdafb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 297,360 | $0.03 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 269,248 | $0.09 | `0958d28` | **current** |

## use-case/pagination--ensure-a-count-value (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f803688` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f803688` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 27,724 | $0.0018 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9c84076` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 27,781 | $0.0031 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,175 | $0.01 | `0958d28` | **current** |

## use-case/pagination--without-current-defined (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a29fbc9` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a29fbc9` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 27,698 | $0.0026 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8b32f64` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,400 | $0.0036 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 38,822 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 15,316 | $0.0055 | `0958d28` | superseded |

## use-case/radio-group--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d5e1591` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d5e1591` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 42,847 | $0.0061 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7dbd7cc` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,338 | $0.0078 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 52,948 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 44,359 | $0.01 | `0958d28` | superseded |

## use-case/radio-group--event (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3e93aec` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3e93aec` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,873 | $0.0079 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1937fb4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,321 | $0.0064 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 65,815 | $0.02 | `0958d28` | **current** |

## use-case/radio-group--help-text (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c03bb95` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c03bb95` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3becddc` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,109 | $0.0055 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 50,645 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 33,128 | $0.01 | `0958d28` | superseded |

## use-case/radio-group--label (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `50f8ff9` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `50f8ff9` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 56,192 | $0.0024 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bd0663b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,228 | $0.0064 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 54,590 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 37,211 | $0.01 | `0958d28` | superseded |

## use-case/radio-group--model-value (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `508169c` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `508169c` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 54,245 | $0.0050 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d17ac5b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,739 | $0.0079 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 49,245 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 64,068 | $0.02 | `0958d28` | superseded |

## use-case/radio-group--pre-select (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6ab8cf2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `6ab8cf2` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 38,181 | $0.0018 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ada44ba` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,058 | $0.0067 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 55,713 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 37,664 | $0.01 | `0958d28` | superseded |

## use-case/radio-group--the-name-attribute (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5aeae6e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5aeae6e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,348 | $0.0062 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f1ffbf9` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,845 | $0.0074 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 45,449 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 26,585 | $0.0097 | `0958d28` | superseded |

## use-case/select--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a339ebd` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a339ebd` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,613 | $0.0046 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `928f90b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 37,491 | $0.0045 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 49,847 | $0.02 | `0958d28` | **current** |

## use-case/select--pre-select (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `25289c2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `25289c2` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 35,625 | $0.0026 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `eb60c26` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,564 | $0.0037 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,892 | $0.01 | `0958d28` | **current** |

## use-case/select--rendering-and-updating-select-options (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f9f187a` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f9f187a` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b84cceb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 30,110 | $0.0031 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 48,821 | $0.02 | `0958d28` | **current** |

## use-case/select--validation (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `798e7bf` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `798e7bf` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4cfaa30` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 92,161 | $0.01 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 89,896 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 80,574 | $0.03 | `0958d28` | superseded |

## use-case/select-rich--checked-index-value (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `11a03e9` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `11a03e9` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 72,395 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `20f3297` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 120,995 | $0.02 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 71,943 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 98,973 | $0.03 | `0958d28` | superseded |

## use-case/select-rich--custom-invoker (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9ea7797` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9ea7797` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 107,161 | $0.0087 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `35e470d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 68,634 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 98,058 | $0.03 | `0958d28` | **current** |

## use-case/select-rich--disabled-select (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `72ebd5f` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `72ebd5f` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 43,750 | $0.0025 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c4aee7b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 102,054 | $0.0097 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 63,884 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 37,463 | $0.01 | `0958d28` | superseded |

## use-case/select-rich--interaction-mode (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `18cecf8` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `18cecf8` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 110,243 | $0.0086 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5cc690a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 91,881 | $0.0100 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 88,418 | $0.03 | `0958d28` | **current** |

## use-case/select-rich--many-options-with-scrolling (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `10dcfa2` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `10dcfa2` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 93,828 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b1e7818` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 82,145 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 88,729 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 80,061 | $0.03 | `0958d28` | superseded |

## use-case/select-rich--model-value (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c535f79` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c535f79` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 151,033 | $0.0054 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `103a58e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 52,842 | $0.0072 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 55,036 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 60,250 | $0.02 | `0958d28` | superseded |

## use-case/select-rich--no-default-selection (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ff0735e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ff0735e` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 1/2 | 2/2 | 1 | 123,667 | $0.0080 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `dda51ed` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 84,400 | $0.0099 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 128,256 | $0.04 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 54,212 | $0.02 | `0958d28` | superseded |

## use-case/select-rich--options-with-html (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3674b73` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3674b73` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 56,973 | $0.0056 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4084eae` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 85,563 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 177,573 | $0.06 | `0958d28` | **current** |

## use-case/select-rich--read-only-prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cfc10eb` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `cfc10eb` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 108,125 | $0.01 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d237a77` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 96,321 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 67,605 | $0.02 | `0958d28` | **current** |

## use-case/select-rich--render-options (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c7145da` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c7145da` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0cbfb9a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 106,773 | $0.01 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 82,231 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 42,603 | $0.01 | `0958d28` | superseded |

## use-case/select-rich--single-option (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b73c789` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `b73c789` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 47,764 | $0.0025 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `fdb7c7d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,021 | $0.0074 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 57,945 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 43,885 | $0.01 | `0958d28` | superseded |

## use-case/steps--conditions (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f6c3e95` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `f6c3e95` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 69,840 | $0.0068 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a9807a8` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 80,656 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 56,088 | $0.02 | `0958d28` | **current** |

## use-case/steps--define-steps (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `addd1a2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `addd1a2` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bb75636` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 88,181 | $0.0091 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 48,841 | $0.02 | `0958d28` | **current** |

## use-case/steps--events (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c016f8e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c016f8e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 50,488 | $0.0071 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c233439` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 56,046 | $0.0066 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,489 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 45,218 | $0.02 | `0958d28` | superseded |

## use-case/steps--forward-only-steps (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d9b350e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d9b350e` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,077 | $0.0087 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a46898b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 79,604 | $0.01 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 56,650 | $0.02 | `0958d28` | **current** |

## use-case/switch--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7568822` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7568822` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `38b2e9c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 34,550 | $0.0028 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 30,446 | $0.0099 | `0958d28` | **current** |

## use-case/switch--validation (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a784d04` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `a784d04` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c0b750a` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 127,125 | $0.02 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 133,146 | $0.04 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **88.9%** | 83.3% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 248,615 | $0.08 | `0958d28` | superseded |

## use-case/switch--with-model-value-changed-handler (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e16d733` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `e16d733` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 30,714 | $0.0020 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `72ec6ab` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,005 | $0.0034 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 30,659 | $0.01 | `0958d28` | **current** |

## use-case/tabs--disabled-tabs (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d38c7fc` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d38c7fc` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `960e60b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,922 | $0.0050 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,418 | $0.01 | `0958d28` | **current** |

## use-case/tabs--distribute-new-elements (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `53f5394` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `53f5394` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2bedce5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 47,668 | $0.0068 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,816 | $0.01 | `0958d28` | **current** |

## use-case/tabs--nesting-tabs (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bfb3243` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bfb3243` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `da27257` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 36,147 | $0.0053 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,068 | $0.01 | `0958d28` | **current** |

## use-case/tabs--selected-index (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ca0f537` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ca0f537` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,923 | $0.0044 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `7eadd8d` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,226 | $0.0038 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,720 | $0.01 | `0958d28` | **current** |

## use-case/tabs--slots-order (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1953152` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `1953152` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `503634b` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 31,721 | $0.0039 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,063 | $0.01 | `0958d28` | **current** |

## use-case/textarea--disabled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0b953c5` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0b953c5` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,425 | $0.0024 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `d111ccf` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,356 | $0.0023 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 34,045 | $0.01 | `0958d28` | **current** |

## use-case/textarea--intersection-observer (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ce32724` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `ce32724` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `013d08c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 34,594 | $0.0048 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 31,178 | $0.01 | `0958d28` | **current** |

## use-case/textarea--non-growing (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `eb26b0d` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `eb26b0d` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `34105ad` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 29,497 | $0.0028 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 29,467 | $0.0097 | `0958d28` | **current** |

## use-case/textarea--prefilled (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c41123e` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c41123e` | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 35,363 | $0.0030 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `c5dc712` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,326 | $0.0037 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,381 | $0.01 | `0958d28` | **current** |

## use-case/textarea--readonly (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8974db5` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `8974db5` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `3849dd2` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,452 | $0.0041 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,280 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 33,338 | $0.01 | `0958d28` | superseded |

## use-case/textarea--stop-growing (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2a73186` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2a73186` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `956e681` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,097 | $0.0047 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,198 | $0.01 | `0958d28` | **current** |

## use-case/tooltip--arrow (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bc7c899` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `bc7c899` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 50,576 | $0.0021 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `84cd9ad` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 39,053 | $0.0051 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 34,424 | $0.01 | `0958d28` | **current** |

## use-case/tooltip--invokerrelation (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0a3270f` | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0a3270f` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 98,787 | $0.0045 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `0b2f7b4` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 60,891 | $0.0087 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 89,279 | $0.03 | `0958d28` | **current** |

## use-case/tooltip--mobile-longpress (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5b6f9e3` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `5b6f9e3` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `b0f60ce` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `dafd51c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 45,287 | $0.0070 | `740b947` | **current** |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 48,663 | $0.02 | `0958d28` | **current** |

## use-case/tooltip--override-popper-configuration (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9f509b3` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `9f509b3` | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | n/a - interaction, not initial configuration | 1/1 | 2 | 36,458 | $0.0018 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `40c3fc3` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 35,199 | $0.0053 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 130,688 | $0.04 | `0958d28` | **current** |

## use-case/tooltip--placements (component)

| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2cd493c` | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | n/a — recorded before the token split | `30877bd` | — |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `2cd493c` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 36,642 | $0.0049 | `b0f60ce` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | `anthropic-compatible · model` | `4b118e2` | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 45,111 | $0.0050 | `740b947` | superseded |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | `unknown` (legacy) | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | n/a - interaction, not initial configuration | n/a | n/a | n/a | unknown route — not priced | `868a313` | — |
| `anthropic-claude-haiku-5-5` | `openai-compatible · model` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | n/a - interaction, not initial configuration | 3/3 | 0 | 84,031 | $0.03 | `0958d28` | **current** |

¹ fewer than 3 samples: indicative only.

n/a - interaction, not initial configuration: the behaviour tier verifies a component's initial configuration. These scenarios claim what emerges from a sequence of user interactions, so they have no behaviour spec; their convention checks still score. The reasons are in `INTERACTION_ONLY_USE_CASES` (`src/scenarios/useCaseBehaviour.ts`).

² the mean covers only the runs that modified the deliverable — see Attempts.

A row also prints `n/a` when no run modified the deliverable: an untouched file is *not attempted*, which says nothing about the skill and must not read as a score of zero.

A `n/a` row means every run had to be redone because the endpoint failed — not a score of zero. "Attempts" is how many runs actually modified the deliverable; a run that never wrote anything is recorded as *not attempted* rather than as a wrong answer.

† a withdrawn model id (`retired` on its rate): its rows are history and are excluded from the "Live picture" above, so a retired model can never be counted beside a current measurement. The rows stay listed so a past measurement is not lost.

## Rates used for the cost column

USD per 1M tokens, as read from the sources below. Input and output are priced
separately; cached input is not discounted here, so a published cost is an upper bound.

| Model | Input /1M | Output /1M | Source | Confidence | Read |
| --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-4-5` | — | — | no published rate found | — | — |
| `anthropic-claude-haiku-5-5` | $0.1 | $0.5 | <https://www.claude.com/pricing> | aggregator | 2026-12-03 |
| `claude-haiku-4-5` | — | — | no published rate found | — | — |
| `deepseek-v4-1-flash` | $0.15 | $0.6 | <https://llmgateway.io/providers/runware> | aggregator | 2026-10-12 |
| `deepseek-v4-flash` † | $0.076 | $0.153 | <https://llmgateway.io/providers/runware> | aggregator | 2026-10-12 |

- `anthropic-claude-haiku-5-5`: vendor pricing page (its embedded rate table, read 2026-12-03), not a model schema. It publishes two context tiers: <=100K at $0.10 in / $0.50 out / $0.125 cache write / $0.01 cache read, and >100K at $0.50 / $2.50 / $0.625 / $0.05. Only the <=100K tier is used here, so a single request above 100K tokens is under-priced. Runware lists the same $0.10 input rate on runware.ai/pricing; the id resolves via api.runware.ai/v1/chat/completions and api.runware.ai/v1/messages
- `deepseek-v4-1-flash`: runware publishes no schema for this slug; the input rate matches runware.ai/pricing
- `deepseek-v4-flash`: runware publishes no schema for this slug; deepseek retire this id and serve it at the V4.1 Flash price
