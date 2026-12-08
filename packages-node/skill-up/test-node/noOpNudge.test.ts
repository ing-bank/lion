/**
 * The agent loop must not take a turn without a tool call as the end of the task while the deliverable is still the
 * starting file. Measured: use-case/input-file--features ended 3 of 3 samples on such a turn (one with a plan to
 * read more, two with no text at all) and recorded three no-ops. The loop now nudges, at most `MAX_NUDGES` times,
 * and records every turn's finish reason so a cut-off reply can be told apart from a model that chose to stop.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { runAgent, MAX_NUDGES, nudgeMessage } from '../src/llm/agentRunner.ts';
import { startMockOpenAiServer, writeFileToolCall } from './mockOpenAi.ts';
import type { MockResponse } from './mockOpenAi.ts';

const STARTER = '// TODO: build the element.\n';

function sandbox(): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-up-nudge-'));
  fs.mkdirSync(path.join(root, 'src'));
  fs.writeFileSync(path.join(root, 'src/my-elem.js'), STARTER);
  return root;
}

async function run(responses: MockResponse[], deliverable: string | null = 'src/my-elem.js') {
  const server = await startMockOpenAiServer(responses);
  const root = sandbox();
  try {
    const result = await runAgent({
      llmConfig: {
        provider: 'openai-compatible',
        baseUrl: server.baseUrl,
        apiKey: 'test-key',
        model: 'test-model',
      } as never,
      systemPrompt: 'system',
      userPrompt: 'Create src/my-elem.js.',
      sandboxRoot: root,
      deliverable: deliverable ?? undefined,
      onEvent: () => {},
    });
    const userMessages = server.requests.map(request =>
      (request.body.messages as { role: string; content: string }[])
        .filter(message => message.role === 'user')
        .map(message => message.content),
    );
    return { result, userMessages, file: fs.readFileSync(path.join(root, 'src/my-elem.js'), 'utf8') };
  } finally {
    await server.close();
  }
}

const plan: MockResponse = { message: { role: 'assistant', content: "I'll read the form guide first." } };
const empty: MockResponse = { message: { role: 'assistant', content: null } };
const write: MockResponse = { message: writeFileToolCall('src/my-elem.js', 'export class MyElem {}\n') };
const done: MockResponse = { message: { role: 'assistant', content: 'Done.' } };

test('a turn with no tool call and an unchanged deliverable is nudged, and the nudged run can still attempt the task', async () => {
  const { result, userMessages, file } = await run([plan, write, done]);
  assert.deepEqual(result.nudges, ['unchanged']);
  assert.equal(file, 'export class MyElem {}\n', 'the run wrote the deliverable after the nudge');
  assert.equal(result.stopReason, 'completed');
  // The second request carries the nudge as a user turn after the plan.
  assert.equal(userMessages[1].at(-1), nudgeMessage('unchanged', 'src/my-elem.js'));
  assert.deepEqual(
    result.turnLog.map(turn => [turn.finishReason, turn.toolCalls]),
    [['stop', 0], ['tool_calls', 1], ['stop', 0]],
    'every turn is logged with its finish reason',
  );
});

test('the nudge is bounded: a model that keeps writing nothing ends as a no-op after MAX_NUDGES', async () => {
  const { result, file } = await run([empty]);
  assert.equal(result.nudges.length, MAX_NUDGES);
  assert.equal(result.turns, MAX_NUDGES + 1);
  assert.equal(result.stopReason, 'completed');
  assert.equal(file, STARTER, 'nothing was written, so the gate still records the run as not attempted');
});

test('a reply cut off at the output cap is nudged as truncated, not as a choice to stop', async () => {
  const { result, userMessages } = await run([{ ...empty, finish_reason: 'length' }, write, done]);
  assert.deepEqual(result.nudges, ['truncated']);
  assert.equal(result.turnLog[0].finishReason, 'length');
  assert.match(userMessages[1].at(-1) ?? '', /cut off at the output limit/);
});

test('a run that wrote the deliverable ends on its first turn without a tool call, with no nudge', async () => {
  const { result } = await run([write, done]);
  assert.deepEqual(result.nudges, []);
  assert.equal(result.turns, 2);
});

test('without a deliverable the loop ends on the first turn without a tool call, as before', async () => {
  const { result } = await run([plan], null);
  assert.deepEqual(result.nudges, []);
  assert.equal(result.turns, 1);
});

test('the nudge names only the deliverable the prompt already named, never the answer', () => {
  for (const reason of ['unchanged', 'truncated'] as const) {
    const message = nudgeMessage(reason, 'src/my-elem.js');
    assert.match(message, /src\/my-elem\.js/);
    assert.doesNotMatch(message, /@lion|lion-|import|class /, 'no hint about the solution');
  }
});
