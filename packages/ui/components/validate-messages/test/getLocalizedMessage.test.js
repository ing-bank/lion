import { expect, fixture, html } from '@open-wc/testing';
import { Required } from '@lion/ui/form-core.js';
import { getLocalizeManager } from '@lion/ui/localize-no-side-effects.js';
import { loadDefaultFeedbackMessages } from '@lion/ui/validate-messages.js';
import '@lion/ui/define/lion-input.js';

/** @typedef {import('@lion/ui/input.js').LionInput} LionInput */

const locales = [
  'bg-BG',
  'cs-CZ',
  'de-DE',
  'en-AU',
  'en-GB',
  'en-US',
  'en-PH',
  'es-ES',
  'fr-FR',
  'fr-BE',
  'hu-HU',
  'it-IT',
  'nl-BE',
  'nl-NL',
  'pl-PL',
  'ro-RO',
  'ru-RU',
  'sk-SK',
  'tr-TR',
  'uk-UA',
  'zh-CN',
];

describe('getLocalizedMessage locale switching', () => {
  const localizeManager = getLocalizeManager();
  let originalLocale = 'en-GB';

  beforeEach(() => {
    originalLocale = localizeManager.locale;
  });

  afterEach(async () => {
    localizeManager.locale = originalLocale;
    await localizeManager.loadingComplete;
  });

  it('loads validation messages for all supported locales and falls back to English for unknown locales', async () => {
    loadDefaultFeedbackMessages();
    const el = /** @type {LionInput} */ (
      await fixture(html` <lion-input label="Name" .validators=${[new Required()]}></lion-input> `)
    );
    el.submitted = true;
    await el.feedbackComplete;

    const feedbackEl = /** @type {import('lit').LitElement | null} */ (
      el.querySelector('[slot="feedback"]')
    );
    const feedbackText = async () => {
      await el.feedbackComplete;
      await feedbackEl?.updateComplete;
      return feedbackEl?.shadowRoot?.textContent?.trim() ?? '';
    };

    localizeManager.locale = 'en-GB';
    await localizeManager.loadingComplete;
    const englishMessage = await feedbackText();
    expect(englishMessage).to.include('Please enter a(n) Name.');

    for (const locale of locales) {
      localizeManager.locale = locale;
      // eslint-disable-next-line no-await-in-loop
      await localizeManager.loadingComplete;
      // eslint-disable-next-line no-await-in-loop
      expect(await feedbackText(), locale).to.be.a('string').that.is.not.empty;
    }

    localizeManager.locale = 'xx-XX';
    await localizeManager.loadingComplete;
    expect(await feedbackText()).to.equal(englishMessage);
  });
});
