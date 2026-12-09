/**
 * The ledger key carries the prompt version.
 *
 * A prompt change does not change the skill, so the old key (skill revision, model, scenario, provider)
 * matched the new measurement and REPLACED its row. That destroyed the before-rows of the unit-in-goal fix.
 * These tests measure the same scenario twice with two prompts, through the real run path (a mock endpoint,
 * no network, no spend) and the real write path (`updateLedger` -> `writeLedger` -> `loadLedger`), and assert
 * that the ledger then holds two rows for the cell, that the old row is untouched, and that the page shows
 * the newest measurement as current.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runSkillTester } from '../src/skillTester.ts';
import {
  liveCells,
  loadLedger,
  scenarioHash,
  updateLedger,
  writeLedger,
  UNVERSIONED,
} from '../src/report/ledger.ts';
import { renderQualityPage } from '../src/report/docsPage.ts';
import type { TestScenario } from '../src/scenarios/types.ts';
import { startMockOpenAiServer, writeFileToolCall } from './mockOpenAi.ts';

const NAME = 'test/save-button-example';
const EXPECTED_CONTENT = [
  "import { LionButton } from '@lion/ui/button.js';",
  'export const example = () => html`<lion-button>Save</lion-button>`;',
  '',
].join('\n');

function tempDir(prefix: string): string {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function writeAgentFile(): string {
  const file = path.join(tempDir('skill-up-prompt-agent-'), 'agent.md');
  fs.writeFileSync(file, '---\ndescription: test agent\n---\n\nYou are a test agent.\n');
  return file;
}

/** The same cell, the same golden, the same checks: only the prompt text differs between versions. */
function scenarioWithPrompt(prompt: string): TestScenario {
  return {
    name: NAME,
    kind: 'integration',
    description: 'Write a save button usage example.',
    prompt,
    targetFile: 'src/example.js',
    files: { 'src/example.js': '// TODO: add a usage example.\n' },
    expectedTransformedFiles: { 'src/example.js': EXPECTED_CONTENT },
    // The score is the checks (golden files are kept for the record and no longer score), so the checks
    // are what tell a wrong answer from a right one.
    checks: [
      {
        type: 'contains',
        file: 'src/example.js',
        value: 'LionButton',
        description: 'uses LionButton',
      },
      {
        type: 'contains',
        file: 'src/example.js',
        value: 'Save',
        description: 'the button says Save',
      },
    ],
  };
}

const PROMPT_V1 = 'Add a usage example to src/example.js.';
const PROMPT_V2 = 'Add a usage example of a save button to src/example.js, and nothing else.';

/**
 * Measure one scenario against the mock endpoint and write the ledger exactly as the CLI does:
 * `updateLedger(loadLedger(file), report, scenarios, revision)`, then `writeLedger`.
 */
async function measureAndRecord(
  scenario: TestScenario,
  modelWrites: string,
  ledgerFile: string,
): Promise<void> {
  const server = await startMockOpenAiServer([
    { message: writeFileToolCall('src/example.js', modelWrites) },
    { message: { role: 'assistant', content: 'Done.' } },
  ]);
  try {
    const report = await runSkillTester({
      skillOrAgent: {
        name: 'test-skill',
        type: 'agent',
        location: writeAgentFile(),
        extraFiles: {},
      },
      scenarios: [scenario],
      models: ['deepseek-chat'],
      sampleSize: 1,
      llm: { baseUrl: server.baseUrl, apiKey: 'test-key' },
      sandboxBaseDir: tempDir('skill-up-prompt-sandbox-'),
      reportDir: false,
      onProgress: () => {},
    });
    writeLedger(ledgerFile, updateLedger(loadLedger(ledgerFile), report, [scenario], 'rev1'));
  } finally {
    await server.close();
  }
}

test('a prompt change is a new row, the old row survives, and the page shows the newest as current', async () => {
  const ledgerFile = path.join(tempDir('skill-up-prompt-ledger-'), 'ledger.json');
  // v1 measured first: the model writes the wrong content, so the cell scores below 100%.
  await measureAndRecord(scenarioWithPrompt(PROMPT_V1), '// wrong answer\n', ledgerFile);
  // v2 measured second, same cell, different prompt: the model writes the right content.
  await measureAndRecord(scenarioWithPrompt(PROMPT_V2), EXPECTED_CONTENT, ledgerFile);

  const ledger = loadLedger(ledgerFile);
  const cell = ledger.entries.filter(
    entry => entry.scenario === NAME && entry.model === 'deepseek-chat',
  );
  assert.equal(cell.length, 2, 'two prompt versions of one cell are two rows, not one');

  const v1Row = cell.find(
    entry => entry.scenarioHash === scenarioHash(scenarioWithPrompt(PROMPT_V1)),
  );
  const v2Row = cell.find(
    entry => entry.scenarioHash === scenarioHash(scenarioWithPrompt(PROMPT_V2)),
  );
  assert.ok(v1Row, 'the v1 row is still there');
  assert.ok(v2Row, 'the v2 row is there');
  assert.ok(v1Row.mean < 1, `the v1 baseline is preserved as measured (mean ${v1Row.mean})`);
  assert.equal(v2Row.mean, 1, 'the v2 measurement is the one that was just taken');

  // The page: the newest measurement is the current row; the older one is marked superseded and counted.
  const live = liveCells(ledger.entries).filter(cellOf => cellOf.entry.scenario === NAME);
  assert.equal(live.length, 1, 'one live cell for the (route, model, scenario)');
  assert.equal(live[0].entry.scenarioHash, v2Row.scenarioHash, 'the page reports the newest');
  assert.equal(live[0].olderRows, 1, 'the one superseded row is counted');

  const page = renderQualityPage(ledger);
  const v2Short = v2Row.scenarioHash.slice(0, 7);
  const v1Short = v1Row.scenarioHash.slice(0, 7);
  assert.match(
    page,
    new RegExp(
      `\\| \`${v2Short}\` \\| \\*\\*100\\.0%\\*\\* \\|[^\\n]*\\*\\*current\\*\\* · 1 older`,
    ),
  );
  assert.match(page, new RegExp(`\\| \`${v1Short}\` \\| \\*\\*0\\.0%\\*\\* \\|[^\\n]*superseded`));
  assert.match(page, /1 live cell\(s\) also have older measured rows/);
});

test('re-running the same prompt still replaces its own row (idempotent), it does not add one', async () => {
  const ledgerFile = path.join(tempDir('skill-up-prompt-same-'), 'ledger.json');
  await measureAndRecord(scenarioWithPrompt(PROMPT_V1), '// wrong answer\n', ledgerFile);
  await measureAndRecord(scenarioWithPrompt(PROMPT_V1), EXPECTED_CONTENT, ledgerFile);
  const ledger = loadLedger(ledgerFile);
  const cell = ledger.entries.filter(entry => entry.scenario === NAME);
  assert.equal(cell.length, 1, 'same prompt, same revision: one row');
  assert.equal(cell[0].mean, 1, 'and it holds the latest measurement');
});

test('the prompt version covers what is scored, and ignores prose and key order', () => {
  const base = scenarioWithPrompt(PROMPT_V1);
  const withChecks: TestScenario = {
    ...base,
    checks: [
      {
        type: 'contains',
        file: 'src/example.js',
        value: 'LionButton',
        description: 'uses LionButton',
      },
    ],
  };
  assert.notEqual(
    scenarioHash(withChecks),
    scenarioHash(base),
    'a changed check is a changed measurement',
  );
  assert.notEqual(
    scenarioHash({ ...base, files: { 'src/example.js': '// a different starting file\n' } }),
    scenarioHash(base),
    'a changed starting file is a changed measurement',
  );
  assert.notEqual(
    scenarioHash({ ...base, expectedTransformedFiles: { 'src/example.js': 'other golden\n' } }),
    scenarioHash(base),
    'a changed golden is a changed measurement',
  );
  assert.notEqual(
    scenarioHash({ ...base, behaviour: { testSource: 'expect(1).toBe(1);' } }),
    scenarioHash(base),
    'a changed behaviour test is a changed measurement',
  );
  // Prose cannot move a score, so it must not create a row.
  assert.equal(
    scenarioHash({ ...base, description: 'reworded in the docs' }),
    scenarioHash(base),
    'a changed description is not a new measurement',
  );
  assert.equal(
    scenarioHash({
      ...withChecks,
      checks: [{ ...withChecks.checks![0], description: 'reworded' }],
    }),
    scenarioHash(withChecks),
    'a reworded check description is not a new measurement',
  );
  // Reordering keys in the scenario source is not a new measurement either.
  const reversed = (value: object) => Object.fromEntries(Object.entries(value).reverse());
  const reordered = {
    checks: base.checks!.map(reversed),
    expectedTransformedFiles: base.expectedTransformedFiles,
    files: reversed(base.files),
    prompt: base.prompt,
    targetFile: base.targetFile,
  } as TestScenario;
  assert.equal(scenarioHash(reordered), scenarioHash(base), 'key order does not change the hash');
});

test('a row written before prompt versions existed is kept as unversioned, never matched to a live prompt', async () => {
  const ledgerFile = path.join(tempDir('skill-up-prompt-legacy-'), 'ledger.json');
  // A version 1 file: no scenarioHash on its row.
  const legacy = {
    version: 1,
    updatedAt: '2026-01-01T00:00:00.000Z',
    entries: [
      {
        skillRevision: 'rev1',
        model: 'deepseek-chat',
        scenario: NAME,
        kind: 'integration',
        samples: 1,
        mean: 0.5,
        min: 0.5,
        max: 0.5,
        stdDev: 0,
        behaviourPassed: 0,
        behaviourTotal: 0,
        attempts: 1,
        redoable: 0,
        tokens: 1,
        promptTokens: 1,
        completionTokens: 0,
        ranAt: '2026-01-01T00:00:00.000Z',
      },
    ],
  };
  fs.writeFileSync(ledgerFile, JSON.stringify(legacy));

  assert.equal(
    loadLedger(ledgerFile).entries[0].scenarioHash,
    UNVERSIONED,
    'read: stamped, not guessed',
  );
  await measureAndRecord(scenarioWithPrompt(PROMPT_V1), EXPECTED_CONTENT, ledgerFile);

  const cell = loadLedger(ledgerFile).entries.filter(entry => entry.scenario === NAME);
  assert.equal(
    cell.length,
    2,
    'the new measurement is a new row; the legacy row is not overwritten',
  );
  assert.ok(
    cell.some(entry => entry.scenarioHash === UNVERSIONED && entry.mean === 0.5),
    'legacy baseline intact',
  );
  const page: string = renderQualityPage(loadLedger(ledgerFile));
  assert.match(page, /\| unversioned \|/, 'the legacy row is labelled, not hidden');
});
