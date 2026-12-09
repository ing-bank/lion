/**
 * Minimal Anthropic Messages client, for the `anthropic-compatible` provider.
 *
 * Speaks the Messages shape (`POST {baseUrl}/messages`, `anthropic-version` header) so that prompt caching
 * works. A content block marked `cache_control: { type: 'ephemeral' }` is written to the cache once and read
 * back at the cached rate afterwards. The OpenAI-compatible route accepts the marker and ignores it, which is
 * why caching needs this client rather than a flag on the other one.
 *
 * Cache breakpoints (the API allows four; this uses two):
 *   1. the system prompt, which carries the skill body. It is the same in every run, so every run after the
 *      first reads it from the cache. Tools are part of the same prefix, so they are cached with it.
 *   2. the last block of the transcript. Each turn of the agent loop re-sends the whole conversation, so the
 *      conversation so far is read from the cache and only the newest turn is written.
 *
 * The per-scenario prompt is a user message after the system block, so the cacheable prefix is identical
 * across scenarios and only the suffix differs.
 */

import type { LlmConfig } from '../config.ts';
import {
  ChatCompletionError,
  type ChatCompletionResult,
  type ChatMessage,
  type ToolCall,
  type ToolDefinition,
} from './openaiClient.ts';

/** The Messages API version the endpoint is addressed with. Measured: the endpoint answers in this shape. */
export const ANTHROPIC_VERSION = '2023-06-01';

/**
 * Required by the Messages API on every request. Generous for a tool loop; the caller's own turn cap bounds
 * the run.
 */
export const DEFAULT_ANTHROPIC_MAX_TOKENS = 4096;

type CacheControl = { type: 'ephemeral' };

type AnthropicBlock =
  | { type: 'text'; text: string; cache_control?: CacheControl }
  | { type: 'tool_use'; id: string; name: string; input: unknown; cache_control?: CacheControl }
  | { type: 'tool_result'; tool_use_id: string; content: string; cache_control?: CacheControl };

export type AnthropicMessage = { role: 'user' | 'assistant'; content: AnthropicBlock[] };

export type AnthropicTool = {
  name: string;
  description: string;
  input_schema: Record<string, unknown>;
};

export type AnthropicRequest = {
  model: string;
  max_tokens: number;
  system: { type: 'text'; text: string; cache_control?: CacheControl }[];
  tools?: AnthropicTool[];
  messages: AnthropicMessage[];
};

type AnthropicResponse = {
  content?: (
    | { type: 'text'; text: string }
    | { type: 'tool_use'; id: string; name: string; input: unknown }
    | { type: string }
  )[];
  stop_reason?: string | null;
  usage?: {
    input_tokens?: number;
    cache_creation_input_tokens?: number;
    cache_read_input_tokens?: number;
    output_tokens?: number;
  };
};

export type CreateAnthropicMessageOptions = {
  config: LlmConfig;
  /** The skill body: the cacheable system prefix. */
  system: string;
  /** The transcript. `system` messages in it are ignored; the system prompt is the `system` argument. */
  messages: ChatMessage[];
  tools?: ToolDefinition[];
  maxTokens?: number;
  /** Mark the cache breakpoints. On by default; off only to measure the uncached cost of the same request. */
  cache?: boolean;
  signal?: AbortSignal;
};

/**
 * Build the Messages request. Exported so the request shape can be tested without a network.
 *
 * Order on the wire is tools → system → messages, which is also the order the cache prefix is built in: the
 * system breakpoint caches the tools and the system prompt together.
 */
export function buildAnthropicRequest({
  config,
  system,
  messages,
  tools,
  maxTokens = DEFAULT_ANTHROPIC_MAX_TOKENS,
  cache = true,
}: Omit<CreateAnthropicMessageOptions, 'signal'>): AnthropicRequest {
  const converted = toAnthropicMessages(messages);
  if (cache && converted.length > 0) {
    const last = converted[converted.length - 1];
    const block = last.content[last.content.length - 1];
    if (block) block.cache_control = { type: 'ephemeral' };
  }
  const request: AnthropicRequest = {
    model: config.model,
    max_tokens: maxTokens,
    system: [
      { type: 'text', text: system, ...(cache ? { cache_control: { type: 'ephemeral' } } : {}) },
    ],
    messages: converted,
  };
  if (tools && tools.length > 0) {
    request.tools = tools.map(tool => ({
      name: tool.function.name,
      description: tool.function.description,
      input_schema: tool.function.parameters,
    }));
  }
  return request;
}

/**
 * Convert the OpenAI-shaped transcript the agent loop keeps into Messages blocks. Consecutive messages with
 * the same role are merged, because the Messages API wants the tool results of one assistant turn in a single
 * user message.
 */
export function toAnthropicMessages(messages: ChatMessage[]): AnthropicMessage[] {
  const out: AnthropicMessage[] = [];
  const push = (role: AnthropicMessage['role'], blocks: AnthropicBlock[]) => {
    if (blocks.length === 0) return;
    const previous = out[out.length - 1];
    if (previous && previous.role === role) previous.content.push(...blocks);
    else out.push({ role, content: blocks });
  };

  for (const message of messages) {
    if (message.role === 'system') continue;
    if (message.role === 'user') {
      push('user', message.content ? [{ type: 'text', text: message.content }] : []);
    } else if (message.role === 'assistant') {
      const blocks: AnthropicBlock[] = [];
      if (message.content) blocks.push({ type: 'text', text: message.content });
      for (const call of message.tool_calls ?? []) {
        blocks.push({
          type: 'tool_use',
          id: call.id,
          name: call.function.name,
          input: parseArguments(call),
        });
      }
      push('assistant', blocks);
    } else {
      // An empty tool result is rejected by the API; say so explicitly rather than send an empty block.
      push('user', [
        {
          type: 'tool_result',
          tool_use_id: message.tool_call_id,
          content: message.content || '(no output)',
        },
      ]);
    }
  }
  return out;
}

function parseArguments(call: ToolCall): Record<string, unknown> {
  try {
    const parsed: unknown = JSON.parse(call.function.arguments || '{}');
    return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : {};
  } catch {
    return {};
  }
}

/**
 * Send one Messages request and return the assistant turn in the same shape the OpenAI client returns, plus
 * the usage split by token class. Retries transient failures (429, 5xx, network errors) like the other client.
 *
 * `usage.prompt_tokens` is the uncached input only; `cache_creation_input_tokens` and
 * `cache_read_input_tokens` are the two cache classes, and `total_tokens` is all four together.
 */
export async function createAnthropicMessage(
  options: CreateAnthropicMessageOptions,
): Promise<ChatCompletionResult> {
  const { config, signal } = options;
  const url = `${config.baseUrl}/messages`;
  const body = buildAnthropicRequest(options);

  const maxAttempts = 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'anthropic-version': ANTHROPIC_VERSION,
          // Both spellings: a gateway takes the bearer token, the Anthropic API takes `x-api-key`.
          ...(config.apiKey
            ? { Authorization: `Bearer ${config.apiKey}`, 'x-api-key': config.apiKey }
            : {}),
        },
        body: JSON.stringify(body),
        signal,
      });

      if (!response.ok) {
        const errorBody = await response.text();
        if ((response.status === 429 || response.status >= 500) && attempt < maxAttempts) {
          await delay(backoffMs(attempt));
          continue;
        }
        throw new ChatCompletionError(response.status, errorBody, url);
      }

      const json = (await response.json()) as AnthropicResponse;
      if (!Array.isArray(json.content)) {
        throw new Error(
          `Malformed response from ${url}: no content array (${JSON.stringify(json).slice(0, 300)})`,
        );
      }
      return toChatResult(json);
    } catch (error) {
      lastError = error;
      if (error instanceof TypeError && attempt < maxAttempts) {
        await delay(backoffMs(attempt));
        continue;
      }
      throw error;
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

function toChatResult(json: AnthropicResponse): ChatCompletionResult {
  const content = json.content ?? [];
  const text = content
    .filter((block): block is { type: 'text'; text: string } => block.type === 'text')
    .map(block => block.text)
    .join('');
  const toolCalls: ToolCall[] = content
    .filter(
      (block): block is { type: 'tool_use'; id: string; name: string; input: unknown } =>
        block.type === 'tool_use',
    )
    .map(block => ({
      id: block.id,
      type: 'function' as const,
      function: { name: block.name, arguments: JSON.stringify(block.input ?? {}) },
    }));

  const usage = json.usage ?? {};
  const input = usage.input_tokens ?? 0;
  const cacheCreation = usage.cache_creation_input_tokens ?? 0;
  const cacheRead = usage.cache_read_input_tokens ?? 0;
  const output = usage.output_tokens ?? 0;

  return {
    message: {
      role: 'assistant',
      content: text.length > 0 ? text : null,
      ...(toolCalls.length > 0 ? { tool_calls: toolCalls } : {}),
    },
    usage: {
      prompt_tokens: input,
      completion_tokens: output,
      total_tokens: input + cacheCreation + cacheRead + output,
      cache_creation_input_tokens: cacheCreation,
      cache_read_input_tokens: cacheRead,
    },
    finishReason: finishReasonOf(json.stop_reason),
  };
}

/** The OpenAI finish reasons the agent loop already understands. */
function finishReasonOf(stopReason: string | null | undefined): string | undefined {
  switch (stopReason) {
    case 'tool_use':
      return 'tool_calls';
    case 'end_turn':
    case 'stop_sequence':
      return 'stop';
    case 'max_tokens':
      return 'length';
    default:
      return stopReason ?? undefined;
  }
}

/** The last block of the last message, with its cache marker: exported for the request-shape test. */
export function cacheBreakpoints(request: AnthropicRequest): string[] {
  const marks: string[] = [];
  request.system.forEach((block, index) => {
    if (block.cache_control) marks.push(`system[${index}]`);
  });
  request.messages.forEach((message, m) =>
    message.content.forEach((block, b) => {
      if ('cache_control' in block && block.cache_control)
        marks.push(`messages[${m}].content[${b}]`);
    }),
  );
  return marks;
}

function backoffMs(attempt: number): number {
  return 500 * 2 ** (attempt - 1);
}

function delay(ms: number): Promise<void> {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}
