/**
 * Provider configuration for recursive-skill-improvement.
 *
 * Providers are chosen explicitly (never guessed from the model name):
 *
 *   - `openai-compatible`    — any OpenAI-compatible `/chat/completions` endpoint: OpenAI, Azure OpenAI,
 *                              Google models behind a gateway, a local server, ...
 *   - `anthropic-compatible` — an endpoint speaking the Anthropic Messages shape (`/messages`). This is the
 *                              only route where prompt caching (`cache_control`) takes effect; the
 *                              OpenAI-compatible route silently ignores it.
 *   - `copilot`              — GitHub Copilot, via the optional `@github/copilot-sdk`.
 *
 * Precedence (first match wins): explicit per-call overrides → `SKILL_TESTER_*` environment
 * variables → generic `OPENAI_*` variables → documented defaults.
 *
 * No model is pinned: the model is whatever the caller passes.
 */

export type Provider = 'openai-compatible' | 'anthropic-compatible' | 'copilot' | 'claude-code';

export type LlmConfig = {
  provider: Provider;
  /** Base URL for the `openai` provider (ignored by `copilot`). */
  baseUrl: string;
  /** API key for the `openai` provider (may be empty for local servers). */
  apiKey: string;
  model: string;
};

export type LlmConfigOverrides = {
  provider?: Provider;
  baseUrl?: string;
  apiKey?: string;
};

export const DEFAULT_OPENAI_BASE_URL = 'https://api.openai.com/v1';

/** Runware serves the Anthropic Messages shape at the same `/v1` root as its OpenAI-compatible route. */
export const DEFAULT_ANTHROPIC_BASE_URL = 'https://api.runware.ai/v1';

/** Aliases accepted for each provider, so `--provider openai-compatible` works too. */
const PROVIDER_ALIASES: Record<string, Provider> = {
  'openai-compatible': 'openai-compatible',
  openai: 'openai-compatible',
  compatible: 'openai-compatible',
  'anthropic-compatible': 'anthropic-compatible',
  anthropic: 'anthropic-compatible',
  messages: 'anthropic-compatible',
  copilot: 'copilot',
  'github-copilot': 'copilot',
  'claude-code': 'claude-code',
  claude: 'claude-code',
};

const PROVIDER_ALIAS_LIST =
  '"openai-compatible" (any OpenAI-compatible endpoint), "anthropic-compatible" (Messages shape, with prompt caching), "copilot" or "claude-code"';

function firstDefined(...values: (string | undefined)[]): string | undefined {
  return values.find(value => typeof value === 'string' && value.length > 0);
}

export function resolveProvider(overrides: LlmConfigOverrides = {}): Provider {
  const raw =
    firstDefined(overrides.provider, process.env.SKILL_TESTER_PROVIDER) ?? 'openai-compatible';
  const provider = PROVIDER_ALIASES[raw.toLowerCase()];
  if (!provider) {
    throw new Error(`Unknown provider "${raw}". Expected ${PROVIDER_ALIAS_LIST}.`);
  }
  return provider;
}

/**
 * Resolve the provider, endpoint and credential to use for a given model.
 * The model name is passed through untouched — no vendor-specific defaults are derived from it.
 */
export function resolveLlmConfig(model: string, overrides: LlmConfigOverrides = {}): LlmConfig {
  const provider = resolveProvider(overrides);
  // The Messages route has its own endpoint variable: `OPENAI_BASE_URL` points at the OpenAI-compatible
  // endpoint and must never be sent to the Anthropic shape by accident.
  const baseUrl =
    provider === 'anthropic-compatible'
      ? firstDefined(
          overrides.baseUrl,
          process.env.SKILL_TESTER_ANTHROPIC_BASE_URL,
          DEFAULT_ANTHROPIC_BASE_URL,
        )!
      : firstDefined(
          overrides.baseUrl,
          process.env.SKILL_TESTER_BASE_URL,
          process.env.OPENAI_BASE_URL,
          DEFAULT_OPENAI_BASE_URL,
        )!;

  const apiKey = firstDefined(
    overrides.apiKey,
    process.env.SKILL_TESTER_API_KEY,
    process.env.OPENAI_API_KEY,
    '',
  )!;

  return {
    provider,
    baseUrl: baseUrl.replace(/\/+$/, ''),
    apiKey,
    model,
  };
}

/** Where the credential for the `openai` provider is expected to come from (for messages/docs). */
export function describeOpenAiCredentialSource(): string {
  return 'SKILL_TESTER_API_KEY or OPENAI_API_KEY';
}
