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
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { SkillTesterReport } from '../skillTester.ts';
import type { TestScenario } from '../scenarios/types.ts';
import { costOf, isRetiredModel } from '../pricing/models.ts';

/**
 * Version 2 adds the prompt version (`scenarioHash`) to the cell. Version 1 files are upgraded on read:
 * their rows are kept, and marked `unversioned` because their prompt was never recorded.
 */
export const LEDGER_VERSION = 2;

/**
 * The prompt version of a row written before prompt versions were recorded. Its prompt is unknown, so
 * it is never matched to a current prompt. It stays in the ledger as history.
 */
export const UNVERSIONED = 'unversioned';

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
  mean: number;
  min: number;
  max: number;
  stdDev: number;
  behaviourPassed: number;
  behaviourTotal: number;
  attempts: number;
  redoable: number;
  tokens: number;
  /** The input/output split, kept because a cost needs both rates. */
  promptTokens: number;
  completionTokens: number;
  /** Reads of dependencies (node_modules) in this cell - a failure signal, not neutral. */
  dependencyFilesRead?: number;
  dependencyBytesRead?: number;
  /** USD for the whole cell, or undefined when the model has no published rate. */
  cost?: number;
  /**
   * Which route produced the cell: an OpenAI-compatible endpoint, the Copilot SDK, or the Claude Code CLI.
   * Part of the cell identity, so an agent run can never silently overwrite a model run that happens to use
   * the same model name.
   */
  provider?: 'openai-compatible' | 'copilot' | 'claude-code';
  /**
   * Derived from the provider: `model` for the raw API route, `agent` for a runtime that brings its own
   * system prompt and plan. The reporting rule is that the two are never averaged together.
   */
  subject?: 'model' | 'agent';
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

/** `version` is a number, not the literal: a version 1 file is read and upgraded, so the type must admit it. */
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

/**
 * The cell identity. Every part that changes what a number means is in it: the revision (the skill),
 * the provider (the route), and the prompt version (the task). Only the newest row of a cell is shown
 * as current; older rows of the same cell stay in the ledger.
 */
export function ledgerKey(
  entry: Pick<LedgerEntry, 'skillRevision' | 'model' | 'scenario' | 'provider' | 'scenarioHash'>,
): string {
  return [
    entry.skillRevision,
    entry.model,
    entry.scenario,
    entry.provider ?? 'openai-compatible',
    entry.scenarioHash,
  ].join('|');
}

/**
 * Bring a row read from disk up to the current shape. Nothing is guessed: a field the row never had is
 * stamped with the value that describes it honestly (`unversioned`), and the retirement flag is derived
 * from the model's status, not from the row.
 */
export function upgradeEntry(entry: LedgerEntry): LedgerEntry {
  return withRetirement({ ...entry, scenarioHash: entry.scenarioHash ?? UNVERSIONED });
}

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
  if (scores.length === 0) return { mean: 0, min: 0, max: 0, stdDev: 0 };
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
  const byKey = new Map(ledger.entries.map(entry => [ledgerKey(entry), upgradeEntry(entry)]));

  for (const summary of report.perModelScenario) {
    const runs = report.runs.filter(
      run => run.model === summary.model && run.scenario === summary.scenario,
    );
    if (runs.length === 0) continue;

    // A run that never modified the deliverable says nothing about the skill, so it is excluded from
    // the score stats: counting it as a zero is the mirror image of the false floor a no-op used to
    // collect. `samples` stays the number of runs, so the page can show "0/3 attempted" instead of
    // silently dropping the scenario.
    const attempted = runs.filter(run => run.agentRun.attempted);
    const withBehaviour = attempted.filter(run => run.behaviour);
    const entry: LedgerEntry = {
      skillRevision,
      model: summary.model,
      scenario: summary.scenario,
      kind: kinds.get(summary.scenario) ?? 'unknown',
      scenarioHash: hashOf(summary.scenario),
      // Recorded per cell so an agent run can never be read as a model run, nor averaged with one.
      provider: report.provider,
      subject: report.provider === 'openai-compatible' ? 'model' : 'agent',
      samples: runs.length,
      ...statsOf(attempted.map(run => run.score.score)),
      behaviourPassed: withBehaviour.filter(run => run.behaviour?.passed).length,
      behaviourTotal: withBehaviour.length,
      attempts: attempted.length,
      redoable: report.redoable.filter(
        run => run.model === summary.model && run.scenario === summary.scenario,
      ).length,
      tokens: runs.reduce((sum, run) => sum + run.agentRun.totalTokens, 0),
      promptTokens: runs.reduce((sum, run) => sum + (run.agentRun.promptTokens ?? 0), 0),
      completionTokens: runs.reduce((sum, run) => sum + (run.agentRun.completionTokens ?? 0), 0),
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
      ...(() => {
        const cost = costOf(
          summary.model,
          runs.reduce((sum, run) => sum + (run.agentRun.promptTokens ?? 0), 0),
          runs.reduce((sum, run) => sum + (run.agentRun.completionTokens ?? 0), 0),
        );
        return cost === undefined ? {} : { cost };
      })(),
      ranAt: report.finishedAt,
    };
    byKey.set(ledgerKey(entry), upgradeEntry(entry));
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
        scenarioHash: hashOf(scenario.name),
      });
      if (byKey.has(key)) continue;
      byKey.set(
        key,
        upgradeEntry({
          skillRevision,
          model,
          scenario: scenario.name,
          kind: kinds.get(scenario.name) ?? 'unknown',
          scenarioHash: hashOf(scenario.name),
          samples: 0,
          mean: 0,
          min: 0,
          max: 0,
          stdDev: 0,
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
          ranAt: report.finishedAt,
        }),
      );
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
 * The live picture: per (route, model, scenario), the newest *measured* row (n>0). A row with no
 * comparable run is skipped, so a placeholder cannot shadow a measurement. Older prompt versions and
 * older skill revisions of the same cell are not shown as current, but they are counted, so the page can
 * say they exist.
 */
export function liveCells(entries: LedgerEntry[]): LiveCell[] {
  const groups = new Map<string, LedgerEntry[]>();
  for (const entry of entries) {
    if (entry.samples === 0) continue;
    const key = `${entry.provider ?? 'openai-compatible'}|${entry.model}|${entry.scenario}`;
    groups.set(key, [...(groups.get(key) ?? []), entry]);
  }
  return [...groups.values()].map(rows => {
    const newest = [...rows].sort((a, b) => (b.ranAt ?? '').localeCompare(a.ranAt ?? ''))[0];
    return { entry: newest, olderRows: rows.length - 1 };
  });
}
