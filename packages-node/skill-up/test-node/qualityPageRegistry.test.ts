/**
 * The results page counts a cell as live only when its scenario is still registered. A use case that was removed
 * or moved out of its docs page keeps its ledger rows as history; those rows must not be counted as current
 * measurements, or the published numbers would describe a scenario set that no longer exists.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { renderQualityPage } from '../src/report/docsPage.ts';
import type { Ledger, LedgerEntry } from '../src/report/ledger.ts';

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
    behaviourPassed: 3,
    behaviourTotal: 3,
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

const ledger: Ledger = {
  version: 4,
  updatedAt: '2026-01-01T00:00:00.000Z',
  entries: [
    ledgerRow({ scenario: 'component/demo' }),
    ledgerRow({ scenario: 'use-case/gone--removed', kind: 'system', behaviourPassed: 0 }),
  ],
};

test('without a registry every row counts as live, as before', () => {
  const page = renderQualityPage(ledger);
  assert.match(page, /\*\*anthropic-compatible · model\*\*: 2 live cell\(s\)/);
});

test('a removed scenario is history: not live, not counted, and labelled as removed', () => {
  const page = renderQualityPage(ledger, { registered: new Set(['component/demo']) });
  assert.match(page, /anthropic-compatible · model\*\*: 1 live cell\(s\)/);
  assert.match(page, /1 cell\(s\) belong to a scenario that is no longer registered/);
  const section = page.split('\n## ').find(part => part.startsWith('use-case/gone--removed ('));
  assert.ok(section, 'the removed scenario keeps its table as history');
  assert.match(section, /Not in the scenario registry any more/);
  assert.match(section, /\| removed from registry \|/);
  assert.doesNotMatch(section, /\*\*current\*\*/);
});

test('a registered scenario is unaffected by the registry option', () => {
  const page = renderQualityPage(ledger, { registered: new Set(['component/demo']) });
  const section = page.split('\n## ').find(part => part.startsWith('component/demo ('));
  assert.ok(section, 'the registered scenario has its table');
  assert.match(section, /\*\*current\*\*/);
  assert.doesNotMatch(section, /Not in the scenario registry/);
});
