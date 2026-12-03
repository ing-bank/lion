/**
 * The Anthropic Messages client: the request it builds (where the cache breakpoints sit), the usage it reads
 * back, and the agent loop running on it. The endpoint is a local mock, so no network or key is needed.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import {
  buildAnthropicRequest,
  cacheBreakpoints,
  createAnthropicMessage,
  toAnthropicMessages,
  ANTHROPIC_VERSION,
} from '../src/llm/anthropicClient.ts';
import {
  createChatCompletion,
  ChatCompletionError,
  type ChatMessage,
  type ToolDefinition,
} from '../src/llm/openaiClient.ts';
import { runAgent } from '../src/llm/agentRunner.ts';
import { DEFAULT_ANTHROPIC_BASE_URL, resolveLlmConfig, resolveProvider } from '../src/config.ts';
import type { LlmConfig } from '../src/config.ts';

const SKILL = '# lion-ui\n' + 'Use the lion components. '.repeat(400);

const config = (baseUrl: string): LlmConfig => ({
  provider: 'anthropic-compatible',
  baseUrl,
  apiKey: 'test-key-not-real',
  model: 'anthropic-claude-haiku-5-5',
});

const tools: ToolDefinition[] = [
  {
    type: 'function',
    function: {
      name: 'read_file',
      description: 'Read a file in the sandbox.',
      parameters: { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] },
    },
  },
];

type Recorded = { path: string; headers: http.IncomingHttpHeaders; body: Record<string, any> };

/** Serves scripted Messages responses in order (the last repeats) and records every request. */
async function startMessagesMock(responses: { status?: number; json: unknown }[]) {
  const requests: Recorded[] = [];
  const server = http.createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on('data', chunk => chunks.push(chunk as Buffer));
    req.on('end', () => {
      requests.push({
        path: req.url ?? '',
        headers: req.headers,
        body: JSON.parse(Buffer.concat(chunks).toString('utf-8') || '{}'),
      });
      const scripted = responses[Math.min(requests.length - 1, responses.length - 1)];
      res.writeHead(scripted.status ?? 200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(scripted.json));
    });
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  return {
    baseUrl: `http://127.0.0.1:${port}/v1`,
    requests,
    close: () => new Promise<void>(resolve => server.close(() => resolve())),
  };
}

const textResponse = (text: string, usage: Record<string, number>) => ({
  json: {
    id: 'msg_rw_test',
    type: 'message',
    role: 'assistant',
    model: 'anthropic:claude@haiku-5.5',
    content: [{ type: 'text', text }],
    stop_reason: 'end_turn',
    usage,
  },
});

test('the cacheable prefix is the system prompt, identical across scenarios; the scenario prompt comes after it', () => {
  const first = buildAnthropicRequest({
    config: config('http://unused'),
    system: SKILL,
    tools,
    messages: [
      { role: 'system', content: SKILL },
      { role: 'user', content: 'Scenario A: add a dropdown' },
    ],
  });
  const second = buildAnthropicRequest({
    config: config('http://unused'),
    system: SKILL,
    tools,
    messages: [
      { role: 'system', content: SKILL },
      { role: 'user', content: 'Scenario B: fix the tooltip' },
    ],
  });

  assert.deepEqual(
    first.system,
    second.system,
    'the system block is byte-identical across scenarios',
  );
  assert.deepEqual(first.system, [
    { type: 'text', text: SKILL, cache_control: { type: 'ephemeral' } },
  ]);
  assert.equal(first.messages[0].role, 'user');
  assert.equal(
    (first.messages[0].content[0] as { text: string }).text,
    'Scenario A: add a dropdown',
    'the per-scenario prompt is after the prefix',
  );
  assert.deepEqual(first.tools?.[0].name, 'read_file');
});

test('the cache breakpoints are the system block and the newest transcript block, and nothing else', () => {
  const request = buildAnthropicRequest({
    config: config('http://unused'),
    system: SKILL,
    tools,
    messages: [
      { role: 'system', content: SKILL },
      { role: 'user', content: 'do it' },
      {
        role: 'assistant',
        content: null,
        tool_calls: [
          {
            id: 't1',
            type: 'function',
            function: { name: 'read_file', arguments: '{"path":"a.ts"}' },
          },
        ],
      },
      { role: 'tool', tool_call_id: 't1', content: 'file body' },
    ],
  });
  assert.deepEqual(cacheBreakpoints(request), ['system[0]', 'messages[2].content[0]']);
  const newest = request.messages[2].content[0];
  assert.equal(newest.type, 'tool_result', 'the breakpoint moves to the newest block each turn');
  assert.ok(cacheBreakpoints(request).length <= 4, 'the API allows four breakpoints');
});

test('the cache can be switched off, which sends no cache_control at all', () => {
  const request = buildAnthropicRequest({
    config: config('http://unused'),
    system: SKILL,
    messages: [{ role: 'user', content: 'hi' }],
    cache: false,
  });
  assert.equal(JSON.stringify(request).includes('cache_control'), false);
});

test('tool calls and their results become tool_use and tool_result blocks, results merged into one user turn', () => {
  const messages: ChatMessage[] = [
    { role: 'system', content: 'sys' },
    { role: 'user', content: 'go' },
    {
      role: 'assistant',
      content: null,
      tool_calls: [
        { id: 'a', type: 'function', function: { name: 'read_file', arguments: '{"path":"x"}' } },
        { id: 'b', type: 'function', function: { name: 'read_file', arguments: 'not json' } },
      ],
    },
    { role: 'tool', tool_call_id: 'a', content: 'one' },
    { role: 'tool', tool_call_id: 'b', content: '' },
    { role: 'assistant', content: 'done' },
  ];
  const out = toAnthropicMessages(messages);
  assert.deepEqual(
    out.map(m => m.role),
    ['user', 'assistant', 'user', 'assistant'],
    'roles alternate, and the two tool results share one user turn',
  );
  assert.deepEqual(out[1].content, [
    { type: 'tool_use', id: 'a', name: 'read_file', input: { path: 'x' } },
    { type: 'tool_use', id: 'b', name: 'read_file', input: {} },
  ]);
  assert.deepEqual(out[2].content, [
    { type: 'tool_result', tool_use_id: 'a', content: 'one' },
    { type: 'tool_result', tool_use_id: 'b', content: '(no output)' },
  ]);
});

test('posts to /messages with the version header and reads the usage split', async () => {
  const server = await startMessagesMock([
    textResponse('OK', {
      input_tokens: 16,
      cache_creation_input_tokens: 6200,
      cache_read_input_tokens: 0,
      output_tokens: 8,
    }),
  ]);
  try {
    const result = await createAnthropicMessage({
      config: config(server.baseUrl),
      system: SKILL,
      messages: [{ role: 'user', content: 'Reply with the word OK.' }],
    });
    const [request] = server.requests;
    assert.equal(request.path, '/v1/messages');
    assert.equal(request.headers['anthropic-version'], ANTHROPIC_VERSION);
    assert.equal(
      request.headers['x-api-key'],
      'test-key-not-real',
      'the key is sent as a header, from the config',
    );
    assert.equal(result.message.content, 'OK');
    assert.deepEqual(result.usage, {
      prompt_tokens: 16,
      completion_tokens: 8,
      total_tokens: 16 + 6200 + 0 + 8,
      cache_creation_input_tokens: 6200,
      cache_read_input_tokens: 0,
    });
    assert.equal(result.finishReason, 'stop');
  } finally {
    await server.close();
  }
});

test('a tool_use turn comes back in the OpenAI shape, with JSON arguments', async () => {
  const server = await startMessagesMock([
    {
      json: {
        content: [
          { type: 'text', text: 'Reading it.' },
          { type: 'tool_use', id: 'toolu_1', name: 'read_file', input: { path: 'a.ts' } },
        ],
        stop_reason: 'tool_use',
        usage: { input_tokens: 5, output_tokens: 3 },
      },
    },
  ]);
  try {
    const result = await createAnthropicMessage({
      config: config(server.baseUrl),
      system: SKILL,
      messages: [{ role: 'user', content: 'go' }],
      tools,
    });
    assert.equal(result.message.content, 'Reading it.');
    assert.deepEqual(result.message.tool_calls, [
      {
        id: 'toolu_1',
        type: 'function',
        function: { name: 'read_file', arguments: '{"path":"a.ts"}' },
      },
    ]);
    assert.equal(result.finishReason, 'tool_calls');
    assert.equal(
      result.usage?.cache_creation_input_tokens,
      0,
      'an absent cache field reads as zero',
    );
  } finally {
    await server.close();
  }
});

test('a non-retryable error surfaces its status, and the key never appears in the message', async () => {
  const server = await startMessagesMock([{ status: 400, json: { error: 'unknown model' } }]);
  try {
    await assert.rejects(
      createAnthropicMessage({
        config: config(server.baseUrl),
        system: SKILL,
        messages: [{ role: 'user', content: 'hi' }],
      }),
      (error: unknown) => {
        assert.ok(error instanceof ChatCompletionError);
        assert.equal(error.status, 400);
        assert.equal(
          String(error).includes('test-key-not-real'),
          false,
          'the credential is not echoed',
        );
        return true;
      },
    );
  } finally {
    await server.close();
  }
});

test('the OpenAI-compatible route is unchanged: it sends no cache_control', async () => {
  const server = await startMessagesMock([
    {
      json: { choices: [{ message: { role: 'assistant', content: 'ok' }, finish_reason: 'stop' }] },
    },
  ]);
  try {
    await createChatCompletion({
      config: { ...config(server.baseUrl), provider: 'openai-compatible' },
      messages: [
        { role: 'system', content: SKILL },
        { role: 'user', content: 'hi' },
      ],
    });
    assert.equal(server.requests[0].path, '/v1/chat/completions');
    assert.equal(JSON.stringify(server.requests[0].body).includes('cache_control'), false);
  } finally {
    await server.close();
  }
});

test('the agent loop on the Anthropic route accumulates cache usage across turns', async () => {
  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'anthropic-client-test-'));
  const server = await startMessagesMock([
    {
      json: {
        content: [{ type: 'tool_use', id: 'toolu_1', name: 'no_such_tool', input: {} }],
        stop_reason: 'tool_use',
        usage: {
          input_tokens: 10,
          cache_creation_input_tokens: 500,
          cache_read_input_tokens: 0,
          output_tokens: 4,
        },
      },
    },
    textResponse('done', {
      input_tokens: 12,
      cache_creation_input_tokens: 40,
      cache_read_input_tokens: 500,
      output_tokens: 2,
    }),
  ]);
  try {
    const run = await runAgent({
      llmConfig: config(server.baseUrl),
      systemPrompt: SKILL,
      userPrompt: 'do it',
      sandboxRoot: sandbox,
      maxTurns: 5,
    });
    assert.equal(run.finished, true);
    assert.equal(run.usage.prompt_tokens, 22, 'uncached input is summed over turns');
    assert.equal(run.usage.cache_creation_input_tokens, 540);
    assert.equal(run.usage.cache_read_input_tokens, 500);
    assert.equal(run.usage.completion_tokens, 6);
    // The second turn re-sends the conversation, so its transcript carries the tool result as a block.
    const second = server.requests[1].body as { messages: { role: string }[] };
    assert.deepEqual(
      second.messages.map(m => m.role),
      ['user', 'assistant', 'user'],
    );
  } finally {
    await server.close();
    fs.rmSync(sandbox, { recursive: true, force: true });
  }
});

test('the anthropic-compatible provider defaults to the Runware Messages root and ignores OPENAI_BASE_URL', () => {
  const saved = { ...process.env };
  try {
    for (const key of [
      'SKILL_TESTER_PROVIDER',
      'SKILL_TESTER_BASE_URL',
      'SKILL_TESTER_ANTHROPIC_BASE_URL',
      'OPENAI_BASE_URL',
    ]) {
      delete process.env[key];
    }
    process.env.OPENAI_BASE_URL = 'https://api.openai.com/v1';
    assert.equal(resolveProvider({ provider: 'anthropic-compatible' }), 'anthropic-compatible');
    assert.equal(
      resolveProvider({ provider: 'messages' as never }),
      'anthropic-compatible',
      'an alias resolves',
    );
    const resolved = resolveLlmConfig('anthropic-claude-haiku-5-5', {
      provider: 'anthropic-compatible',
    });
    assert.equal(resolved.baseUrl, DEFAULT_ANTHROPIC_BASE_URL);
    process.env.SKILL_TESTER_ANTHROPIC_BASE_URL = 'http://localhost:9999/v1/';
    assert.equal(
      resolveLlmConfig('m', { provider: 'anthropic-compatible' }).baseUrl,
      'http://localhost:9999/v1',
    );
  } finally {
    for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
  }
});
