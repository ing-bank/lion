import { expect, fixture } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import '@lion/ui/define/lion-input-tel.js';
import { PhoneUtilManager } from '@lion/ui/input-tel.js';
import { getLocalizeManager, LocalizeManager } from '@lion/ui/localize-no-side-effects.js';
import { loadInputTelMessagesNoSideEffects } from '@lion/ui/validate-messages-no-side-effects.js';

/**
 * @typedef {import('@lion/ui/input-tel.js').LionInputTel} LionInputTel
 * @typedef {import('@lion/ui/form-core.js').LionValidationFeedback} LionValidationFeedback
 */

/**
 * @param {string} modelValue
 * @returns {Promise<LionInputTel>}
 */
function createTelInput(modelValue) {
  return /** @type {Promise<LionInputTel>} */ (
    fixture(html`
      <lion-input-tel
        label="Phone"
        .allowedRegions="${['NL']}"
        .modelValue="${modelValue}"
        submitted
      ></lion-input-tel>
    `)
  );
}

/**
 * @param {import('lit').LitElement} el
 */
async function updatesSettled(el) {
  // eslint-disable-next-line no-await-in-loop
  while (!(await el.updateComplete));
}

/**
 * @param {LionInputTel} el
 * @returns {Promise<string>}
 */
async function getFeedbackMessage(el) {
  await PhoneUtilManager.loadComplete;
  await updatesSettled(el);
  await el.validateComplete;
  await updatesSettled(el);
  await el.feedbackComplete;
  const feedbackEl = /** @type {LionValidationFeedback} */ (el.querySelector('[slot="feedback"]'));
  await feedbackEl.localizeNamespacesLoaded;
  await updatesSettled(feedbackEl);
  return feedbackEl.shadowRoot?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

describe('loadInputTelMessagesNoSideEffects', () => {
  const localizeManager = getLocalizeManager();
  const initialLocale = localizeManager.locale;

  afterEach(async () => {
    localizeManager.locale = initialLocale;
    await localizeManager.loadingComplete;
  });

  it('provides a localized validation message for a too-short phone number once loaded', async () => {
    const el = await createTelInput('+316123');
    expect(await getFeedbackMessage(el)).to.equal(
      'Error, Please configure an error message for "PhoneNumber" by overriding "static async getMessage()"',
    );

    loadInputTelMessagesNoSideEffects({ localize: localizeManager });
    await el.validate();
    expect(el.validationStates.error.PhoneNumber).to.equal('too-short');
    expect(await getFeedbackMessage(el)).to.equal('Error, Please enter a valid Phone number');
  });

  /** @type {Array<[string, string, string]>} */
  const invalidCases = [
    ['+31612345678901', 'too-long', 'a too-long phone number'],
    ['+32612345678', 'invalid-country-code', 'a disallowed country code'],
    ['foo', 'unknown', 'an unparseable (unknown) phone number'],
  ];

  invalidCases.forEach(([modelValue, expectedOutcome, description]) => {
    it(`provides a validation message for ${description}`, async () => {
      loadInputTelMessagesNoSideEffects({ localize: localizeManager });
      const el = await createTelInput(modelValue);
      expect(await getFeedbackMessage(el)).to.equal('Error, Please enter a valid Phone number');
      expect(el.validationStates.error.PhoneNumber).to.equal(expectedOutcome);
    });
  });

  it('clears the feedback message when the phone number becomes valid', async () => {
    loadInputTelMessagesNoSideEffects({ localize: localizeManager });
    const el = await createTelInput('+316123');
    expect(await getFeedbackMessage(el)).to.equal('Error, Please enter a valid Phone number');

    el.modelValue = '+31612345678';
    expect(await getFeedbackMessage(el)).to.equal('');
    expect(el.validationStates.error.PhoneNumber).to.be.undefined;
  });

  it('updates the feedback message when the locale changes', async () => {
    loadInputTelMessagesNoSideEffects({ localize: localizeManager });
    const el = await createTelInput('+316123');
    expect(await getFeedbackMessage(el)).to.equal('Error, Please enter a valid Phone number');

    localizeManager.locale = 'de-DE';
    await localizeManager.loadingComplete;
    expect(await getFeedbackMessage(el)).to.equal(
      'Fehler, Geben Sie ein gültige Telefonnummer ein.',
    );
  });

  it('ignores subsequent calls once phone messages have been loaded', async () => {
    loadInputTelMessagesNoSideEffects({ localize: localizeManager });
    const secondaryLocalize = new LocalizeManager();
    try {
      loadInputTelMessagesNoSideEffects({ localize: secondaryLocalize });

      const el = await createTelInput('+316123');
      expect(await getFeedbackMessage(el)).to.equal('Error, Please enter a valid Phone number');
    } finally {
      secondaryLocalize.teardown();
    }
  });
});
