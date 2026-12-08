/**
 * The ledger's honesty rules, which have now been got wrong twice and both times silently.
 *
 * A run that never modified the deliverable is *not attempted*: it says nothing about the skill, so it
 * must not enter the score stats, and a scenario where no run attempted anything must not publish a
 * score at all (the page prints n/a). The mirror image - a no-op collecting partial credit - was the
 * earlier bug; this is the same rule from the other side.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { updateLedger, ledgerKey, scenarioHash, upgradeEntry } from '../src/report/ledger.ts';
import { renderQualityPage } from '../src/report/docsPage.ts';
import type { Ledger } from '../src/report/ledger.ts';
import type { SkillTesterReport } from '../src/skillTester.ts';
import type { TestScenario } from '../src/scenarios/types.ts';

type FakeRun = {
  model: string;
  scenario: string;
  score: { score: number };
  agentRun: {
    attempted: boolean;
    totalTokens: number;
    promptTokens: number;
    completionTokens: number;
  };
  behaviour?: { passed: boolean };
};

function reportWith(runs: FakeRun[]): SkillTesterReport {
  return {
    runs,
    redoable: [],
    finishedAt: '2026-01-01T00:00:00.000Z',
    // Every real report says which route produced it; the fixture is a model-route run.
    provider: 'openai-compatible',
    perModelScenario: runs.map(run => ({ model: run.model, scenario: run.scenario })),
  } as unknown as SkillTesterReport;
}

const scenario = { name: 'component/demo', kind: 'component' } as TestScenario;
const emptyLedger: Ledger = { version: 3, updatedAt: '', entries: [] };

function run(attempted: boolean, score: number): FakeRun {
  return {
    model: 'test-model',
    scenario: 'component/demo',
    score: { score },
    agentRun: { attempted, totalTokens: 100, promptTokens: 90, completionTokens: 10 },
    behaviour: { passed: attempted },
  };
}

test('a no-op is excluded from the ledger score, not counted as zero', () => {
  // Measured case: component/menu, three runs, none of which wrote the file.
  const allNoOp = updateLedger(
    emptyLedger,
    reportWith([run(false, 0), run(false, 0), run(false, 0)]),
    [scenario],
    'rev1',
  );
  const entry = allNoOp.entries[0];
  assert.equal(entry.samples, 3, 'the real run count is kept, so the page can show 0/3');
  assert.equal(entry.attempts, 0, 'no run modified the deliverable');
  assert.equal(entry.behaviourTotal, 0, 'a run that wrote nothing is not a behaviour failure');
});

test('a mixed cell is scored over the runs that actually attempted', () => {
  // Measured case: 2 of 3 no-ops, which used to publish 28.6% instead of the comparable mean.
  const mixed = updateLedger(
    emptyLedger,
    reportWith([run(false, 0), run(false, 0), run(true, 0.857)]),
    [scenario],
    'rev1',
  );
  const entry = mixed.entries[0];
  assert.equal(entry.samples, 3);
  assert.equal(entry.attempts, 1);
  assert.equal(entry.mean, 0.857, 'the mean covers the attempted run only');
});

test('a fully attempted cell is unchanged', () => {
  const clean = updateLedger(
    emptyLedger,
    reportWith([run(true, 1), run(true, 1)]),
    [scenario],
    'rev1',
  );
  const entry = clean.entries[0];
  assert.equal(entry.samples, 2);
  assert.equal(entry.attempts, 2);
  assert.equal(entry.mean, 1);
});

test('a scenario with no comparable run is recorded as an absence, not omitted', () => {
  const other = { name: 'component/other', kind: 'component' } as TestScenario;
  // Two runs for component/demo, none of which wrote the file: component/other was never run at all.
  const ledger = updateLedger(
    emptyLedger,
    reportWith([run(false, 0), run(false, 0)]),
    [scenario, other],
    'rev1',
  );
  const demo = ledger.entries.find(entry => entry.scenario === 'component/demo');
  const otherEntry = ledger.entries.find(entry => entry.scenario === 'component/other');
  assert.equal(demo?.samples, 2, 'the attempted count is kept for the run scenario');
  assert.ok(otherEntry, 'an unrun scenario is not silently dropped from the page');
  assert.equal(otherEntry?.samples, 0, 'so the page can print n/a for it');
});

test('the ledger key is revision-scoped, so a re-run replaces a row and a new skill adds one', () => {
  const first = updateLedger(emptyLedger, reportWith([run(true, 0.5)]), [scenario], 'rev1');
  const sameRevision = updateLedger(first, reportWith([run(true, 0.9)]), [scenario], 'rev1');
  assert.equal(sameRevision.entries.length, 1, 'same revision: replaced, not appended');
  assert.equal(sameRevision.entries[0].mean, 0.9);
  const newRevision = updateLedger(first, reportWith([run(true, 0.9)]), [scenario], 'rev2');
  assert.equal(
    newRevision.entries.length,
    2,
    'new revision: a row per revision, so before/after stays visible',
  );
  // Rows sort by scenario then model, so the two revisions of the same cell stay in insertion order:
  // find the entry by revision instead of trusting a position.
  const rev2Entry = newRevision.entries.find(entry => entry.skillRevision === 'rev2');
  assert.ok(rev2Entry, 'the new revision has an entry of its own');
  assert.equal(
    ledgerKey(rev2Entry),
    `rev2|test-model|component/demo|openai-compatible|model|${scenarioHash(scenario)}`,
  );
  // The provider is part of the identity: the same model run through an agent runtime is a different cell,
  // so it can neither overwrite the API row nor be averaged with it. Rows from before the field existed
  // default to `openai`, which is what they were.
  assert.equal(
    ledgerKey({ ...rev2Entry, provider: 'claude-code', subject: 'agent' }),
    `rev2|test-model|component/demo|claude-code|agent|${scenarioHash(scenario)}`,
  );
  assert.notEqual(ledgerKey({ ...rev2Entry, provider: 'claude-code' }), ledgerKey(rev2Entry));
});

// ---- The real report shape: `perModelScenario` holds attempted runs only (buildPerModelScenario). ----
// The fixtures above list every run in it, which is how an all-no-op cell went missing from the ledger unnoticed.

function realShapedReport(runs: FakeRun[]): SkillTesterReport {
  const attempted = runs.filter(one => one.agentRun.attempted);
  return {
    ...reportWith(runs),
    perModelScenario: attempted.map(one => ({ model: one.model, scenario: one.scenario })),
  } as unknown as SkillTesterReport;
}

test('a cell whose every run was a no-op is recorded, even though perModelScenario leaves it out', () => {
  // Measured: use-case/input-file--features, 3 of 3 samples unattempted, recorded nowhere.
  const ledger = updateLedger(
    emptyLedger,
    realShapedReport([run(false, 0), run(false, 0), run(false, 0)]),
    [scenario],
    'rev1',
  );
  const entry = ledger.entries.find(one => one.scenario === 'component/demo');
  assert.ok(entry, 'the cell has a row');
  assert.equal(entry.samples, 3, 'the three runs are counted');
  assert.equal(entry.attempts, 0, 'none of them attempted');
  assert.equal(entry.mean, null, 'and there is no score: not 0');
  assert.equal(entry.min, null);
  assert.equal(entry.max, null);
  assert.equal(entry.stdDev, null);
});

test('the all-no-op row replaces an earlier placeholder for the same cell instead of being dropped', () => {
  const placeholder = updateLedger(emptyLedger, realShapedReport([]), [scenario], 'rev1');
  // No runs at all: the placeholder writer needs a model to write for, so seed it through a redo.
  const seeded = updateLedger(
    emptyLedger,
    { ...realShapedReport([]), redoable: [{ model: 'test-model', scenario: 'component/demo', sample: 1 }] } as never,
    [scenario],
    'rev1',
  );
  assert.equal(placeholder.entries.length, 0);
  assert.equal(seeded.entries[0].samples, 0, 'the placeholder');
  const after = updateLedger(
    seeded,
    realShapedReport([run(false, 0), run(false, 0), run(false, 0)]),
    [scenario],
    'rev1',
  );
  assert.equal(after.entries.length, 1, 'one row for the cell');
  assert.equal(after.entries[0].samples, 3, 'the measured no-op replaced the placeholder');
  assert.equal(after.entries[0].attempts, 0);
});

test('a placeholder stores no score, and a row read from disk with attempts 0 and mean 0 is upgraded to no score', () => {
  const other = { name: 'component/other', kind: 'component' } as TestScenario;
  const ledger = updateLedger(emptyLedger, realShapedReport([run(true, 1)]), [scenario, other], 'rev1');
  const placeholder = ledger.entries.find(one => one.scenario === 'component/other');
  assert.equal(placeholder?.samples, 0);
  assert.equal(placeholder?.mean, null, 'a placeholder is n/a, never 0');

  const legacy = upgradeEntry({ ...ledger.entries[0], attempts: 0, mean: 0, min: 0, max: 0, stdDev: 0 });
  assert.equal(legacy.mean, null);
  const measured = upgradeEntry({ ...ledger.entries[0], attempts: 3, mean: 0 });
  assert.equal(measured.mean, 0, 'a real 0 over attempted runs stays a 0');
});

test('the results page prints n/a for an unattempted cell and counts it apart from the cells below 100%', () => {
  const ledger = updateLedger(
    emptyLedger,
    realShapedReport([run(false, 0), run(false, 0), run(false, 0)]),
    [scenario],
    'rev1',
  );
  const page = renderQualityPage(ledger);
  assert.match(page, /1 live cell\(s\) — \*\*0 at 100%\*\*, 0 below 100%, 1 not attempted \(n\/a, no score\)\./);
  const row = page.split('\n').find(line => line.startsWith('| `test-model`'));
  assert.ok(row, 'the cell has a table row');
  assert.doesNotMatch(row, /0\.0%/, 'no 0% anywhere in the row');
  assert.match(row, /\| n\/a \| n\/a \| n\/a \| n\/a \| 3 \|/, 'mean, min, max and sd are n/a; n is 3');
  assert.match(row, /\| 0\/3 \|/, 'attempts read 0 of 3');
});
