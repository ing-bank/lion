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

Ledger updated: 2026-12-02T21:43:06.473Z

## Live picture

218 live cell(s) — newest measured (n>0) row per model × scenario × provider, retired models excluded: **215 at 100%**, 3 below 100%. 104 live cell(s) also have older measured rows for an earlier prompt version or skill revision; those rows are kept, marked `superseded` in their scenario table, and counted in the `History` column. 44 further cell(s) belong to a withdrawn model (`deepseek-v4-flash`) and are marked † as history below; they do not count in the headline.

## component/accordion (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 65,624 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,719 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,903 | $0.01 | `3df6d83` | superseded |

## component/accordion-run (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,975 | $0.01 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 68,551 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 50,015 | $0.01 | `3df6d83` | superseded |

## component/button (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 84,082 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,942 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,493 | $0.01 | `3df6d83` | superseded |

## component/calendar (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 67,661 | $0.03 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 119,557 | $0.06 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 140,841 | $0.03 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 132,468 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 59,488 | $0.01 | `3df6d83` | superseded |

## component/checkbox-group (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 85,249 | $0.04 | `ea05f86` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 116,263 | $0.06 | `578381a` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 107,996 | $0.06 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 57,884 | no published rate | `d17f055` | **current** |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 0 | 63,657 | $0.01 | `7f45d90` | superseded |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 135,993 | $0.03 | `cfa84f5` | **current** · 3 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 199,779 | $0.05 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 108,015 | $0.03 | `166718c` | superseded |
| `deepseek-v4-flash` † | unversioned | **0.0%** | 0.0% | 0.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 122,821 | $0.03 | `3df6d83` | superseded |

## component/collapsible (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 66,454 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 74,925 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,634 | $0.0077 | `3df6d83` | superseded |

## component/combobox (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 117,489 | $0.04 | `868a313` | **current** |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 162,680 | $0.04 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 130,634 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 181,004 | $0.04 | `3df6d83` | superseded |

## component/dialog (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 78,277 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 71,299 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,044 | $0.01 | `3df6d83` | superseded |

## component/drawer (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 61,796 | $0.01 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 62,874 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 89,477 | $0.02 | `3df6d83` | superseded |

## component/fieldset (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 170,201 | $0.04 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 109,924 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 71,997 | $0.02 | `3df6d83` | superseded |

## component/form (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 124,198 | $0.06 | `b9cf47e` | **current** · 5 older |
| `anthropic-claude-haiku-4-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,265 | no published rate | `fcc7e1a` | **current** |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 165,677 | $0.08 | `ea05f86` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 5 | 5/5 | 5/5 | 0 | 192,304 | $0.15 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 280,659 | $0.13 | `709dd6c` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 292,299 | $0.15 | `578381a` | superseded |
| `deepseek-v4-1-flash` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 208,605 | $0.10 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 295,076 | $0.07 | `cfa84f5` | **current** · 3 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 77,343 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,641 | $0.01 | `166718c` | superseded |
| `deepseek-v4-flash` † | unversioned | **66.7%** | 0.0% | 100.0% | 0.5 | 3 | 2/3 | 3/3 | 0 | 101,664 | $0.02 | `3df6d83` | superseded |

## component/input (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 61,898 | $0.01 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 67,165 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,861 | $0.02 | `3df6d83` | superseded |

## component/input-amount (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 73,909 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 80,109 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 60,356 | $0.01 | `3df6d83` | superseded |

## component/input-amount-dropdown (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 110,852 | $0.03 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 114,450 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,624 | $0.02 | `3df6d83` | superseded |

## component/input-date (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,115 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,578 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,116 | $0.01 | `3df6d83` | superseded |

## component/input-datepicker (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,096 | $0.03 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 209,890 | $0.10 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 118,791 | $0.03 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 86,079 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **66.7%**² | 0.0% | 100.0% | 0.5 | 3 | 2/3 | 2/3 | 0 | 50,569 | $0.01 | `3df6d83` | superseded |

## component/input-email (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 142,211 | $0.07 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 164,748 | $0.08 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 114,642 | $0.03 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 48,776 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,173 | $0.01 | `3df6d83` | superseded |

## component/input-file (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 80,238 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 97,144 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,193 | $0.01 | `3df6d83` | superseded |

## component/input-iban (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 95,168 | $0.05 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | **80.0%** | 80.0% | 80.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 222,247 | no published rate | `7f45d90` | **current** |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 73,175 | $0.04 | `7f45d90` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 68,656 | $0.02 | `cfa84f5` | **current** · 3 older |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 76,093 | $0.02 | `1b90deb` | superseded |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 69,094 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,978 | $0.01 | `3df6d83` | superseded |

## component/input-range (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 82,238 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,409 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,384 | $0.01 | `3df6d83` | superseded |

## component/input-stepper (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 95,218 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 69,803 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 49,674 | $0.01 | `3df6d83` | superseded |

## component/input-tel (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 155,068 | $0.04 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 97,688 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 64,600 | $0.02 | `3df6d83` | superseded |

## component/input-tel-dropdown (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 119,810 | $0.03 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 118,614 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,555 | $0.01 | `3df6d83` | superseded |

## component/listbox (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,429 | $0.04 | `ea05f86` | **current** · 4 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 114,522 | $0.05 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 74,913 | $0.04 | `709dd6c` | superseded |
| `deepseek-v4-1-flash` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 134,574 | $0.07 | `578381a` | superseded |
| `deepseek-v4-1-flash` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,098 | $0.03 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 215,554 | $0.05 | `cfa84f5` | **current** · 3 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 159,893 | $0.04 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 89,251 | $0.02 | `166718c` | superseded |
| `deepseek-v4-flash` † | unversioned | **66.7%** | 0.0% | 100.0% | 0.5 | 3 | 2/3 | 3/3 | 0 | 95,408 | $0.02 | `3df6d83` | superseded |

## component/menu (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 33,853 | no published rate | `fcc7e1a` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 50,346 | no published rate | `ea05f86` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 107,281 | $0.05 | `ea05f86` | **current** · 6 older |
| `anthropic-claude-haiku-4-5` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 68,314 | no published rate | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 5 | 5/5 | 5/5 | 0 | 77,180 | $0.06 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,418 | $0.04 | `ca785a4` | superseded |
| `deepseek-v4-1-flash` | unversioned | **66.7%** | 0.0% | 100.0% | 0.5 | 3 | 0/3 | 3/3 | 0 | 93,050 | $0.05 | `709dd6c` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 157,390 | $0.08 | `578381a` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 261,082 | $0.13 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,002 | no published rate | `d17f055` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 0 | 144,862 | $0.02 | `7f45d90` | superseded |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 305,297 | $0.07 | `cfa84f5` | **current** · 3 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 5 | — | 5/5 | 0 | 101,294 | $0.04 | `5e6fda9` | superseded |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 114,353 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 3 | — | 0/3 | 0 | 65,507 | $0.02 | `166718c` | superseded |

## component/pagination (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 82,110 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,977 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 41,471 | $0.0097 | `3df6d83` | superseded |

## component/progress-indicator (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 21,860 | no published rate | `fcc7e1a` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | 0/3 | 3/3 | 0 | 19,616 | no published rate | `ea05f86` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 76,413 | $0.04 | `ea05f86` | **current** · 4 older |
| `anthropic-claude-haiku-4-5` | unversioned | **83.3%** | 83.3% | 83.3% | 0.0 | 3 | 0/3 | 3/3 | 0 | 19,143 | no published rate | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 5 | 4/5 | 5/5 | 0 | 80,020 | $0.06 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 83,547 | $0.04 | `709dd6c` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 88,966 | $0.05 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 0/3 | 3/3 | 0 | 21,369 | no published rate | `d17f055` | superseded |
| `deepseek-v4-1-flash` | unversioned | **80.0%** | 80.0% | 80.0% | 0.0 | 1¹ | 0/1 | 1/1 | 0 | 53,748 | $0.0090 | `7f45d90` | superseded |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **80.0%** | 80.0% | 80.0% | 0.0 | 3 | 0/3 | 3/3 | 0 | 52,867 | $0.01 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,279 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 30,757 | $0.0074 | `3df6d83` | superseded |

## component/radio-group (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 68,076 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 108,957 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,445 | $0.01 | `3df6d83` | superseded |

## component/select (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 119,182 | $0.03 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 77,732 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 32,418 | $0.0077 | `3df6d83` | superseded |

## component/select-rich (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 90,891 | $0.03 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 71,668 | $0.03 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 138,319 | $0.07 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 147,298 | $0.03 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 86,778 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 79,454 | $0.02 | `3df6d83` | superseded |

## component/steps (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 94,184 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,390 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 39,474 | $0.0094 | `3df6d83` | superseded |

## component/switch (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 52,817 | $0.01 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 63,438 | $0.0098 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 45,720 | $0.01 | `3df6d83` | superseded |

## component/tabs (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 50,882 | $0.02 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 74,873 | $0.04 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 60,873 | $0.01 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 2¹ | 2/2 | 2/2 | 1 | 70,484 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 47,073 | $0.01 | `3df6d83` | superseded |

## component/textarea (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 65,550 | $0.03 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,945 | $0.05 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **93.3%** | 80.0% | 100.0% | 0.1 | 3 | 2/3 | 3/3 | 0 | 87,292 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 63,566 | $0.01 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 51,308 | $0.01 | `3df6d83` | superseded |

## component/tooltip (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 101,550 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | 1/1 | 1/1 | 2 | 29,516 | $0.0023 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 44,822 | $0.01 | `3df6d83` | superseded |

## field/iban-field (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 58,145 | $0.01 | `3df6d83` | **current** |

## form/iban-in-form (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,332 | $0.02 | `b9cf47e` | **current** · 4 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 80,401 | $0.04 | `ea05f86` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 83,122 | $0.04 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 126,820 | $0.06 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | **97.0%** | 90.9% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 100,501 | $0.05 | `7f45d90` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 96,163 | $0.02 | `cfa84f5` | **current** · 5 older |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 194,609 | $0.04 | `1b90deb` | superseded |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 83,674 | $0.02 | `3a54364` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 138,730 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 93,782 | $0.02 | `451cadf` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 106,622 | $0.02 | `9d07772` | superseded |

## integration/mortgage-calculator (integration)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 114,824 | $0.04 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |

## integration/native-form-to-lion-form (integration)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 2/3 | 3/3 | 0 | 130,514 | $0.04 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 164,895 | $0.06 | `0958d28` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 164,727 | $0.04 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 121,338 | $0.03 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **71.4%** | 71.4% | 71.4% | 0.0 | 3 | — | 3/3 | 0 | 181,768 | $0.04 | `3df6d83` | superseded |

## repair/iban-field (repair)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 76,454 | $0.02 | `0958d28` | **current** |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,867 | $0.03 | `b9cf47e` | **current** · 4 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 57,088 | $0.03 | `ea05f86` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 78,633 | $0.04 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | **96.7%** | 90.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 136,114 | $0.07 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 118,948 | $0.06 | `7f45d90` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 231,179 | $0.05 | `cfa84f5` | **current** · 3 older |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 141,057 | $0.03 | `1b90deb` | superseded |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **99.5%** | 98.5% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 157,597 | $0.04 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **92.8%** | 92.8% | 92.8% | 0.0 | 3 | 3/3 | 3/3 | 0 | 135,732 | $0.03 | `3df6d83` | superseded |

## system/core (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **93.3%** | 90.0% | 100.0% | 0.0 | 3 | 1/3 | 3/3 | 0 | 97,141 | $0.03 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 324,804 | $0.08 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 101,397 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 96,593 | $0.02 | `3df6d83` | superseded |

## system/form (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 124,050 | $0.04 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 133,509 | $0.06 | `b9cf47e` | **current** · 5 older |
| `anthropic-claude-haiku-4-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 61,717 | no published rate | `fcc7e1a` | **current** · 3 older |
| `anthropic-claude-haiku-4-5` | unversioned | **88.9%** | 88.9% | 88.9% | 0.0 | 3 | — | 3/3 | 0 | 72,029 | no published rate | `ea05f86` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 119,346 | $0.06 | `ea05f86` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | **92.6%** | 88.9% | 100.0% | 0.1 | 3 | — | 3/3 | 0 | 53,960 | no published rate | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 111,479 | $0.05 | `45a6365` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | **66.7%** | 0.0% | 100.0% | 0.5 | 3 | — | 3/3 | 0 | 141,856 | $0.07 | `578381a` | superseded |
| `deepseek-v4-1-flash` | unversioned | **95.2%** | 85.7% | 100.0% | 0.1 | 3 | — | 3/3 | 0 | 162,371 | $0.08 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | **95.2%** | 85.7% | 100.0% | 0.1 | 3 | — | 3/3 | 0 | 63,562 | no published rate | `d17f055` | superseded |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | — | 1/1 | 0 | 234,631 | $0.04 | `7f45d90` | superseded |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 236,392 | $0.06 | `cfa84f5` | **current** · 3 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 259,030 | $0.06 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 220,707 | $0.05 | `166718c` | superseded |
| `deepseek-v4-flash` † | unversioned | **33.3%** | 0.0% | 100.0% | 0.5 | 3 | — | 3/3 | 0 | 147,312 | $0.03 | `3df6d83` | superseded |

## system/icon (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 43,723 | $0.02 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 82,673 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 68,568 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,003 | $0.0078 | `3df6d83` | superseded |

## system/localize (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 89,182 | $0.03 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ea05f86` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 73,224 | $0.02 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 74,789 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 55,027 | $0.01 | `3df6d83` | superseded |

## system/overlays (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 87,588 | $0.03 | `8f10d69` | **current** |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `0958d28` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 170,277 | $0.08 | `ea05f86` | **current** · 2 older |
| `deepseek-v4-1-flash` | unversioned | **88.9%** | 88.9% | 88.9% | 0.0 | 3 | — | 3/3 | 0 | 171,128 | $0.08 | `45a6365` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | **85.7%** | 85.7% | 85.7% | 0.0 | 3 | — | 3/3 | 0 | 107,752 | $0.05 | `e4bdf4f` | superseded |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `f50d5ca` | — |
| `deepseek-v4-flash` † | unversioned | **85.7%** | 85.7% | 85.7% | 0.0 | 3 | — | 3/3 | 0 | 129,311 | $0.03 | `cfa84f5` | **current** · 2 older |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `1b90deb` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `5e6fda9` | — |
| `deepseek-v4-flash` † | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `3a54364` | — |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 94,007 | $0.02 | `3f8ac1e` | superseded |
| `deepseek-v4-flash` † | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 64,491 | $0.01 | `3df6d83` | superseded |

## use-case/accordion--default-accordion-collapsed (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,492 | $0.01 | `0958d28` | **current** |

## use-case/accordion--distribute-new-elements (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 74,557 | $0.03 | `0958d28` | **current** |

## use-case/accordion--exclusive (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 49,035 | $0.02 | `0958d28` | **current** |

## use-case/accordion--expanded (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,592 | $0.01 | `0958d28` | **current** |

## use-case/accordion--multiline-header (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,701 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 26,333 | $0.0095 | `0958d28` | superseded |

## use-case/accordion--slots-order (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,592 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 101,393 | $0.03 | `0958d28` | superseded |

## use-case/button--considerations (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 71,815 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 73,249 | $0.02 | `0958d28` | superseded |

## use-case/button--disabled-button (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,108 | $0.01 | `0958d28` | **current** |

## use-case/button--icon-button (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,255 | $0.01 | `0958d28` | **current** |

## use-case/button--icon-only-button (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 39,374 | $0.01 | `0958d28` | **current** |

## use-case/button--minimum-click-area (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,643 | $0.01 | `0958d28` | **current** |

## use-case/button--multiple-buttons-inline (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,583 | $0.01 | `0958d28` | **current** |

## use-case/button--usage-with-native-form (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 92,929 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 84,010 | $0.03 | `0958d28` | superseded |

## use-case/button--with-click-handler (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,269 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,000 | $0.01 | `0958d28` | superseded |

## use-case/calendar--central-date (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,237 | $0.01 | `0958d28` | **current** |

## use-case/calendar--controlling-focus (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 38,987 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 79,226 | $0.03 | `0958d28` | superseded |

## use-case/calendar--limiting-selectable-values (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,938 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 166,116 | $0.05 | `0958d28` | superseded |

## use-case/calendar--selected-date (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 44,897 | $0.01 | `0958d28` | **current** |

## use-case/checkbox-group--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 39,698 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 35,813 | $0.01 | `0958d28` | superseded |

## use-case/checkbox-group--event (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 63,284 | $0.02 | `0958d28` | **current** |

## use-case/checkbox-group--example (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 57,183 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 20,432 | $0.0071 | `0958d28` | superseded |

## use-case/checkbox-group--help-text (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,054 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 29,288 | $0.0099 | `0958d28` | superseded |

## use-case/checkbox-group--indeterminate (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 49,895 | $0.02 | `0958d28` | **current** |

## use-case/checkbox-group--label (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 54,742 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 38,654 | $0.01 | `0958d28` | superseded |

## use-case/checkbox-group--model-value (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,261 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 70,901 | $0.02 | `0958d28` | superseded |

## use-case/checkbox-group--pre-select (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 66,029 | $0.02 | `0958d28` | **current** |

## use-case/checkbox-group--the-name-attribute (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 39,750 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 30,656 | $0.01 | `0958d28` | superseded |

## use-case/collapsible--default-open (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 60,816 | $0.02 | `0958d28` | **current** |

## use-case/collapsible--events (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,820 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 114,752 | $0.04 | `0958d28` | superseded |

## use-case/collapsible--methods (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,498 | $0.01 | `0958d28` | **current** |

## use-case/combobox--autocomplete (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 90,660 | $0.03 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 124,350 | $0.04 | `0958d28` | superseded |

## use-case/combobox--complex-options (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 116,267 | $0.04 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 103,534 | $0.03 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 111,835 | $0.04 | `0958d28` | superseded |

## use-case/combobox--disabled-option (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 117,343 | $0.04 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 59,971 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 62,256 | $0.02 | `0958d28` | superseded |

## use-case/combobox--invoker-button (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 78,767 | $0.03 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 59,315 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 45,916 | $0.02 | `0958d28` | superseded |

## use-case/combobox--listbox-compatibility (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 106,374 | $0.03 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 39,712 | $0.01 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 54,452 | $0.02 | `0958d28` | superseded |

## use-case/combobox--match-mode (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 103,682 | $0.03 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 129,605 | $0.04 | `0958d28` | superseded |

## use-case/combobox--multiple-choice (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 131,697 | $0.04 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 57,473 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 53,924 | $0.02 | `0958d28` | superseded |

## use-case/combobox--narrow-a-long-list-by-typing (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 111,179 | $0.04 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 96,881 | $0.03 | `0958d28` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 118,988 | $0.06 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | — | 1/1 | 0 | 125,625 | $0.02 | `f50d5ca` | superseded |

## use-case/combobox--options (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 101,173 | $0.03 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 73,009 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 55,255 | $0.02 | `0958d28` | superseded |

## use-case/combobox--readonly-option (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 101,804 | $0.03 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 36,911 | $0.01 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 51,991 | $0.02 | `0958d28` | superseded |

## use-case/combobox--require-option-match (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 111,509 | $0.04 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 120,198 | $0.04 | `0958d28` | superseded |

## use-case/combobox--server-interaction (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 138,107 | $0.05 | `8f10d69` | **current** · 2 older |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 60,153 | $0.02 | `868a313` | superseded |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 36,680 | $0.01 | `0958d28` | superseded |

## use-case/combobox--suggest-while-you-type (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 103,411 | $0.03 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 104,683 | $0.03 | `0958d28` | superseded |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `b9cf47e` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `fcc7e1a` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `ea05f86` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 119,797 | $0.06 | `ea05f86` | **current** · 1 older |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `45a6365` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `ca785a4` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `709dd6c` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `578381a` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `e4bdf4f` | — |
| `anthropic-claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `d17f055` | — |
| `claude-haiku-4-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | no published rate | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `7f45d90` | — |
| `deepseek-v4-1-flash` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 1¹ | — | 1/1 | 0 | 81,531 | $0.01 | `f50d5ca` | superseded |

## use-case/combobox--validation (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 141,111 | $0.05 | `868a313` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 126,409 | $0.04 | `0958d28` | superseded |

## use-case/dialog--alert-dialog (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 55,853 | $0.02 | `0958d28` | **current** |

## use-case/dialog--external-trigger (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 44,474 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 69,071 | $0.02 | `0958d28` | superseded |

## use-case/dialog--other-overrides (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 64,168 | $0.02 | `0958d28` | **current** |

## use-case/dialog--placement-overrides (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,099 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 87,905 | $0.03 | `0958d28` | superseded |

## use-case/drawer--events (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,925 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 80,160 | $0.03 | `0958d28` | superseded |

## use-case/drawer--methods (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,655 | $0.01 | `0958d28` | **current** |

## use-case/drawer--opened (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,208 | $0.01 | `0958d28` | **current** |

## use-case/drawer--positioning (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,101 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 110,268 | $0.04 | `0958d28` | superseded |

## use-case/fieldset--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,082 | $0.01 | `0958d28` | **current** |

## use-case/fieldset--nesting-fieldsets (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,537 | $0.02 | `0958d28` | **current** |

## use-case/fieldset--validation (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 97,714 | $0.03 | `0958d28` | **current** |

## use-case/fieldset--with-data (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 70,619 | $0.02 | `0958d28` | **current** |

## use-case/form--prefilled-data (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 103,273 | $0.03 | `0958d28` | **current** |

## use-case/form--sub-forms (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 112,380 | $0.04 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 74,612 | $0.03 | `0958d28` | superseded |

## use-case/form--submit-reset (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 86,024 | $0.03 | `0958d28` | **current** |

## use-case/form--umbrella-form (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 92,412 | $0.03 | `0958d28` | **current** |

## use-case/icon--accessibility (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,337 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 31,895 | $0.01 | `0958d28` | superseded |

## use-case/icon--icon-sets (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,708 | $0.01 | `0958d28` | **current** |

## use-case/icon--styling (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 65,853 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 70,043 | $0.02 | `0958d28` | superseded |

## use-case/input--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 29,133 | $0.0097 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,175 | $0.01 | `0958d28` | superseded |

## use-case/input--help-text (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,951 | $0.02 | `0958d28` | **current** |

## use-case/input--label (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,071 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 30,137 | $0.01 | `0958d28` | superseded |

## use-case/input--label-sr-only-a11y (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,910 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,609 | $0.01 | `0958d28` | superseded |

## use-case/input--prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 29,305 | $0.0098 | `0958d28` | **current** |

## use-case/input--read-only (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,839 | $0.01 | `0958d28` | **current** |

## use-case/input-amount--faulty-prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,247 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 75,323 | $0.02 | `0958d28` | superseded |

## use-case/input-amount--force-digits-as-input (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 34,744 | $0.01 | `0958d28` | **current** |

## use-case/input-amount--force-locale (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 65,773 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 70,841 | $0.02 | `0958d28` | superseded |

## use-case/input-amount--modifying-the-amount-of-decimals (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,092 | $0.01 | `0958d28` | **current** |

## use-case/input-amount--negative-number (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,755 | $0.02 | `0958d28` | **current** |

## use-case/input-amount--paste-behavior (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 67,807 | $0.02 | `0958d28` | **current** |

## use-case/input-amount--set-currency (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 44,381 | $0.01 | `0958d28` | **current** |

## use-case/input-amount-dropdown--allowed-currencies (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,188 | $0.01 | `0958d28` | **current** |

## use-case/input-amount-dropdown--input-amount-dropdown (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,546 | $0.01 | `0958d28` | **current** |

## use-case/input-amount-dropdown--preferred-currencies (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,688 | $0.01 | `0958d28` | **current** |

## use-case/input-amount-dropdown--suffix-or-prefix (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **94.9%** | 92.3% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 67,005 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 69,502 | $0.03 | `0958d28` | superseded |

## use-case/input-date--faulty-prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,399 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 65,392 | $0.02 | `0958d28` | superseded |

## use-case/input-date--is-a-date (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 34,124 | $0.01 | `0958d28` | **current** |

## use-case/input-date--with-maximum-date (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,518 | $0.01 | `0958d28` | **current** |

## use-case/input-date--with-minimum-and-maximum-date (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 58,254 | $0.02 | `0958d28` | **current** |

## use-case/input-date--with-minimum-date (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 53,004 | $0.02 | `0958d28` | **current** |

## use-case/input-datepicker--accessibility (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 36,376 | $0.01 | `0958d28` | **current** |

## use-case/input-datepicker--calendar-heading (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 80,377 | $0.03 | `0958d28` | **current** |

## use-case/input-datepicker--disable-specific-dates (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 50,676 | $0.02 | `0958d28` | **current** |

## use-case/input-datepicker--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,931 | $0.01 | `0958d28` | **current** |

## use-case/input-datepicker--faulty-prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,371 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 78,217 | $0.03 | `0958d28` | superseded |

## use-case/input-datepicker--minimum-and-maximum-date (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 95,064 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 65,483 | $0.02 | `0958d28` | superseded |

## use-case/input-datepicker--read-only (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,409 | $0.01 | `0958d28` | **current** |

## use-case/input-email--custom-validator (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 79,756 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 134,403 | $0.04 | `0958d28` | superseded |

## use-case/input-email--faulty-prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 105,126 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 74,140 | $0.02 | `0958d28` | superseded |

## use-case/input-file--events (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 58,992 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 80,582 | $0.03 | `0958d28` | superseded |

## use-case/input-file--features (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 108,736 | $0.04 | `0958d28` | **current** |

## use-case/input-file--parameters (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,560 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 35,745 | $0.01 | `0958d28` | superseded |

## use-case/input-file--usage (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 73,631 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 37,624 | $0.01 | `0958d28` | superseded |

## use-case/input-iban--blacklisted-country (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 86,807 | $0.03 | `0958d28` | **current** |

## use-case/input-iban--country-restrictions (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 52,935 | $0.02 | `0958d28` | **current** |

## use-case/input-iban--faulty-prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,225 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 92,387 | $0.03 | `0958d28` | superseded |

## use-case/input-iban--prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 30,277 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 32,992 | $0.01 | `0958d28` | superseded |

## use-case/input-range--custom-min-max-labels (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,327 | $0.01 | `0958d28` | **current** |

## use-case/input-range--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 38,953 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 31,779 | $0.01 | `0958d28` | superseded |

## use-case/input-range--steps (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 51,918 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 50,525 | $0.02 | `0958d28` | superseded |

## use-case/input-range--units (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,503 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **97.2%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,327 | $0.02 | `0958d28` | superseded |

## use-case/input-range--without-min-max-labels (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 44,780 | $0.01 | `0958d28` | **current** |

## use-case/input-stepper--attributes-properties (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 63,922 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 36,018 | $0.01 | `0958d28` | superseded |

## use-case/input-stepper--default (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 32,572 | $0.01 | `0958d28` | **current** |

## use-case/input-tel--active-phone-number-type (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 54,784 | $0.02 | `0958d28` | **current** |

## use-case/input-tel--allowed-regions (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,728 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 47,189 | $0.02 | `0958d28` | superseded |

## use-case/input-tel--format (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 47,369 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 70,760 | $0.02 | `0958d28` | superseded |

## use-case/input-tel--regions-some-context (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 64,217 | $0.02 | `0958d28` | **current** |

## use-case/input-tel-dropdown--allowed-regions (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 39,323 | $0.01 | `0958d28` | **current** |

## use-case/input-tel-dropdown--format (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 42,481 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 50,711 | $0.02 | `0958d28` | superseded |

## use-case/input-tel-dropdown--input-tel-dropdown (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 41,850 | $0.01 | `0958d28` | **current** |

## use-case/input-tel-dropdown--preferred-regions (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 59,775 | $0.02 | `0958d28` | **current** |

## use-case/listbox--disabled-options (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 46,902 | $0.02 | `0958d28` | **current** |

## use-case/listbox--multiple-choice (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 61,932 | $0.02 | `0958d28` | **current** |

## use-case/listbox--orientation (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,255 | $0.01 | `0958d28` | **current** |

## use-case/listbox--rotate-keyboard-navigation (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,622 | $0.01 | `0958d28` | **current** |

## use-case/listbox--selection-follows-focus (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 48,389 | $0.02 | `0958d28` | **current** |

## use-case/listbox--validation (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 91,947 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 79,876 | $0.03 | `0958d28` | superseded |

## use-case/localize--localizemanager (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 104,054 | $0.03 | `0958d28` | **current** |

## use-case/localize--usage-for-application-developers (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 60,854 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 102,553 | $0.03 | `0958d28` | superseded |

## use-case/localize--usage-for-component-developers (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 76,174 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **88.9%** | 83.3% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 89,488 | $0.03 | `0958d28` | superseded |

## use-case/menu--attributes-properties (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 47,319 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 40,925 | $0.01 | `0958d28` | superseded |

## use-case/menu--default (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 55,069 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 28,430 | $0.0097 | `0958d28` | superseded |

## use-case/menu--overflow (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 82,307 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 45,565 | $0.02 | `0958d28` | superseded |

## use-case/overlays--configuration (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 161,033 | $0.05 | `0958d28` | **current** |

## use-case/overlays--intercepting-open-close (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 84,076 | $0.03 | `0958d28` | **current** |

## use-case/overlays--local-backdrop (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 150,025 | $0.05 | `0958d28` | **current** |

## use-case/overlays--local-overlay-with-an-arrow (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 121,933 | $0.04 | `0958d28` | **current** |

## use-case/overlays--opened-state (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 99,139 | $0.03 | `0958d28` | **current** |

## use-case/overlays--overlaycontroller (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 70,608 | $0.02 | `0958d28` | **current** |

## use-case/overlays--overlaymixin (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 67,170 | $0.02 | `0958d28` | **current** |

## use-case/overlays--overlaysmanager (system)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 269,248 | $0.09 | `0958d28` | **current** |

## use-case/pagination--ensure-a-count-value (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 33,175 | $0.01 | `0958d28` | **current** |

## use-case/pagination--without-current-defined (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 38,822 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 15,316 | $0.0055 | `0958d28` | superseded |

## use-case/radio-group--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 52,948 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 44,359 | $0.01 | `0958d28` | superseded |

## use-case/radio-group--event (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 65,815 | $0.02 | `0958d28` | **current** |

## use-case/radio-group--help-text (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 50,645 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 33,128 | $0.01 | `0958d28` | superseded |

## use-case/radio-group--label (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 54,590 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 37,211 | $0.01 | `0958d28` | superseded |

## use-case/radio-group--model-value (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 49,245 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 64,068 | $0.02 | `0958d28` | superseded |

## use-case/radio-group--pre-select (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 55,713 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 37,664 | $0.01 | `0958d28` | superseded |

## use-case/radio-group--the-name-attribute (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 45,449 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 26,585 | $0.0097 | `0958d28` | superseded |

## use-case/select--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 49,847 | $0.02 | `0958d28` | **current** |

## use-case/select--pre-select (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,892 | $0.01 | `0958d28` | **current** |

## use-case/select--rendering-and-updating-select-options (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 48,821 | $0.02 | `0958d28` | **current** |

## use-case/select--validation (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 89,896 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 80,574 | $0.03 | `0958d28` | superseded |

## use-case/select-rich--checked-index-value (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 71,943 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 98,973 | $0.03 | `0958d28` | superseded |

## use-case/select-rich--custom-invoker (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 98,058 | $0.03 | `0958d28` | **current** |

## use-case/select-rich--disabled-select (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 63,884 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 37,463 | $0.01 | `0958d28` | superseded |

## use-case/select-rich--interaction-mode (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 88,418 | $0.03 | `0958d28` | **current** |

## use-case/select-rich--many-options-with-scrolling (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 88,729 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **94.4%** | 91.7% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 80,061 | $0.03 | `0958d28` | superseded |

## use-case/select-rich--model-value (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 55,036 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 60,250 | $0.02 | `0958d28` | superseded |

## use-case/select-rich--no-default-selection (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 128,256 | $0.04 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 54,212 | $0.02 | `0958d28` | superseded |

## use-case/select-rich--options-with-html (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 177,573 | $0.06 | `0958d28` | **current** |

## use-case/select-rich--read-only-prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 67,605 | $0.02 | `0958d28` | **current** |

## use-case/select-rich--render-options (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 82,231 | $0.03 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 42,603 | $0.01 | `0958d28` | superseded |

## use-case/select-rich--single-option (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 57,945 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 43,885 | $0.01 | `0958d28` | superseded |

## use-case/steps--conditions (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 56,088 | $0.02 | `0958d28` | **current** |

## use-case/steps--define-steps (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 48,841 | $0.02 | `0958d28` | **current** |

## use-case/steps--events (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 46,489 | $0.02 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 45,218 | $0.02 | `0958d28` | superseded |

## use-case/steps--forward-only-steps (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 56,650 | $0.02 | `0958d28` | **current** |

## use-case/switch--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 30,446 | $0.0099 | `0958d28` | **current** |

## use-case/switch--validation (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | 3/3 | 3/3 | 0 | 133,146 | $0.04 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **88.9%** | 83.3% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 248,615 | $0.08 | `0958d28` | superseded |

## use-case/switch--with-model-value-changed-handler (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 30,659 | $0.01 | `0958d28` | **current** |

## use-case/tabs--disabled-tabs (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 43,418 | $0.01 | `0958d28` | **current** |

## use-case/tabs--distribute-new-elements (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,816 | $0.01 | `0958d28` | **current** |

## use-case/tabs--nesting-tabs (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,068 | $0.01 | `0958d28` | **current** |

## use-case/tabs--selected-index (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 35,720 | $0.01 | `0958d28` | **current** |

## use-case/tabs--slots-order (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 40,063 | $0.01 | `0958d28` | **current** |

## use-case/textarea--disabled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 34,045 | $0.01 | `0958d28` | **current** |

## use-case/textarea--intersection-observer (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 31,178 | $0.01 | `0958d28` | **current** |

## use-case/textarea--non-growing (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 29,467 | $0.0097 | `0958d28` | **current** |

## use-case/textarea--prefilled (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,381 | $0.01 | `0958d28` | **current** |

## use-case/textarea--readonly (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,280 | $0.01 | `8f10d69` | **current** · 1 older |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **91.7%** | 91.7% | 91.7% | 0.0 | 3 | — | 3/3 | 0 | 33,338 | $0.01 | `0958d28` | superseded |

## use-case/textarea--stop-growing (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 37,198 | $0.01 | `0958d28` | **current** |

## use-case/tooltip--arrow (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 34,424 | $0.01 | `0958d28` | **current** |

## use-case/tooltip--invokerrelation (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 89,279 | $0.03 | `0958d28` | **current** |

## use-case/tooltip--mobile-longpress (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 48,663 | $0.02 | `0958d28` | **current** |

## use-case/tooltip--override-popper-configuration (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 130,688 | $0.04 | `0958d28` | **current** |

## use-case/tooltip--placements (component)

| Model | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `8f10d69` | — |
| `anthropic-claude-haiku-5-5` | unversioned | n/a | n/a | n/a | n/a | 0 (n/a) | — | n/a | n/a | n/a | n/a — recorded before the token split | `868a313` | — |
| `anthropic-claude-haiku-5-5` | unversioned | **100.0%** | 100.0% | 100.0% | 0.0 | 3 | — | 3/3 | 0 | 84,031 | $0.03 | `0958d28` | **current** |

¹ fewer than 3 samples: indicative only.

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
| `anthropic-claude-haiku-5-5` | $0.1 | $0.5 | <https://www.claude.com/pricing> | aggregator | 2026-11-19 |
| `claude-haiku-4-5` | — | — | no published rate found | — | — |
| `deepseek-v4-1-flash` | $0.15 | $0.6 | <https://llmgateway.io/providers/runware> | aggregator | 2026-10-12 |
| `deepseek-v4-flash` † | $0.076 | $0.153 | <https://llmgateway.io/providers/runware> | aggregator | 2026-10-12 |

- `anthropic-claude-haiku-5-5`: vendor pricing page, not a model schema: publishes two context tiers, <=100K at $0.10 in / $0.50 out and >100K at $0.50 in / $2.50 out; the <=100K tier is used here. Runware lists the same $0.10 input rate on runware.ai/pricing, and the id resolves via api.runware.ai/v1/chat/completions
- `deepseek-v4-1-flash`: runware publishes no schema for this slug; the input rate matches runware.ai/pricing
- `deepseek-v4-flash`: runware publishes no schema for this slug; deepseek retire this id and serve it at the V4.1 Flash price
