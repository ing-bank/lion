/**
 * The cost model prices each token class at its own rate. A cache read is cheap because it is read at the
 * cached rate; if it were priced as fresh input the caching would save nothing on the page, so the tests
 * below pin the difference between the two.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { RATES, costOf, costOfUsage } from '../src/pricing/models.ts';
import {
  LEDGER_VERSION,
  isMetered,
  loadLedger,
  subjectOf,
  updateLedger,
  writeLedger,
  type Ledger,
} from '../src/report/ledger.ts';
import type { SkillTesterReport } from '../src/skillTester.ts';
import type { TestScenario } from '../src/scenarios/types.ts';

const HAIKU = 'anthropic-claude-haiku-5-5';
const PER_MILLION = 1_000_000;

test('each token class is priced at its own rate (Haiku 5.5 rate sheet)', () => {
  assert.equal(
    costOfUsage(HAIKU, { input: PER_MILLION, cacheCreation: 0, cacheRead: 0, output: 0 }),
    0.1,
  );
  assert.equal(
    costOfUsage(HAIKU, { input: 0, cacheCreation: PER_MILLION, cacheRead: 0, output: 0 }),
    0.125,
  );
  assert.equal(
    costOfUsage(HAIKU, { input: 0, cacheCreation: 0, cacheRead: PER_MILLION, output: 0 }),
    0.01,
  );
  assert.equal(
    costOfUsage(HAIKU, { input: 0, cacheCreation: 0, cacheRead: 0, output: PER_MILLION }),
    0.5,
  );
});

test('a cache read is priced at the cached rate, not at the input rate', () => {
  // The proof that caching is priced: the same million tokens cost 10x less read than sent fresh.
  const read = costOfUsage(HAIKU, {
    input: 0,
    cacheCreation: 0,
    cacheRead: PER_MILLION,
    output: 0,
  });
  const fresh = costOfUsage(HAIKU, {
    input: PER_MILLION,
    cacheCreation: 0,
    cacheRead: 0,
    output: 0,
  });
  assert.equal(read, RATES[HAIKU].cached);
  assert.notEqual(read, RATES[HAIKU].input, 'a cache read must not be billed as fresh input');
  assert.ok(read !== undefined && fresh !== undefined && fresh / read === 10);
});

test('a cached cell costs less than the same tokens sent uncached', () => {
  // One cell: the 6,200-token skill prefix written once, then read; plus the small new input and the output.
  const cached = costOfUsage(HAIKU, {
    input: 20,
    cacheCreation: 6200,
    cacheRead: 6200,
    output: 10,
  });
  const uncached = costOfUsage(HAIKU, {
    input: 20 + 6200 + 6200,
    cacheCreation: 0,
    cacheRead: 0,
    output: 10,
  });
  assert.ok(cached !== undefined && uncached !== undefined);
  assert.ok(cached < uncached, `cached ${cached} must be below uncached ${uncached}`);
});

test('a class with tokens and no published rate makes the cost undefined, never a guess', () => {
  // Gemini publishes no cache rate in RATES; xAI publishes a cache read but no cache write.
  assert.equal(
    costOfUsage('google-gemini-3-flash', { input: 1, cacheCreation: 0, cacheRead: 1, output: 0 }),
    undefined,
  );
  assert.equal(
    costOfUsage('xai-grok-4-3', { input: 1, cacheCreation: 1, cacheRead: 0, output: 0 }),
    undefined,
  );
  assert.equal(
    costOfUsage('no-such-model', { input: 1, cacheCreation: 0, cacheRead: 0, output: 0 }),
    undefined,
  );
  // Zero tokens in a class need no rate, so the same model is still priced when it did not use the cache.
  assert.equal(
    costOfUsage('google-gemini-3-flash', {
      input: PER_MILLION,
      cacheCreation: 0,
      cacheRead: 0,
      output: 0,
    }),
    0.5,
  );
});

test('the route without a cache split is priced exactly as before', () => {
  // xai-grok-4-3: $1.25 in, $2.50 out. costOf is the route without a cache and must not change.
  assert.equal(costOf('xai-grok-4-3', PER_MILLION, PER_MILLION), 3.75);
  assert.equal(
    costOf('xai-grok-4-3', 1234, 567),
    costOfUsage('xai-grok-4-3', { input: 1234, cacheCreation: 0, cacheRead: 0, output: 567 }),
  );
});

// --- the ledger -----------------------------------------------------------------------------------------

type FakeRun = {
  model: string;
  scenario: string;
  score: { score: number };
  agentRun: {
    attempted: boolean;
    totalTokens: number;
    promptTokens: number;
    completionTokens: number;
    cacheCreationTokens?: number;
    cacheReadTokens?: number;
  };
  behaviour?: { passed: boolean };
};

function reportWith(provider: SkillTesterReport['provider'], runs: FakeRun[]): SkillTesterReport {
  return {
    runs,
    redoable: [],
    finishedAt: '2026-12-03T00:00:00.000Z',
    provider,
    perModelScenario: [...new Set(runs.map(run => `${run.model}\u0000${run.scenario}`))].map(
      key => {
        const [model, scenario] = key.split('\u0000');
        return { model, scenario };
      },
    ),
  } as unknown as SkillTesterReport;
}

const scenario = {
  name: 'component/demo',
  kind: 'component',
  prompt: 'p',
} as unknown as TestScenario;

test('the Anthropic route is metered, and its agent subject is model', () => {
  assert.equal(isMetered('anthropic-compatible'), true);
  assert.equal(subjectOf('anthropic-compatible'), 'model');
  assert.equal(isMetered('copilot'), false);
});

test('a cached cell records each cache class and is priced per class', () => {
  const run = (cacheCreationTokens: number, cacheReadTokens: number): FakeRun => ({
    model: HAIKU,
    scenario: 'component/demo',
    score: { score: 1 },
    agentRun: {
      attempted: true,
      totalTokens: 10 + cacheCreationTokens + cacheReadTokens + 5,
      promptTokens: 10,
      completionTokens: 5,
      cacheCreationTokens,
      cacheReadTokens,
    },
    behaviour: { passed: true },
  });
  // Run 1 writes the 6,200-token prefix; run 2 reads it.
  const ledger = updateLedger(
    { version: 3, updatedAt: '', entries: [] },
    reportWith('anthropic-compatible', [run(6200, 0), run(0, 6200)]),
    [scenario],
    'rev1',
  );
  assert.equal(ledger.version, LEDGER_VERSION);
  assert.equal(LEDGER_VERSION, 4);
  const [entry] = ledger.entries;
  assert.equal(entry.provider, 'anthropic-compatible');
  assert.equal(entry.subject, 'model');
  assert.equal(entry.promptTokens, 20, 'promptTokens is the uncached input only');
  assert.equal(entry.cacheCreationTokens, 6200);
  assert.equal(entry.cacheReadTokens, 6200);
  assert.equal(entry.completionTokens, 10);
  const expected =
    (20 / PER_MILLION) * 0.1 +
    (6200 / PER_MILLION) * 0.125 +
    (6200 / PER_MILLION) * 0.01 +
    (10 / PER_MILLION) * 0.5;
  assert.ok(
    entry.cost !== undefined && Math.abs(entry.cost - expected) < 1e-12,
    `cost ${entry.cost} vs ${expected}`,
  );
});

test('an OpenAI-compatible cell has zero cache tokens and the same cost as before', () => {
  const ledger = updateLedger(
    { version: 3, updatedAt: '', entries: [] },
    reportWith('openai-compatible', [
      {
        model: 'xai-grok-4-3',
        scenario: 'component/demo',
        score: { score: 1 },
        agentRun: {
          attempted: true,
          totalTokens: 2_000_000,
          promptTokens: PER_MILLION,
          completionTokens: PER_MILLION,
        },
        behaviour: { passed: true },
      },
    ]),
    [scenario],
    'rev1',
  );
  const [entry] = ledger.entries;
  assert.equal(entry.cacheCreationTokens, 0);
  assert.equal(entry.cacheReadTokens, 0);
  assert.equal(entry.cost, 3.75);
});

test('a version 3 row is kept as it was written: no cache fields are back-filled', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cost-model-ledger-'));
  const file = path.join(dir, 'ledger.json');
  try {
    const legacy = {
      version: 3,
      updatedAt: '2026-11-01T00:00:00.000Z',
      entries: [
        {
          skillRevision: 'rev0',
          model: 'xai-grok-4-3',
          scenario: 'component/old',
          kind: 'component',
          scenarioHash: 'abc123',
          samples: 1,
          mean: 1,
          min: 1,
          max: 1,
          stdDev: 0,
          behaviourPassed: 1,
          behaviourTotal: 1,
          attempts: 1,
          redoable: 0,
          tokens: 100,
          promptTokens: 90,
          completionTokens: 10,
          cost: 0.5,
          provider: 'openai-compatible',
          subject: 'model',
          ranAt: '2026-11-01T00:00:00.000Z',
        },
      ],
    };
    fs.writeFileSync(file, JSON.stringify(legacy));

    const loaded = loadLedger(file);
    const updated = updateLedger(
      loaded,
      reportWith('anthropic-compatible', [
        {
          model: HAIKU,
          scenario: 'component/demo',
          score: { score: 1 },
          agentRun: {
            attempted: true,
            totalTokens: 15,
            promptTokens: 10,
            completionTokens: 5,
            cacheCreationTokens: 0,
            cacheReadTokens: 0,
          },
          behaviour: { passed: true },
        },
      ]),
      [scenario],
      'rev1',
    );
    writeLedger(file, updated);

    const reread = JSON.parse(fs.readFileSync(file, 'utf-8')) as Ledger & { version: number };
    assert.equal(reread.version, 4, 'the file is written at the new schema version');
    const old = reread.entries.find(entry => entry.scenario === 'component/old');
    assert.ok(old);
    assert.equal(old.cost, 0.5, 'the stored cost of the old row is kept');
    assert.equal(old.tokens, 100, 'the old token columns are kept');
    assert.equal(
      'cacheReadTokens' in old,
      false,
      'no cache field is invented for a row that never had one',
    );
    assert.equal(reread.entries.length, 2);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
