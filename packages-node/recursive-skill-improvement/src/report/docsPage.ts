/**
 * Renders the results ledger as a static markdown table page for the docs site.
 *
 * Static on purpose: the docs site is Eleventy with `eleventyNavigation` frontmatter, so a committed
 * markdown page needs no change in the site repository and no data-file coupling — the same
 * generated-artifact pattern the skill references already use.
 *
 * Two honesty rules from the harness itself, enforced here:
 * - a cell with fewer than 3 samples is marked indicative, because a single sample is never quoted;
 * - a cell with no comparable run prints `n/a`, never `0%` (an endpoint failure is not a zero score).
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  costTotal,
  isMetered,
  legacyRows,
  liveCells,
  routeOf,
  upgradeEntry,
  UNKNOWN_ROUTE,
  UNVERSIONED,
} from './ledger.ts';
import type { Ledger, LedgerEntry, LiveCell } from './ledger.ts';
import { RATES, formatUsd } from '../pricing/models.ts';
import { interactionOnlyReason, NOT_INITIAL_CONFIGURATION } from '../scenarios/useCaseBehaviour.ts';

/** Below this, cross-run variance is not meaningful. */
const INDICATIVE_BELOW = 3;

function percent(value: number | null): string {
  return value === null ? 'n/a' : `${(value * 100).toFixed(1)}%`;
}

function cell(entry: LedgerEntry, value: (entry: LedgerEntry) => string): string {
  if (entry.samples === 0) return 'n/a';
  // No run modified the deliverable: there is no comparable score, and 0% would read as a failure.
  if (entry.attempts === 0 || entry.mean === null) return 'n/a';
  return value(entry);
}

function meanCell(entry: LedgerEntry): string {
  const rendered = cell(entry, e => `**${percent(e.mean)}**`);
  // The mean covers the runs that modified the deliverable only — mark it when that is not all of them.
  return entry.attempts > 0 && entry.attempts < entry.samples ? `${rendered}²` : rendered;
}

function samplesCell(entry: LedgerEntry): string {
  if (entry.samples === 0) return '0 (n/a)';
  return entry.samples < INDICATIVE_BELOW ? `${entry.samples}¹` : String(entry.samples);
}

function behaviourCell(entry: LedgerEntry): string {
  if (interactionOnlyReason(entry.scenario) !== undefined) return NOT_INITIAL_CONFIGURATION;
  if (entry.behaviourTotal === 0) return '—';
  return `${entry.behaviourPassed}/${entry.behaviourTotal}`;
}

function tokensPerRun(entry: LedgerEntry): string {
  return entry.samples === 0
    ? 'n/a'
    : Math.round(entry.tokens / entry.samples).toLocaleString('en-US');
}

/**
 * Cost for the whole cell, or an explicit absence — never a guessed number. Only the metered route has a
 * cost; a subscription run's CLI cost is notional, and a legacy row's route is unknown, so its stored cost
 * (if any) is not shown.
 */
function costCell(entry: LedgerEntry): string {
  if (entry.provider === UNKNOWN_ROUTE) return 'unknown route — not priced';
  if (!isMetered(entry.provider)) return 'subscription — not priced';
  if (entry.cost !== undefined) return formatUsd(entry.cost);
  const rate = RATES[entry.model];
  if (!rate) return 'no published rate';
  // A cell that used the cache is only priced when its model publishes a rate for each cache class it used.
  if ((entry.cacheCreationTokens ?? 0) > 0 && rate.cacheWrite === undefined)
    return 'no published cache-write rate';
  if ((entry.cacheReadTokens ?? 0) > 0 && rate.cached === undefined)
    return 'no published cache-read rate';
  // The model has a rate but the row predates input/output tracking; $0.00 would be a lie.
  return 'n/a — recorded before the token split';
}

function routeCell(entry: LedgerEntry): string {
  return entry.provider === UNKNOWN_ROUTE
    ? `\`${UNKNOWN_ROUTE}\` (legacy)`
    : `\`${routeOf(entry)}\``;
}

/** True when the provider has withdrawn the model, so this cell is history. */
function isRetired(entry: LedgerEntry): boolean {
  return entry.retired === true;
}

/** The prompt version as shown on the page: the short hash, or `unversioned` for a pre-versioning row. */
function promptCell(entry: LedgerEntry): string {
  return entry.scenarioHash === UNVERSIONED ? UNVERSIONED : `\`${entry.scenarioHash.slice(0, 7)}\``;
}

/**
 * One line of the live picture, for one route. Each route is its own group: its numbers are never mixed
 * with another route's, and a subscription route has no cost to sum.
 */
function routeLine(route: string, cells: LiveCell[]): string {
  // A cell no run attempted has no score: it is neither at nor below 100%, and is counted on its own.
  const notAttempted = cells.filter(cell => cell.entry.mean === null).length;
  const at100 = cells.filter(cell => cell.entry.mean === 1).length;
  const below = cells.filter(cell => cell.entry.mean !== null && cell.entry.mean < 1).length;
  const head =
    `- **${route}**: ${cells.length} live cell(s) — **${at100} at 100%**, ${below} below 100%` +
    (notAttempted > 0 ? `, ${notAttempted} not attempted (n/a, no score).` : '.');
  const rows = cells.map(cell => cell.entry);
  if (!isMetered(rows[0].provider)) {
    return `${head} Subscription route, not priced: the CLI's notional cost is not recorded, so no cost is shown or summed.`;
  }
  const total = costTotal(rows);
  const priced =
    total.usd === undefined
      ? 'no cell has a published rate, so none is priced'
      : `${formatUsd(total.usd)} over ${total.priced} priced cell(s)`;
  const unpriced =
    total.unpriced > 0 ? `; ${total.unpriced} unpriced cell(s) are not counted as $0` : '';
  return `${head} Cost: ${priced}${unpriced}.`;
}

/**
 * The headline the ledger page exists to support: how many *live* cells sit at 100%, per route.
 *
 * Retired models are deliberately excluded here, not silently dropped from the tables: a cell row for
 * a withdrawn model id is history, so counting it beside a current measurement would inflate the "all
 * at 100%" picture. Legacy rows (no recorded route) are reported as a count, never folded into a route.
 */
function liveSummary(live: LiveCell[], legacy: LedgerEntry[], removed: number): string {
  const retired = live.filter(cell => isRetired(cell.entry));
  const active = live.filter(cell => !isRetired(cell.entry));
  const routes = [...new Set(active.map(cell => routeOf(cell.entry)))].sort();
  const superseding = active.filter(cell => cell.olderRows > 0);
  const retiredModels = [...new Set(retired.map(cell => cell.entry.model))].sort();
  const legacyCells = new Set(legacy.map(entry => `${entry.model}|${entry.scenario}`)).size;
  const lines = [
    'Each route is its own group: nothing is averaged or summed across routes. Newest measured (n>0) row per route × model × scenario, retired models excluded.',
    '',
    ...routes.map(route =>
      routeLine(
        route,
        active.filter(cell => routeOf(cell.entry) === route),
      ),
    ),
  ];
  if (legacy.length > 0) {
    lines.push(
      `- **\`${UNKNOWN_ROUTE}\` (legacy)**: ${legacy.length} measured row(s) across ${legacyCells} cell(s), written before the route was recorded. They are kept and shown in the tables marked \`${UNKNOWN_ROUTE}\`, and are left out of every route above; they are not assigned a route.`,
    );
  }
  if (superseding.length > 0) {
    lines.push(
      `\n${superseding.length} live cell(s) also have older measured rows for an earlier prompt version or skill revision; those rows are kept, marked \`superseded\` in their scenario table, and counted in the \`History\` column.`,
    );
  }
  if (removed > 0) {
    lines.push(
      `\n${removed} cell(s) belong to a scenario that is no longer registered (its use case was removed or moved out of its docs page). They are kept as history in their tables and are not counted above.`,
    );
  }
  if (retired.length > 0) {
    lines.push(
      `\n${retired.length} further cell(s) belong to a withdrawn model (${retiredModels
        .map(model => `\`${model}\``)
        .join(', ')}) and are marked † as history below; they do not count in the headline.`,
    );
  }
  return lines.join('\n');
}

export type QualityPageOptions = {
  /**
   * The scenario names in the registry now. A ledger row whose scenario is not registered is history (its use case
   * was removed or moved), so it is shown as such and is NOT counted in the live picture. Without this option every
   * row counts, which is how the page read before the registry was consulted.
   */
  registered?: ReadonlySet<string>;
};

export function renderQualityPage(ledger: Ledger, options: QualityPageOptions = {}): string {
  const lines: string[] = [];
  // Rows from disk are upgraded here too, so a caller that hands in an older shape still renders honestly.
  const entries = ledger.entries.map(upgradeEntry);
  const isRegistered = (scenario: string) =>
    options.registered === undefined || options.registered.has(scenario);
  const everyLive = liveCells(entries);
  const live = everyLive.filter(cell => isRegistered(cell.entry.scenario));
  const removedLive = everyLive.length - live.length;
  const liveRows = new Set(live.map(cell => cell.entry));
  const olderRowsOf = new Map(live.map(cell => [cell.entry, cell.olderRows]));
  const scenarios = [...new Set(entries.map(entry => entry.scenario))].sort();
  const hasIndicative = entries.some(
    entry => entry.samples > 0 && entry.samples < INDICATIVE_BELOW,
  );

  lines.push('---');
  lines.push('parts:');
  lines.push('  - Node Tools');
  lines.push("title: 'recursive-skill-improvement: quality'");
  lines.push('eleventyNavigation:');
  lines.push('  key: Node Tools >> recursive-skill-improvement quality');
  lines.push('  parent: Node Tools >> recursive-skill-improvement');
  lines.push('  title: Quality');
  lines.push('  order: 20');
  lines.push('---');
  lines.push('');
  lines.push('# recursive-skill-improvement: quality');
  lines.push('');
  lines.push(
    '> Generated from `packages-node/recursive-skill-improvement/results/ledger.json` by ' +
      '`npm run eval:docs -w packages-node/recursive-skill-improvement`. Do not edit by hand.',
  );
  lines.push('');
  lines.push(
    'Scores are the recursive-skill-improvement convention checks plus behaviour in a real browser, on small ' +
      'isolated scenarios. They say whether the skill produced working code for **these** prompts, ' +
      'not how good the skill is in general.',
  );
  lines.push('');
  lines.push(
    '`Rev` is the skill revision the row was measured against — the git tree hash of the skill ' +
      'directory, so it changes when the skill does and not when an unrelated commit lands. A ' +
      'scenario can hold rows from more than one revision; they are listed newest first, and only ' +
      'rows on the same revision are comparable.',
  );
  lines.push('');
  lines.push(
    '`Prompt` is the prompt version: a short hash of what the scenario is scored against (its prompt, ' +
      'starting files, golden, checks and behaviour test). Changing any of them is a new measurement, so it ' +
      'is a new row, and the row it replaces stays on this page. `unversioned` marks a row measured before ' +
      'prompt versions were recorded. The `History` column marks the current row of each cell and counts ' +
      'the older measured rows it supersedes.',
  );
  lines.push('');
  lines.push(
    '`Route` is the provider and the subject. `openai-compatible` is a raw model call through an ' +
      'OpenAI-compatible endpoint (`model`); `anthropic-compatible` is the same kind of call through the ' +
      'Anthropic Messages shape, with prompt caching (`model`); `copilot` and `claude-code` are agent runtimes that bring their ' +
      'own prompt and plan (`agent`). A number is only ever read against its own route. `unknown` marks a ' +
      'row written before the route was recorded: it is kept, it is never assigned a route, and it is ' +
      'left out of the live picture. The metered routes are priced; a subscription route shows no cost.',
  );
  lines.push('');
  lines.push(`Ledger updated: ${ledger.updatedAt || 'n/a'}`);
  lines.push('');
  lines.push('## Live picture');
  lines.push('');
  lines.push(liveSummary(live, legacyRows(entries), removedLive));
  lines.push('');

  for (const scenario of scenarios) {
    const rows = entries
      .filter(entry => entry.scenario === scenario)
      .sort((a, b) => (b.ranAt ?? '').localeCompare(a.ranAt ?? ''));
    const kind = rows[0]?.kind ?? 'unknown';
    lines.push(`## ${scenario} (${kind})`);
    lines.push('');
    if (!isRegistered(scenario)) {
      lines.push(
        'Not in the scenario registry any more: the use case was removed or moved. Its rows are history and are not in the live picture.',
      );
      lines.push('');
    }
    lines.push(
      '| Model | Route | Prompt | Mean | Min | Max | sd | n | Behaviour | Attempts | Redo | Tokens/run | Cost | Rev | History |',
    );
    lines.push(
      '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    );
    for (const entry of rows) {
      // A retired model's row is history: mark it so it is never read as a current measurement.
      const model = isRetired(entry) ? `\`${entry.model}\` †` : `\`${entry.model}\``;
      const history =
        entry.provider === UNKNOWN_ROUTE
          ? entry.samples === 0
            ? '—'
            : 'legacy · not aggregated'
          : !isRegistered(entry.scenario)
            ? entry.samples === 0
              ? '—'
              : 'removed from registry'
            : liveRows.has(entry)
              ? `**current**${olderRowsOf.get(entry) ? ` · ${olderRowsOf.get(entry)} older` : ''}`
              : entry.samples === 0
                ? '—'
                : 'superseded';
      lines.push(
        `| ${model} ` +
          `| ${routeCell(entry)} ` +
          `| ${promptCell(entry)} ` +
          `| ${meanCell(entry)} ` +
          `| ${cell(entry, e => percent(e.min))} ` +
          `| ${cell(entry, e => percent(e.max))} ` +
          `| ${cell(entry, e => (e.stdDev ?? 0).toFixed(1))} ` +
          `| ${samplesCell(entry)} ` +
          `| ${behaviourCell(entry)} ` +
          `| ${entry.samples === 0 ? 'n/a' : `${entry.attempts}/${entry.samples}`} ` +
          `| ${entry.samples === 0 ? 'n/a' : entry.redoable} ` +
          `| ${tokensPerRun(entry)} ` +
          `| ${costCell(entry)} ` +
          `| \`${entry.skillRevision.slice(0, 7)}\` ` +
          `| ${history} |`,
      );
    }
    lines.push('');
  }

  if (hasIndicative) {
    lines.push(`¹ fewer than ${INDICATIVE_BELOW} samples: indicative only.`);
    lines.push('');
  }
  if (scenarios.some(scenario => interactionOnlyReason(scenario) !== undefined)) {
    lines.push(
      `${NOT_INITIAL_CONFIGURATION}: the behaviour tier verifies a component's initial configuration. These ` +
        'scenarios claim what emerges from a sequence of user interactions, so they have no behaviour spec; ' +
        'their convention checks still score. The reasons are in `INTERACTION_ONLY_USE_CASES` ' +
        '(`src/scenarios/useCaseBehaviour.ts`).',
    );
    lines.push('');
  }
  if (entries.some(entry => entry.attempts > 0 && entry.attempts < entry.samples)) {
    lines.push('² the mean covers only the runs that modified the deliverable — see Attempts.');
    lines.push('');
  }
  if (entries.some(entry => entry.samples > 0 && entry.attempts === 0)) {
    lines.push(
      'A row also prints `n/a` when no run modified the deliverable: an untouched file is ' +
        '*not attempted*, which says nothing about the skill and must not read as a score of zero.',
    );
    lines.push('');
  }

  lines.push(
    'A `n/a` row means every run had to be redone because the endpoint failed — not a score of zero. ' +
      '"Attempts" is how many runs actually modified the deliverable; a run that never wrote ' +
      'anything is recorded as *not attempted* rather than as a wrong answer.',
  );
  lines.push('');
  if (entries.some(isRetired)) {
    lines.push(
      '† a withdrawn model id (`retired` on its rate): its rows are history and are excluded from the ' +
        '"Live picture" above, so a retired model can never be counted beside a current measurement. The ' +
        'rows stay listed so a past measurement is not lost.',
    );
    lines.push('');
  }
  lines.push('## Rates used for the cost column');
  lines.push('');
  lines.push('USD per 1M tokens, as read from the sources below. Input and output are priced');
  lines.push(
    'separately; cached input is not discounted here, so a published cost is an upper bound.',
  );
  lines.push('');
  lines.push('| Model | Input /1M | Output /1M | Source | Confidence | Read |');
  lines.push('| --- | --- | --- | --- | --- | --- |');
  for (const model of [...new Set(entries.map(entry => entry.model))].sort()) {
    const rate = RATES[model];
    lines.push(
      rate
        ? `| \`${model}\`${rate.retired ? ' †' : ''} | $${rate.input} | $${rate.output} | <${rate.source}> | ${rate.confidence} | ${rate.retrievedAt} |`
        : `| \`${model}\` | — | — | no published rate found | — | — |`,
    );
  }
  lines.push('');
  for (const model of [...new Set(entries.map(entry => entry.model))].sort()) {
    const note = RATES[model]?.note;
    if (note) lines.push(`- \`${model}\`: ${note}`);
  }
  lines.push('');

  return `${lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trimEnd()}\n`;
}

export function writeQualityPage(
  file: string,
  ledger: Ledger,
  options: QualityPageOptions = {},
): string {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, renderQualityPage(ledger, options));
  return file;
}
