/**
 * mdjs for the Lion portal: everything from @mdjs/core, plus the portal's setup for it.
 *
 * `export *` keeps the whole @mdjs/core surface available to a portal built on this layer, not a
 * hand-picked subset; anything a portal needs from mdjs should be imported from here.
 */
export * from '@mdjs/core';

export const DEFAULT_SIMULATION_LANGUAGES = [
  { key: 'de-DE', name: 'German' },
  { key: 'en-GB', name: 'English (United Kingdom)' },
  { key: 'en-US', name: 'English (United States)' },
  { key: 'nl-NL', name: 'Dutch' },
];

/**
 * The setup config for mdjsSetupCode.
 *
 * The portal is published under a prefix ('/' for production, '/next-preview/<branch>' for a
 * branch preview), so the simulator url is joined onto `base` in a way that is correct for both
 * with and without a trailing slash.
 *
 * @param {object} [options]
 * @param {string} [options.base='/'] the public base url of the built site
 * @param {Array<{ key: string, name: string }>} [options.languages] the simulator's languages
 * @returns {{ simulationSettings: { simulatorUrl: string, languages: Array<{ key: string, name: string }> } }}
 */
export function createMdjsSetupConfig({
  base = '/',
  languages = DEFAULT_SIMULATION_LANGUAGES,
} = {}) {
  return {
    simulationSettings: {
      simulatorUrl: `${base.replace(/\/$/, '')}/simulator`,
      languages,
    },
  };
}
