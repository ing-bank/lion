/**
 * Token rates per model, in USD per 1M tokens, each with the source it came from.
 *
 * Runware publishes a machine-readable rate sheet per model:
 *
 *   curl -s https://runware.ai/docs/models/<slug>/schema.json | jq '.info["x-pricing"]'
 *
 * Where that document exists, the numbers below were read from it and `confidence` says so. Where it
 * does not — measured: every deepseek text slug tried returns a 404 page, not JSON — the entry cites
 * what it did come from instead, and is marked as third-party so a reader can weigh it. Nothing here
 * is estimated or interpolated: a model with no published rate has no entry, and the results page
 * prints no cost for it rather than a plausible-looking number.
 *
 * Rates move. `retrievedAt` is part of the data, not a comment, so a stale row is visible on the page
 * instead of silently wrong.
 */

export type TokenRate = {
  /** USD per 1M input tokens. */
  input: number;
  /** USD per 1M output tokens. */
  output: number;
  /** USD per 1M cached input tokens (cache read), when the model publishes one. */
  cached?: number;
  /**
   * USD per 1M input tokens written to the prompt cache, when the model publishes one. Anthropic prices the
   * 5-minute cache write at 1.25x the input rate.
   */
  cacheWrite?: number;
  /** The document the numbers were read from. */
  source: string;
  /**
   * `provider-schema` — the provider's own machine-readable rate sheet.
   * `aggregator` — a third party listing the provider's rates; usable, but a step removed.
   */
  confidence: 'provider-schema' | 'aggregator';
  /** ISO date the rates were read. */
  retrievedAt: string;
  /** Anything a reader needs to interpret the number correctly. */
  note?: string;
  /**
   * The provider has withdrawn this model id: it is no longer served, and its results are history.
   * Marking it here is the single source of truth for the ledger and the results page, which exclude
   * a retired model's cells from the live picture instead of counting them beside current
   * measurements. See the `deepseek-v4-flash` entry for the measured evidence.
   */
  retired?: boolean;
};

export const RATES: Record<string, TokenRate> = {
  'openai-gpt-5-mini': {
    input: 0.25,
    output: 2,
    cached: 0.025,
    source: 'https://runware.ai/docs/models/openai-gpt-5-mini/schema.json',
    confidence: 'provider-schema',
    retrievedAt: '2026-10-12',
  },
  'xai-grok-4-3': {
    input: 1.25,
    output: 2.5,
    cached: 0.2,
    source: 'https://runware.ai/docs/models/xai-grok-4-3/schema.json',
    confidence: 'provider-schema',
    retrievedAt: '2026-10-12',
  },
  'google-gemini-3-flash': {
    input: 0.5,
    output: 3,
    source: 'https://runware.ai/docs/models/google-gemini-3-flash/schema.json',
    confidence: 'provider-schema',
    retrievedAt: '2026-10-12',
    note: 'the schema publishes two input tiers, $0.50 and $1.00 per 1M; the lower one is used here',
  },
  'anthropic-claude-haiku-5-5': {
    input: 0.1,
    output: 0.5,
    cached: 0.01,
    cacheWrite: 0.125,
    source: 'https://www.claude.com/pricing',
    confidence: 'aggregator',
    retrievedAt: '2026-12-03',
    note: 'vendor pricing page (its embedded rate table, read 2026-12-03), not a model schema. It publishes two context tiers: <=100K at $0.10 in / $0.50 out / $0.125 cache write / $0.01 cache read, and >100K at $0.50 / $2.50 / $0.625 / $0.05. Only the <=100K tier is used here, so a single request above 100K tokens is under-priced. Runware lists the same $0.10 input rate on runware.ai/pricing; the id resolves via api.runware.ai/v1/chat/completions and api.runware.ai/v1/messages',
  },
  'deepseek-v4-1-flash': {
    input: 0.15,
    output: 0.6,
    cached: 0.01,
    source: 'https://llmgateway.io/providers/runware',
    confidence: 'aggregator',
    retrievedAt: '2026-10-12',
    note: 'runware publishes no schema for this slug; the input rate matches runware.ai/pricing',
  },
  'deepseek-v4-flash': {
    input: 0.076,
    output: 0.153,
    cached: 0.014,
    source: 'https://llmgateway.io/providers/runware',
    confidence: 'aggregator',
    retrievedAt: '2026-10-12',
    note: 'runware publishes no schema for this slug; deepseek retire this id and serve it at the V4.1 Flash price',
    retired: true,
  },
};

/** Tokens of one cell, split by the four classes a cache-aware provider bills separately. */
export type UsageTokens = {
  /** Uncached input. */
  input: number;
  /** Input written to the prompt cache. */
  cacheCreation: number;
  /** Input read from the prompt cache. */
  cacheRead: number;
  output: number;
};

/**
 * USD for one cell's usage, priced per token class:
 *
 *   input x rate.input + cacheCreation x rate.cacheWrite + cacheRead x rate.cached + output x rate.output
 *
 * A class with zero tokens needs no rate. A class with tokens and no published rate makes the whole cost
 * undefined: a cache read is never silently billed at the input rate, and a cache write never at zero. Returns
 * undefined as well when the model has no rate at all, so "not priced" and "$0" stay distinct.
 */
export function costOfUsage(model: string, usage: UsageTokens): number | undefined {
  const rate = RATES[model];
  if (!rate) return undefined;
  if (usage.cacheCreation > 0 && rate.cacheWrite === undefined) return undefined;
  if (usage.cacheRead > 0 && rate.cached === undefined) return undefined;
  return (
    perMillion(usage.input, rate.input) +
    perMillion(usage.cacheCreation, rate.cacheWrite ?? 0) +
    perMillion(usage.cacheRead, rate.cached ?? 0) +
    perMillion(usage.output, rate.output)
  );
}

/** USD cost of one run on a route without a cache split, or undefined when the model has no published rate. */
export function costOf(
  model: string,
  promptTokens: number,
  completionTokens: number,
): number | undefined {
  return costOfUsage(model, {
    input: promptTokens,
    cacheCreation: 0,
    cacheRead: 0,
    output: completionTokens,
  });
}

function perMillion(tokens: number, usdPerMillion: number): number {
  return (tokens / 1_000_000) * usdPerMillion;
}

/**
 * True when the provider has withdrawn the model id, so its cells are history rather than current
 * measurements. The flag lives on the rate (`RATES`), which is the one place a model's status is
 * already described.
 */
export function isRetiredModel(model: string): boolean {
  return RATES[model]?.retired === true;
}

/** Two decimals reads better than six for per-run amounts; more precision is noise at this size. */
export function formatUsd(amount: number): string {
  return `$${amount < 0.01 ? amount.toFixed(4) : amount.toFixed(2)}`;
}
