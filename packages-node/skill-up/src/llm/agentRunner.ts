/**
 * Provider-agnostic agent loop.
 *
 * Drives an OpenAI-compatible model with file tools until it stops requesting tools (or the
 * turn budget is exhausted). This is the Copilot-free replacement for the proprietary
 * `CopilotClient`/`createSession` workflow: the skill definition becomes the system prompt and
 * the model edits files in a sandbox through `createFileToolset`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createFileToolset } from './tools.ts';
import { createChatCompletion, type ChatMessage, type ChatUsage } from './openaiClient.ts';
import { createAnthropicMessage } from './anthropicClient.ts';
import type { LlmConfig } from '../config.ts';

export type AgentEvent =
  | { type: 'assistant_message'; content: string }
  | { type: 'tool_call'; name: string; arguments: string }
  | { type: 'tool_result'; name: string; result: string }
  | { type: 'nudge'; reason: NudgeReason; content: string }
  | { type: 'finished'; reason: 'completed' | 'max_turns' };

/**
 * Why the loop sent a nudge instead of ending:
 *   - `unchanged`: the turn requested no tool and the deliverable is still the starting file, so ending here
 *     would record a no-op (measured: use-case/input-file--features, 3 of 3 samples ended on a turn with no tool
 *     call and no write, one of them on a plan to read more);
 *   - `truncated`: the turn was cut off at the output-token cap (`finishReason` `length`) before it requested a
 *     tool, so the model never got to act on what it had planned.
 */
export type NudgeReason = 'unchanged' | 'truncated';

/** One model round-trip, kept so a run that ended early can be explained afterwards. */
export type AgentTurn = {
  turn: number;
  /** The provider's finish reason, in the OpenAI vocabulary (`stop`, `tool_calls`, `length`, ...). */
  finishReason: string | undefined;
  toolCalls: number;
  completionTokens: number;
  /** Characters of visible text in the reply. */
  textLength: number;
};

/** At most this many nudges per run: a model that still writes nothing after them has not attempted the task. */
export const MAX_NUDGES = 2;

/**
 * The nudge. Generic on purpose: it names the deliverable the prompt already named and says the run is not over,
 * and it carries no hint about the answer, so a nudged run is measured on the same task as an un-nudged one.
 */
export function nudgeMessage(reason: NudgeReason, deliverable: string): string {
  return reason === 'truncated'
    ? `Your last reply was cut off at the output limit before it called a tool, and \`${deliverable}\` has not been written. Continue: write the file with the write_file tool, in smaller steps if the content is long.`
    : `You have not written \`${deliverable}\` yet, so the task is not done. Continue with the task and write the file with the write_file tool; the run ends when you stop calling tools.`;
}

export type AgentRunOptions = {
  llmConfig: LlmConfig;
  systemPrompt: string;
  userPrompt: string;
  sandboxRoot: string;
  /** Upper bound on model round-trips (each may contain several tool calls). */
  maxTurns?: number;
  /**
   * The file the task must change, relative to the sandbox. When set, a turn without a tool call ends the run
   * only if this file has changed since the run started; otherwise the loop nudges (at most `MAX_NUDGES` times).
   * Unset, the first turn without a tool call ends the run, as before.
   */
  deliverable?: string;
  onEvent?: (event: AgentEvent) => void;
};

export type AgentRunResult = {
  transcript: ChatMessage[];
  turns: number;
  toolCalls: number;
  usage: ChatUsage;
  finished: boolean;
  stopReason: 'completed' | 'max_turns';
  /**
   * The last assistant message that ended the loop. When a model describes the answer in prose
   * instead of calling a tool, the loop stops and this is the only evidence of what it did —
   * without it a no-op run is indistinguishable from a wrong answer.
   */
  finalMessage: string;
  /** Every round-trip, with its finish reason: how a run ended is evidence, not a guess. */
  turnLog: AgentTurn[];
  /** Nudges sent, in order. Empty when the model wrote the deliverable or kept calling tools on its own. */
  nudges: NudgeReason[];
};

function readOrUndefined(file: string): string | undefined {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    return undefined;
  }
}

export async function runAgent({
  llmConfig,
  systemPrompt,
  userPrompt,
  sandboxRoot,
  maxTurns = 25,
  deliverable,
  onEvent,
}: AgentRunOptions): Promise<AgentRunResult> {
  const toolset = createFileToolset(sandboxRoot);
  const messages: ChatMessage[] = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ];

  const usage: ChatUsage = {
    prompt_tokens: 0,
    completion_tokens: 0,
    total_tokens: 0,
    cache_creation_input_tokens: 0,
    cache_read_input_tokens: 0,
  };
  let toolCalls = 0;
  let turns = 0;
  let stopReason: AgentRunResult['stopReason'] = 'max_turns';
  let finalMessage = '';
  const turnLog: AgentTurn[] = [];
  const nudges: NudgeReason[] = [];
  const deliverablePath = deliverable ? path.join(sandboxRoot, deliverable) : undefined;
  const startingContent = deliverablePath ? readOrUndefined(deliverablePath) : undefined;

  for (let turn = 1; turn <= maxTurns; turn++) {
    turns = turn;
    // The Anthropic route takes the system prompt as its own argument and marks the cache breakpoints itself;
    // the transcript (including the system message at index 0) is the same either way.
    const { message, usage: turnUsage, finishReason } =
      llmConfig.provider === 'anthropic-compatible'
        ? await createAnthropicMessage({
            config: llmConfig,
            system: systemPrompt,
            messages,
            tools: toolset.definitions,
          })
        : await createChatCompletion({
            config: llmConfig,
            messages,
            tools: toolset.definitions,
          });
    accumulateUsage(usage, turnUsage);
    messages.push(message);

    if (message.content) {
      finalMessage = message.content;
      onEvent?.({ type: 'assistant_message', content: message.content });
    }

    const pendingToolCalls = message.tool_calls ?? [];
    turnLog.push({
      turn,
      finishReason,
      toolCalls: pendingToolCalls.length,
      completionTokens: turnUsage?.completion_tokens ?? 0,
      textLength: message.content?.length ?? 0,
    });
    if (pendingToolCalls.length === 0) {
      const unchanged =
        deliverablePath !== undefined && readOrUndefined(deliverablePath) === startingContent;
      if (deliverable && unchanged && nudges.length < MAX_NUDGES && turn < maxTurns) {
        const reason: NudgeReason = finishReason === 'length' ? 'truncated' : 'unchanged';
        const content = nudgeMessage(reason, deliverable);
        nudges.push(reason);
        onEvent?.({ type: 'nudge', reason, content });
        // A turn with neither text nor a tool call has nothing to send back (the Messages conversion drops it
        // too, and an OpenAI-compatible endpoint rejects a null assistant content without tool calls). It is
        // still in `turnLog`.
        if (!message.content) messages.pop();
        messages.push({ role: 'user', content });
        continue;
      }
      stopReason = 'completed';
      break;
    }

    for (const toolCall of pendingToolCalls) {
      toolCalls++;
      onEvent?.({
        type: 'tool_call',
        name: toolCall.function.name,
        arguments: toolCall.function.arguments,
      });
      const result = await toolset.execute(toolCall.function.name, toolCall.function.arguments);
      onEvent?.({ type: 'tool_result', name: toolCall.function.name, result });
      messages.push({
        role: 'tool',
        tool_call_id: toolCall.id,
        content: result,
      });
    }
  }

  onEvent?.({ type: 'finished', reason: stopReason });

  return {
    transcript: messages,
    turns,
    toolCalls,
    usage,
    finished: stopReason === 'completed',
    stopReason,
    finalMessage,
    turnLog,
    nudges,
  };
}

function accumulateUsage(target: ChatUsage, source: ChatUsage | undefined): void {
  if (!source) return;
  target.prompt_tokens = (target.prompt_tokens ?? 0) + (source.prompt_tokens ?? 0);
  target.completion_tokens = (target.completion_tokens ?? 0) + (source.completion_tokens ?? 0);
  target.total_tokens = (target.total_tokens ?? 0) + (source.total_tokens ?? 0);
  target.cache_creation_input_tokens =
    (target.cache_creation_input_tokens ?? 0) + (source.cache_creation_input_tokens ?? 0);
  target.cache_read_input_tokens =
    (target.cache_read_input_tokens ?? 0) + (source.cache_read_input_tokens ?? 0);
}
