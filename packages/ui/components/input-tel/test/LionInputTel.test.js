import { expect } from '@open-wc/testing';
import { runInputTelSuite } from '@lion/ui/test-suites/input-tel.js';
import { LionInputTel } from '@lion/ui/input-tel.js';
import { localizeNamespaceLoader } from '../src/localizeNamespaceLoader.js';

runInputTelSuite();
runInputTelSuite({ classes: { host: LionInputTel }, hasParentheses: true });

describe('lion-input-tel localizeNamespaceLoader', () => {
  const supportedLocales = [
    'bg-BG',
    'bg',
    'cs-CZ',
    'cs',
    'de-DE',
    'de',
    'en-AU',
    'en-GB',
    'en-US',
    'en-PH',
    'en',
    'es-ES',
    'es',
    'fr-FR',
    'fr-BE',
    'fr',
    'hu-HU',
    'hu',
    'it-IT',
    'it',
    'nl-BE',
    'nl-NL',
    'nl',
    'pl-PL',
    'pl',
    'ro-RO',
    'ro',
    'ru-RU',
    'ru',
    'sk-SK',
    'sk',
    'uk-UA',
    'uk',
    'zh-CN',
    'zh',
    'xx-XX', // falls back to English
  ];

  const expectedKeys = /** @type {const} */ ([
    'allCountries',
    'phoneNumber',
    'selectCountry',
    'suggestedCountries',
  ]);

  for (const locale of supportedLocales) {
    it(`provides the country and phone labels for "${locale}"`, async () => {
      const { default: namespace } = await localizeNamespaceLoader(locale);
      for (const key of expectedKeys) {
        expect(namespace[key], key).to.be.a('string').that.is.not.empty;
      }
    });
  }

  it('falls back to English for an unknown locale', async () => {
    const { default: fallback } = await localizeNamespaceLoader('xx-XX');
    const { default: english } = await localizeNamespaceLoader('en');
    expect(fallback).to.deep.equal(english);
  });
});
