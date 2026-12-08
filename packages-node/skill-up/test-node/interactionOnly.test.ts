/**
 * The interaction-only list (`INTERACTION_ONLY_USE_CASES`, src/scenarios/useCaseBehaviour.ts) is a decision, not
 * an accident. These tests keep it honest:
 *
 *   - an entry must name a scenario that exists (a removed or renamed use case makes the entry a lie);
 *   - the scenarios with NO behaviour spec must be exactly the listed names, so adding an interaction-only case
 *     is a deliberate edit to the list, and a scenario that loses its spec without being listed fails here;
 *   - an excluded scenario keeps its scenario and its convention checks: the exclusion removes the behaviour
 *     spec and nothing else;
 *   - the results page and the run record show that absence as `NOT_INITIAL_CONFIGURATION`, never as 0, a pass
 *     or a blank.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultRepoRoot } from '../src/behaviour/runner.ts';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';
import {
  INTERACTION_ONLY_USE_CASES,
  NOT_INITIAL_CONFIGURATION,
  interactionOnlyReason,
} from '../src/scenarios/useCaseBehaviour.ts';
import { renderQualityPage } from '../src/report/docsPage.ts';
import { renderRunRecord } from '../src/report/runRecord.ts';
import type { Ledger, LedgerEntry } from '../src/report/ledger.ts';
import type { SkillTesterReport } from '../src/skillTester.ts';
import type { TestScenario } from '../src/scenarios/types.ts';

const scenarios = loadLionUiScenarios({ repoRoot: defaultRepoRoot() });
const listed = Object.keys(INTERACTION_ONLY_USE_CASES).sort();

function scenarioNamed(name: string): TestScenario | undefined {
  return scenarios.find(scenario => scenario.name === name);
}

test('every interaction-only entry names a scenario that exists', () => {
  for (const name of listed) {
    assert.ok(
      scenarioNamed(name),
      `${name} is in INTERACTION_ONLY_USE_CASES but no such scenario exists: the use case was removed or renamed, so remove or rename its entry`,
    );
  }
});

test('the scenarios without a behaviour spec are exactly the interaction-only ones', () => {
  const withoutBehaviour = scenarios
    .filter(scenario => !scenario.behaviour)
    .map(scenario => scenario.name)
    .sort();
  assert.deepEqual(
    withoutBehaviour,
    listed,
    'a scenario lost its behaviour spec without being listed in INTERACTION_ONLY_USE_CASES (or a listed one got a spec back): ' +
      'an interaction-only case is a deliberate entry in that list, with its reason',
  );
});

test('every exclusion states its reason', () => {
  for (const name of listed) {
    const reason = INTERACTION_ONLY_USE_CASES[name];
    assert.ok(reason.length >= 20, `${name} has no real reason: "${reason}"`);
    assert.doesNotMatch(reason, /todo|tbd|fixme/i, `${name} has a placeholder reason`);
  }
});

test('an excluded scenario keeps its scenario, its convention checks and its behaviour entry', () => {
  for (const name of listed) {
    const scenario = scenarioNamed(name);
    assert.ok(scenario, `${name} is derived or registered`);
    assert.ok(scenario.checks && scenario.checks.length > 0, `${name} keeps its convention checks`);
    assert.ok(
      scenario.checks.some(check => check.type === 'exists' && check.file === scenario.targetFile),
      `${name} still checks that its deliverable exists`,
    );
    assert.equal(scenario.behaviour, undefined, `${name} carries no behaviour spec`);
  }
});

test('a behaviour-tested scenario is never reported as interaction-only', () => {
  const tested = scenarios.filter(scenario => scenario.behaviour && scenario.name.startsWith('use-case/'));
  assert.ok(tested.length > 0);
  for (const scenario of tested) {
    assert.equal(interactionOnlyReason(scenario.name), undefined, `${scenario.name} has a spec and is listed`);
  }
});

// ---- The absence is shown, never a number. ----

function ledgerRow(overrides: Partial<LedgerEntry>): LedgerEntry {
  return {
    skillRevision: 'rev1',
    model: 'test-model',
    scenario: 'component/demo',
    kind: 'component',
    scenarioHash: 'hash1',
    samples: 3,
    mean: 1,
    min: 1,
    max: 1,
    stdDev: 0,
    behaviourPassed: 0,
    behaviourTotal: 0,
    attempts: 3,
    redoable: 0,
    tokens: 0,
    promptTokens: 0,
    completionTokens: 0,
    provider: 'anthropic-compatible',
    subject: 'model',
    ranAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  } as LedgerEntry;
}

/** The results-page table row of one scenario's section, split into cells. */
function pageRowCells(page: string, scenario: string): string[] {
  const section = page.split('\n## ').find(part => part.startsWith(`${scenario} (`));
  assert.ok(section, `${scenario} has a results section`);
  const line = section.split('\n').find(text => text.startsWith('| `test-model`'));
  assert.ok(line, `${scenario} has a results row`);
  return line.split('|').map(cell => cell.trim());
}

test('the results page shows "n/a - interaction, not initial configuration" for an excluded cell, not 0, a pass or a blank', () => {
  const excluded = listed[0];
  const ledger: Ledger = {
    version: 4,
    updatedAt: '2026-01-01T00:00:00.000Z',
    entries: [
      ledgerRow({ scenario: excluded, kind: 'component' }),
      // A row for a behaviour-tested scenario with no behaviour run keeps the old dash: a different absence.
      ledgerRow({ scenario: 'component/demo', kind: 'component' }),
    ],
  };
  const page = renderQualityPage(ledger);
  const excludedRow = pageRowCells(page, excluded);
  assert.ok(excludedRow.includes(NOT_INITIAL_CONFIGURATION), `the excluded row shows the n/a label: ${excludedRow.join(' | ')}`);
  assert.equal(excludedRow.includes('0/0'), false, 'the excluded row is not rendered as 0/0');
  assert.equal(excludedRow.includes('—'), false, 'the excluded row is not a silent dash');
  assert.match(page, /n\/a - interaction, not initial configuration: the behaviour tier verifies/, 'the page explains the label');
  const demoRow = pageRowCells(page, 'component/demo');
  assert.equal(demoRow.includes(NOT_INITIAL_CONFIGURATION), false, 'a non-excluded scenario is not labelled as excluded');
});

test('the run record names the absence and its reason for an excluded run', () => {
  const excluded = listed[0];
  const run = {
    model: 'test-model',
    scenario: excluded,
    score: { percent: 1, score: 1, gates: [] },
    agentRun: { turns: 1, toolCalls: 0, toolErrors: 0, totalTokens: 0, stopReason: 'end', attempted: true },
  };
  const report = {
    runs: [run],
    scenarios: [],
    redoable: [],
    models: ['test-model'],
    sampleSize: 1,
    startedAt: '2026-01-01T00:00:00.000Z',
    finishedAt: '2026-01-01T00:00:00.000Z',
    durationMs: 1000,
    overall: { mean: 1, min: 1, max: 1, stdDev: 0, count: 1 },
    provider: 'anthropic-compatible',
    skillOrAgent: { name: 'lion-ui', type: 'skill' },
    perModel: [],
    perModelScenario: [],
  } as unknown as SkillTesterReport;
  const record = renderRunRecord({
    report,
    scenarios: scenarios.filter(scenario => scenario.name === excluded),
    passThreshold: 0.5,
  });
  const row = record.split('\n').find(line => line.startsWith(`| test-model | ${excluded} |`));
  assert.ok(row, 'the run record has a behaviour row for the excluded run');
  assert.ok(row.includes(NOT_INITIAL_CONFIGURATION), `the row names the absence: ${row}`);
  assert.ok(row.includes(INTERACTION_ONLY_USE_CASES[excluded]), 'the row gives the reason');
  assert.doesNotMatch(row, /\| (pass|FAIL) \|/, 'the row is not a pass or a failure');
});
