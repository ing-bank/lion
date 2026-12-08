/**
 * The results ledger: one row per measured cell, and the latest comparable result per cell on the page.
 *
 * Run records *accumulate* — one markdown file per invocation — so a page rendered from them would
 * repeat every scenario once per re-run. A cell's row carries no timestamp, so re-running the same
 * cell updates its row instead of adding another. That makes the generated docs page idempotent:
 * rendering it twice, or after ten runs, produces the same table.
 *
 * The skill revision is the git tree hash of the skill directory, not the commit: changes elsewhere
 * in the repo must not invalidate every result row.
 *
 * A cell is `(skillRevision, model, scenario, provider, subject, scenarioHash)`. The scenario hash is
 * the prompt version: a change to a scenario's prompt does not change the skill, so without it a new
 * measurement would land on the old key and silently replace the baseline it is compared against.
 *
 * Routes are never averaged together. An aggregate is always taken over one route (provider + subject),
 * so a number on the page can never blend an API run with an agent run or a subscription run.
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { SkillTesterReport } from '../skillTester.ts';
import type { TestScenario } from '../scenarios/types.ts';
import { costOfUsage, isRetiredModel } from '../pricing/models.ts';

/**
 * Version 4 splits the input into its cache classes: `cacheCreationTokens` and `cacheReadTokens` sit beside
 * `promptTokens` (the uncached input), and the cost is priced per class. A version 3 row has no cache fields,
 * and nothing is back-filled into it: its stored cost stays as it was written.
 * Version 3 makes the route explicit: `provider` and `subject` are always present, and a row written
 * before the route was recorded is `unknown`. Version 2 added the prompt version (`scenarioHash`).
 * Older files are upgraded on read, and nothing is guessed.
 */
export const LEDGER_VERSION = 4;

/**
 * The prompt version of a row written before prompt versions were recorded. Its prompt is unknown, so
 * it is never matched to a current prompt. It stays in the ledger as history.
 */
export const UNVERSIONED = 'unversioned';

/**
 * The route of a row written before the route was recorded. It is never assigned a real route: the row
 * is kept as history and left out of every aggregate, and the page reports it separately.
 */
export const UNKNOWN_ROUTE = 'unknown';

export type LedgerProvider =
  | 'openai-compatible'
  | 'anthropic-compatible'
  | 'copilot'
  | 'claude-code'
  | typeof UNKNOWN_ROUTE;
export type LedgerSubject = 'model' | 'agent' | typeof UNKNOWN_ROUTE;

export type LedgerEntry = {
  skillRevision: string;
  model: string;
  scenario: string;
  kind: string;
  /**
   * The prompt version: a short hash of everything the scenario is measured against (see `scenarioHash`).
   * A row with a different value is a different measurement, so it never replaces this one.
   */
  scenarioHash: string;
  samples: number;
  /**
   * The score stats over the ATTEMPTED runs. `null` when no run attempted the task (`attempts === 0`): there is
   * no score, and a stored 0 was read as "0%" in the raw ledger although no run was ever scored.
   */
  mean: number | null;
  min: number | null;
  max: number | null;
  stdDev: number | null;
  behaviourPassed: number;
  behaviourTotal: number;
  attempts: number;
  redoable: number;
  tokens: number;
  /**
   * The input/output split, kept because a cost needs both rates. On the `anthropic-compatible` route
   * `promptTokens` is the uncached input only; the cache classes are `cacheCreationTokens` and
   * `cacheReadTokens`. On the OpenAI-compatible route the cache fields are zero, because that route does
   * not report them. A row from before version 4 has no cache fields: they are absent, not zero.
   */
  promptTokens: number;
  completionTokens: number;
  /** Input tokens written to the prompt cache (`anthropic-compatible` only). Priced at the cache-write rate. */
  cacheCreationTokens?: number;
  /** Input tokens read from the prompt cache (`anthropic-compatible` only). Priced at the cache-read rate. */
  cacheReadTokens?: number;
  /** Reads of dependencies (node_modules) in this cell - a failure signal, not neutral. */
  dependencyFilesRead?: number;
  dependencyBytesRead?: number;
  /**
   * USD for the whole cell. Present only on a metered route (`openai-compatible`, `anthropic-compatible`) and
   * only when the model has a published rate for every token class the cell used. Absent means "not priced", never zero: see `costTotal`.
   */
  cost?: number;
  /**
   * Which route produced the cell: an OpenAI-compatible endpoint, the Copilot SDK, or the Claude Code CLI.
   * `unknown` marks a row written before the route was recorded. Part of the cell identity, so an agent
   * run can never silently overwrite a model run that happens to use the same model name.
   */
  provider: LedgerProvider;
  /**
   * Derived from the provider: `model` for the raw API route, `agent` for a runtime that brings its own
   * system prompt and plan. The reporting rule is that the two are never averaged together.
   */
  subject: LedgerSubject;
  /**
   * The model id was withdrawn by its provider, so this cell is history. Stamped from `RATES` (the
   * single source of truth) on both read and write, so it cannot drift from the rate sheet, and the
   * results page excludes retired cells from the live picture instead of counting them beside current
   * measurements. `deepseek-v4-flash` is the measured case: deepseek retired the id and serve it at the
   * V4.1 Flash price.
   */
  retired?: boolean;
  ranAt: string;
};

/** `version` is a number, not the literal: a version 1 or 2 file is read and upgraded, so the type must admit it. */
export type Ledger = { version: number; updatedAt: string; entries: LedgerEntry[] };

/** What a scenario is measured against: everything here can move a score, so everything here is versioned. */
export type ScenarioDefinition = Pick<
  TestScenario,
  'prompt' | 'targetFile' | 'files' | 'expectedTransformedFiles' | 'checks' | 'behaviour'
>;

/**
 * Sort object keys recursively, so the hash does not depend on the order keys were written in the
 * scenario source. Reordering keys in a scenario file is not a new measurement.
 */
function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map(key => [key, sortKeys((value as Record<string, unknown>)[key])]),
    );
  }
  return value;
}

/**
 * The prompt version of a scenario: a short hash of the definition the run is scored against.
 *
 * The prompt is the headline, but the starting files, the golden, the checks and the behaviour test
 * decide the score just as much: edit any one of them and the same skill gets a different number for the
 * same cell. So all of them are in the hash. Left out, because they cannot move a score: `name` and `kind`
 * (the name is already in the key), `description` and `goldenProvenance` (prose), and a check's
 * `description` (report text).
 */
export function scenarioHash(scenario: ScenarioDefinition): string {
  const definition = {
    prompt: scenario.prompt,
    targetFile: scenario.targetFile,
    files: scenario.files,
    expectedTransformedFiles: scenario.expectedTransformedFiles,
    checks: (scenario.checks ?? []).map(check => ({ ...check, description: undefined })),
    behaviour: scenario.behaviour
      ? { testSource: scenario.behaviour.testSource, minimum: scenario.behaviour.minimum }
      : null,
  };
  return createHash('sha256')
    .update(JSON.stringify(sortKeys(definition)))
    .digest('hex')
    .slice(0, 12);
}

/** The subject a route produces. Only the raw API route is a model; every other route is an agent. */
export function subjectOf(provider: LedgerProvider): LedgerSubject {
  if (provider === UNKNOWN_ROUTE) return UNKNOWN_ROUTE;
  return isMetered(provider) ? 'model' : 'agent';
}

/**
 * True when the route is billed per token at a published rate, so a cost can be stated. Every other
 * route is a subscription (Claude Code, Copilot), whose CLI cost is notional, so no cost is stored.
 */
export function isMetered(provider: LedgerProvider): boolean {
  return provider === 'openai-compatible' || provider === 'anthropic-compatible';
}

/** The route as shown on the page, e.g. `openai-compatible · model`. */
export function routeOf(entry: Pick<LedgerEntry, 'provider' | 'subject'>): string {
  return `${entry.provider} · ${entry.subject}`;
}

/**
 * The cell identity. Every part that changes what a number means is in it: the revision (the skill),
 * the route (provider and subject), and the prompt version (the task). Only the newest row of a cell is
 * shown as current; older rows of the same cell stay in the ledger.
 */
export function ledgerKey(
  entry: Pick<
    LedgerEntry,
    'skillRevision' | 'model' | 'scenario' | 'provider' | 'subject' | 'scenarioHash'
  >,
): string {
  return [
    entry.skillRevision,
    entry.model,
    entry.scenario,
    entry.provider,
    entry.subject,
    entry.scenarioHash,
  ].join('|');
}

/**
 * The aggregation key: one route, one model, one scenario. Rows that share it are the same live cell, and
 * rows on different routes never share it, so no aggregate built on it can blend routes.
 */
export function routeCellKey(
  entry: Pick<LedgerEntry, 'provider' | 'subject' | 'model' | 'scenario'>,
): string {
  return [entry.provider, entry.subject, entry.model, entry.scenario].join('|');
}

/**
 * Bring a row read from disk up to the current shape. Nothing is guessed: a field the row never had is
 * stamped with the value that describes it honestly (`unversioned` for the prompt, `unknown` for the
 * route), and the retirement flag is derived from the model's status, not from the row.
 */
export function upgradeEntry(entry: LedgerEntry): LedgerEntry {
  const provider = entry.provider ?? UNKNOWN_ROUTE;
  return withRetirement({
    ...entry,
    provider,
    subject: entry.subject ?? subjectOf(provider),
    scenarioHash: entry.scenarioHash ?? UNVERSIONED,
    // A row with no attempted run has no score. Rows written before this rule stored 0 for it.
    ...(entry.attempts === 0 ? NO_SCORE : {}),
  });
}

/** The stats of a cell no run attempted: absent, never 0. */
const NO_SCORE = { mean: null, min: null, max: null, stdDev: null } as const;

export function loadLedger(file: string): Ledger {
  const empty: Ledger = {
    version: LEDGER_VERSION,
    updatedAt: new Date().toISOString(),
    entries: [],
  };
  if (!fs.existsSync(file)) return empty;
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf-8')) as Partial<Ledger>;
    return {
      version: LEDGER_VERSION,
      updatedAt: parsed.updatedAt ?? '',
      entries: (parsed.entries ?? []).map(upgradeEntry),
    };
  } catch {
    // A corrupt ledger must not take a sweep down; the next write repairs it.
    return empty;
  }
}

/**
 * Stamp the retirement flag from the single source of truth (`RATES`), so it never drifts from the
 * rate sheet. A non-retired entry is returned untouched (no `retired: false` noise).
 */
function withRetirement<T extends { model: string }>(entry: T): T & { retired?: boolean } {
  return isRetiredModel(entry.model) ? { ...entry, retired: true } : entry;
}

export function writeLedger(file: string, ledger: Ledger): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(ledger, null, 2)}\n`);
}

function statsOf(scores: number[]) {
  if (scores.length === 0) return NO_SCORE;
  const mean = scores.reduce((sum, value) => sum + value, 0) / scores.length;
  const variance = scores.reduce((sum, value) => sum + (value - mean) ** 2, 0) / scores.length;
  return { mean, min: Math.min(...scores), max: Math.max(...scores), stdDev: Math.sqrt(variance) };
}

/**
 * Fold one report into the ledger. A row for the same cell (same revision, model, route and prompt
 * version) is replaced by a re-run. A row for a different prompt version is a new row, and the older one
 * stays.
 */
export function updateLedger(
  ledger: Ledger,
  report: SkillTesterReport,
  scenarios: TestScenario[],
  skillRevision: string,
): Ledger {
  const kinds = new Map(scenarios.map(scenario => [scenario.name, scenario.kind]));
  const hashes = new Map(scenarios.map(scenario => [scenario.name, scenarioHash(scenario)]));
  // A scenario missing from the list has no definition to version against: it is stamped as unversioned
  // rather than given a hash of something else.
  const hashOf = (name: string) => hashes.get(name) ?? UNVERSIONED;
  // Every row this report writes carries the route of the run that produced it. A placeholder written
  // without one would be read as a legacy row, which is exactly the ambiguity this field removes.
  // A report that does not say which route produced it is `unknown`, never a guessed route.
  const provider: LedgerProvider = report.provider ?? UNKNOWN_ROUTE;
  const subject = subjectOf(provider);
  // Every row is upgraded before it is keyed, so a row written without a route and the same row read back
  // with `unknown` are the same cell.
  const byKey = new Map<string, LedgerEntry>();
  const put = (row: LedgerEntry) => {
    const upgraded = upgradeEntry(row);
    byKey.set(ledgerKey(upgraded), upgraded);
  };
  ledger.entries.forEach(put);

  // Every (model, scenario) that has runs gets a row, read from the runs themselves. Not from
  // `perModelScenario`: that summary holds attempted runs only, so a cell whose every run was a no-op never
  // reached the ledger, and an earlier placeholder for the same key (samples 0) stayed in its place.
  // Measured: use-case/input-file--features, three unattempted samples on 2026-12-03, recorded nowhere.
  const cellsRun = new Map<string, { model: string; scenario: string }>();
  for (const run of report.runs) {
    cellsRun.set(`${run.model}\u0000${run.scenario}`, { model: run.model, scenario: run.scenario });
  }
  for (const summary of cellsRun.values()) {
    const runs = report.runs.filter(
      run => run.model === summary.model && run.scenario === summary.scenario,
    );

    // A run that never modified the deliverable says nothing about the skill, so it is excluded from
    // the score stats: counting it as a zero is the mirror image of the false floor a no-op used to
    // collect. `samples` stays the number of runs, so the page can show "0/3 attempted" instead of
    // silently dropping the scenario.
    const attempted = runs.filter(run => run.agentRun.attempted);
    const withBehaviour = attempted.filter(run => run.behaviour);
    // Only the metered route is priced. A subscription run has a notional CLI cost that is not what the
    // user pays, so it is left unpriced rather than stored as a number.
    const sumOf = (pick: (run: (typeof runs)[number]) => number | undefined) =>
      runs.reduce((sum, run) => sum + (pick(run) ?? 0), 0);
    const promptTokens = sumOf(run => run.agentRun.promptTokens);
    const completionTokens = sumOf(run => run.agentRun.completionTokens);
    const cacheCreationTokens = sumOf(run => run.agentRun.cacheCreationTokens);
    const cacheReadTokens = sumOf(run => run.agentRun.cacheReadTokens);
    const cost = isMetered(provider)
      ? costOfUsage(summary.model, {
          input: promptTokens,
          cacheCreation: cacheCreationTokens,
          cacheRead: cacheReadTokens,
          output: completionTokens,
        })
      : undefined;
    const entry: LedgerEntry = {
      skillRevision,
      model: summary.model,
      scenario: summary.scenario,
      kind: kinds.get(summary.scenario) ?? 'unknown',
      scenarioHash: hashOf(summary.scenario),
      // Recorded per cell so an agent run can never be read as a model run, nor averaged with one.
      provider,
      subject,
      samples: runs.length,
      ...statsOf(attempted.map(run => run.score.score)),
      behaviourPassed: withBehaviour.filter(run => run.behaviour?.passed).length,
      behaviourTotal: withBehaviour.length,
      attempts: attempted.length,
      redoable: report.redoable.filter(
        run => run.model === summary.model && run.scenario === summary.scenario,
      ).length,
      tokens: runs.reduce((sum, run) => sum + run.agentRun.totalTokens, 0),
      promptTokens,
      completionTokens,
      cacheCreationTokens,
      cacheReadTokens,
      // Dependency reads are persisted per cell so a docs gap stays visible across revisions.
      dependencyFilesRead: runs.reduce(
        (sum, run) =>
          sum + ((run.agentRun as { dependencyFilesRead?: number }).dependencyFilesRead ?? 0),
        0,
      ),
      dependencyBytesRead: runs.reduce(
        (sum, run) =>
          sum + ((run.agentRun as { dependencyBytesRead?: number }).dependencyBytesRead ?? 0),
        0,
      ),
      ...(cost === undefined ? {} : { cost }),
      ranAt: report.finishedAt,
    };
    put(entry);
  }

  // A scenario that ends with no comparable run is a real absence, not a non-scenario: record a
  // placeholder so the page can print n/a instead of pretending the scenario does not exist.
  const models = new Set([
    ...report.runs.map(run => run.model),
    ...report.redoable.map(run => run.model),
  ]);
  for (const model of models) {
    for (const scenario of scenarios) {
      const key = ledgerKey({
        skillRevision,
        model,
        scenario: scenario.name,
        provider,
        subject,
        scenarioHash: hashOf(scenario.name),
      });
      if (byKey.has(key)) continue;
      put({
        skillRevision,
        model,
        scenario: scenario.name,
        kind: kinds.get(scenario.name) ?? 'unknown',
        scenarioHash: hashOf(scenario.name),
        provider,
        subject,
        samples: 0,
        ...NO_SCORE,
        behaviourPassed: 0,
        behaviourTotal: 0,
        attempts: 0,
        // A scenario with no comparable run has no reads to report; keep the entry shape uniform.
        dependencyFilesRead: 0,
        dependencyBytesRead: 0,
        redoable: report.redoable.filter(
          run => run.model === model && run.scenario === scenario.name,
        ).length,
        tokens: 0,
        promptTokens: 0,
        completionTokens: 0,
        cacheCreationTokens: 0,
        cacheReadTokens: 0,
        ranAt: report.finishedAt,
      });
    }
  }

  return {
    version: LEDGER_VERSION,
    updatedAt: new Date().toISOString(),
    // Retirement is derived, never stored by the caller: stamp it here so a freshly written ledger
    // already carries the history flag the results page keys on.
    entries: [...byKey.values()].sort(
      (a, b) => a.scenario.localeCompare(b.scenario) || a.model.localeCompare(b.model),
    ),
  };
}

/** One live cell: the newest measured row for (route, model, scenario), and how many measured rows it supersedes. */
export type LiveCell = { entry: LedgerEntry; olderRows: number };

/**
 * The live picture: per (route, model, scenario), the newest *measured* row (n>0).
 *
 * - A row with no comparable run is skipped, so a placeholder cannot shadow a measurement.
 * - A legacy row (`unknown` route) is skipped: it has no route to aggregate under. `legacyRows` reports it.
 * - Older prompt versions and older skill revisions of the same cell are not shown as current, but they are
 *   counted, so the page can say they exist.
 */
export function liveCells(entries: LedgerEntry[]): LiveCell[] {
  const groups = new Map<string, LedgerEntry[]>();
  for (const entry of entries) {
    if (entry.samples === 0 || !entry.provider || entry.provider === UNKNOWN_ROUTE) continue;
    const key = routeCellKey(entry);
    groups.set(key, [...(groups.get(key) ?? []), entry]);
  }
  return [...groups.values()].map(rows => {
    const newest = [...rows].sort((a, b) => (b.ranAt ?? '').localeCompare(a.ranAt ?? ''))[0];
    return { entry: newest, olderRows: rows.length - 1 };
  });
}

/** Measured rows with no recorded route. They are real measurements, reported apart from every aggregate. */
export function legacyRows(entries: LedgerEntry[]): LedgerEntry[] {
  return entries.filter(entry => entry.samples > 0 && entry.provider === UNKNOWN_ROUTE);
}

/**
 * The total cost of a set of cells. A cell with no cost (not priced: a subscription route, a model with
 * no published rate, or a row from before the token split) is counted as unpriced, and is never added as
 * zero. `usd` is undefined when no cell in the set is priced, so "nothing priced" cannot read as "$0".
 */
export function costTotal(cells: LedgerEntry[]): {
  usd: number | undefined;
  priced: number;
  unpriced: number;
} {
  const priced = cells.filter(cell => typeof cell.cost === 'number');
  return {
    usd: priced.length === 0 ? undefined : priced.reduce((sum, cell) => sum + (cell.cost ?? 0), 0),
    priced: priced.length,
    unpriced: cells.length - priced.length,
  };
}
