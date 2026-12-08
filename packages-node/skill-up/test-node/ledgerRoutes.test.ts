/**
 * Rows from different client routes are never averaged together.
 *
 * The ledger holds rows from three routes: the raw model call (`openai-compatible`, subject `model`), the
 * agent runtimes (`copilot`, `claude-code`, subject `agent`), and legacy rows written before the route was
 * recorded (`unknown`). An aggregate taken across them would blend two routes into one number. These tests
 * pin that no aggregate can, that a legacy row is never assigned a route, and that a subscription run's
 * notional cost is never summed as if it were zero.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  costTotal,
  ledgerKey,
  legacyRows,
  liveCells,
  loadLedger,
  updateLedger,
} from '../src/report/ledger.ts';
import type { Ledger, LedgerEntry } from '../src/report/ledger.ts';
import { renderQualityPage } from '../src/report/docsPage.ts';
import { RATES } from '../src/pricing/models.ts';
import type { SkillTesterReport } from '../src/skillTester.ts';
import type { TestScenario } from '../src/scenarios/types.ts';

const MODEL = 'deepseek-v4-1-flash';
const scenario = { name: 'component/demo', kind: 'component' } as TestScenario;
const emptyLedger: Ledger = { version: 3, updatedAt: '', entries: [] };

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

function run(score: number, model = MODEL, scenarioName = 'component/demo'): FakeRun {
  return {
    model,
    scenario: scenarioName,
    score: { score },
    agentRun: {
      attempted: true,
      totalTokens: 2_000,
      promptTokens: 1_000_000,
      completionTokens: 1_000,
    },
    behaviour: { passed: true },
  };
}

function reportFor(
  provider: SkillTesterReport['provider'],
  runs: FakeRun[],
  finishedAt = '2026-01-01T00:00:00.000Z',
): SkillTesterReport {
  return {
    runs,
    redoable: [],
    finishedAt,
    provider,
    perModelScenario: runs.map(item => ({ model: item.model, scenario: item.scenario })),
  } as unknown as SkillTesterReport;
}

/** A row as the writer produces it, with only the fields the aggregates read varied. */
function row(overrides: Partial<LedgerEntry>): LedgerEntry {
  return {
    skillRevision: 'rev1',
    model: MODEL,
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
    provider: 'openai-compatible',
    subject: 'model',
    ranAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

test('the metered route is priced and the subscription route is not', () => {
  assert.ok(
    RATES[MODEL],
    'the model under test has a published rate, so the metered route can be priced',
  );

  const metered = updateLedger(
    emptyLedger,
    reportFor('openai-compatible', [run(1)]),
    [scenario],
    'rev1',
  );
  assert.equal(typeof metered.entries[0].cost, 'number', 'metered: the cost is stated');

  // The same model, same tokens, through the Claude Code CLI: its CLI cost is notional, so no number is stored.
  const subscription = updateLedger(
    emptyLedger,
    reportFor('claude-code', [run(1)]),
    [scenario],
    'rev1',
  );
  assert.equal(
    subscription.entries[0].cost,
    undefined,
    'subscription: no cost is stored, not even as 0',
  );
  assert.equal(
    'cost' in subscription.entries[0],
    false,
    'and the key is absent, not undefined-valued',
  );
});

test('an aggregate is taken per route: two routes for one cell are two live cells, never one blended mean', () => {
  const ledger: Ledger = {
    version: 3,
    updatedAt: '',
    entries: [
      row({ provider: 'openai-compatible', subject: 'model', mean: 1 }),
      row({
        provider: 'claude-code',
        subject: 'agent',
        mean: 0.5,
        ranAt: '2026-01-02T00:00:00.000Z',
      }),
      // Two agent runtimes share the subject `agent`, so the subject alone would not keep them apart.
      row({
        provider: 'copilot',
        subject: 'agent',
        mean: 0.25,
        ranAt: '2026-01-03T00:00:00.000Z',
      }),
    ],
  };
  const live = liveCells(ledger.entries);
  assert.equal(live.length, 3, 'one live cell per route');
  const byRoute = new Map(live.map(cell => [cell.entry.provider, cell.entry.mean]));
  assert.equal(byRoute.get('openai-compatible'), 1, 'the API cell keeps its own mean');
  assert.equal(byRoute.get('claude-code'), 0.5, 'the Claude Code cell keeps its own mean');
  assert.equal(byRoute.get('copilot'), 0.25, 'the Copilot cell keeps its own mean');
  assert.ok(!live.some(cell => cell.entry.mean === 0.75), 'no blended 75% exists anywhere');
  assert.ok(!live.some(cell => cell.entry.mean === 0.375), 'no blended agent mean exists either');

  const page = renderQualityPage(ledger);
  assert.match(
    page,
    /- \*\*openai-compatible · model\*\*: 1 live cell\(s\) — \*\*1 at 100%\*\*, 0 below 100%\./,
  );
  assert.match(
    page,
    /- \*\*claude-code · agent\*\*: 1 live cell\(s\) — \*\*0 at 100%\*\*, 1 below 100%\./,
  );
  assert.ok(!/75\.0%/.test(page), 'the page never shows the blended figure');
});

test('the aggregation key includes the route and the subject', () => {
  const api = row({});
  const agent = row({ provider: 'claude-code', subject: 'agent' });
  const legacy = row({ provider: 'unknown', subject: 'unknown' });
  const keys = new Set([ledgerKey(api), ledgerKey(agent), ledgerKey(legacy)]);
  assert.equal(keys.size, 3, 'three routes, three cells');
  assert.equal(ledgerKey(api), `rev1|${MODEL}|component/demo|openai-compatible|model|hash1`);
});

test('a legacy row with no recorded route is kept, marked unknown, and never assigned a route', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-up-routes-legacy-'));
  const file = path.join(dir, 'ledger.json');
  // A version 2 row: it has a prompt version but no route, which is the state of the committed ledger.
  const withoutRoute: Partial<LedgerEntry> = row({});
  delete withoutRoute.provider;
  delete withoutRoute.subject;
  fs.writeFileSync(file, JSON.stringify({ version: 2, updatedAt: '', entries: [withoutRoute] }));

  const loaded = loadLedger(file);
  assert.equal(loaded.entries.length, 1, 'kept, not dropped');
  assert.equal(loaded.entries[0].provider, 'unknown', 'marked explicitly');
  assert.equal(loaded.entries[0].subject, 'unknown', 'marked explicitly');
  assert.notEqual(loaded.entries[0].provider, 'openai-compatible', 'not invented as the API route');

  assert.equal(liveCells(loaded.entries).length, 0, 'excluded from every live aggregate');
  assert.equal(legacyRows(loaded.entries).length, 1, 'reported separately');
  const page = renderQualityPage(loaded);
  assert.match(page, /\*\*`unknown`\s\(legacy\)\*\*: 1 measured row\(s\) across 1 cell\(s\)/);
  assert.match(page, /legacy · not aggregated/);
  assert.ok(
    !/openai-compatible · model\*\*: 1 live cell/.test(page),
    'the legacy row is not a live API cell',
  );
});

test('a null or notional cost is never summed as zero', () => {
  // Mixed: the priced cell counts, the unpriced ones are counted as unpriced, and the total is not diluted to 0.
  const mixed = costTotal([
    row({ cost: 0.25 }),
    row({ cost: undefined }),
    row({ cost: null as unknown as number }),
  ]);
  assert.equal(mixed.usd, 0.25);
  assert.equal(mixed.priced, 1);
  assert.equal(mixed.unpriced, 2);

  // Nothing priced: there is no total at all, which is different from a total of zero.
  const none = costTotal([row({ cost: undefined }), row({ cost: null as unknown as number })]);
  assert.equal(none.usd, undefined, 'no priced cell means no total, not $0');
  assert.equal(none.priced, 0);
  assert.equal(none.unpriced, 2);

  // A subscription route's page line states that it is not priced, and shows no dollar figure for it.
  const page = renderQualityPage({
    version: 3,
    updatedAt: '',
    entries: [row({ provider: 'claude-code', subject: 'agent', mean: 0.8, samples: 3 })],
  });
  assert.match(page, /Subscription route, not priced/);
  assert.match(page, /subscription — not priced/);
  assert.ok(!page.includes('$0.00'), 'a notional or missing cost never prints as $0.00');
});

test('every row a report writes carries its route, placeholders included', () => {
  // Two scenarios, one run: the second scenario is a placeholder. It must carry the route too, or it would
  // read back as a legacy row and the route would be lost.
  const other = { name: 'component/other', kind: 'component' } as TestScenario;
  const ledger = updateLedger(
    emptyLedger,
    reportFor('claude-code', [run(1)]),
    [scenario, other],
    'rev1',
  );
  assert.equal(ledger.entries.length, 2);
  for (const entry of ledger.entries) {
    assert.equal(entry.provider, 'claude-code', `${entry.scenario} carries the route`);
    assert.equal(entry.subject, 'agent');
  }
  assert.equal(
    ledger.entries.find(entry => entry.scenario === 'component/other')?.samples,
    0,
    'and the unrun scenario is a placeholder, not a measurement',
  );
});

test('a route never overwrites another route: each is its own row for the same model, scenario and prompt', () => {
  const api = updateLedger(
    emptyLedger,
    reportFor('openai-compatible', [run(1)]),
    [scenario],
    'rev1',
  );
  const agent = updateLedger(api, reportFor('claude-code', [run(0.2)]), [scenario], 'rev1');
  assert.equal(agent.entries.length, 2, 'two routes, two rows');
  const apiRow = agent.entries.find(entry => entry.provider === 'openai-compatible');
  assert.equal(apiRow?.mean, 1, 'the API row is untouched by the agent run');
});

test('the committed ledger has an explicit route on every row', () => {
  const file = path.join(import.meta.dirname, '..', 'results', 'ledger.json');
  const committed = JSON.parse(fs.readFileSync(file, 'utf-8')) as Ledger;
  const allowed = new Set([
    'openai-compatible',
    'anthropic-compatible',
    'copilot',
    'claude-code',
    'unknown',
  ]);
  for (const entry of committed.entries) {
    assert.ok(
      allowed.has(entry.provider),
      `row for ${entry.model} / ${entry.scenario} has a route`,
    );
  }
  // Written so a reader of the file can see the state of the history, not just a count.
  assert.ok(committed.entries.length > 0);
});
