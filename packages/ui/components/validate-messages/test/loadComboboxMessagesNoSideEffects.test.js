import { expect, fixture } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import { html } from 'lit/static-html.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
import { getLocalizeManager, LocalizeManager } from '@lion/ui/localize-no-side-effects.js';
import { loadComboboxMessagesNoSideEffects } from '@lion/ui/validate-messages-no-side-effects.js';

/**
 * @typedef {import('@lion/ui/combobox.js').LionCombobox} LionCombobox
 * @typedef {import('@lion/ui/form-core.js').LionValidationFeedback} LionValidationFeedback
 */

/**
 * @returns {Promise<LionCombobox>}
 */
async function createCombobox() {
  const el = /** @type {LionCombobox} */ (
    await fixture(html`
      <lion-combobox label="Fruit">
        <lion-option .choiceValue="${'Apple'}">Apple</lion-option>
        <lion-option .choiceValue="${'Orange'}">Orange</lion-option>
      </lion-combobox>
    `)
  );
  await el.registrationComplete;
  el.submitted = true;
  return el;
}

/**
 * @param {LionCombobox} el
 * @param {string} text
 */
async function typeIntoCombobox(el, text) {
  const inputEl = /** @type {HTMLInputElement} */ (el.querySelector('input'));
  inputEl.value = '';
  inputEl.focus();
  await sendKeys({ type: text });
}

/**
 * @param {import('lit').LitElement} el
 */
async function updatesSettled(el) {
  // eslint-disable-next-line no-await-in-loop
  while (!(await el.updateComplete));
}

/**
 * @param {LionCombobox} el
 * @returns {Promise<string>}
 */
async function getFeedbackMessage(el) {
  await el.registrationComplete;
  await updatesSettled(el);
  await el.validateComplete;
  await updatesSettled(el);
  await el.feedbackComplete;
  const feedbackEl = /** @type {LionValidationFeedback} */ (el.querySelector('[slot="feedback"]'));
  await feedbackEl.localizeNamespacesLoaded;
  await updatesSettled(feedbackEl);
  return feedbackEl.shadowRoot?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

describe('loadComboboxMessagesNoSideEffects', () => {
  const localizeManager = getLocalizeManager();
  const initialLocale = localizeManager.locale;

  afterEach(async () => {
    localizeManager.locale = initialLocale;
    await localizeManager.loadingComplete;
  });

  it('provides a localized validation message for MatchesOption once loaded', async () => {
    const el = await createCombobox();
    await typeIntoCombobox(el, 'Banana');

    expect(await getFeedbackMessage(el)).to.equal(
      'Error, Please configure an error message for "MatchesOption" by overriding "static async getMessage()"',
    );

    loadComboboxMessagesNoSideEffects({ localize: localizeManager });
    await el.validate();
    expect(el.validationStates.error.MatchesOption).to.be.true;
    expect(await getFeedbackMessage(el)).to.equal(
      'Error, No matching results. Please try a different keyword or category.',
    );
  });

  it('clears the feedback message when the value matches an option', async () => {
    loadComboboxMessagesNoSideEffects({ localize: localizeManager });
    const el = await createCombobox();
    await typeIntoCombobox(el, 'Banana');

    expect(await getFeedbackMessage(el)).to.equal(
      'Error, No matching results. Please try a different keyword or category.',
    );

    el.modelValue = 'Apple';
    expect(await getFeedbackMessage(el)).to.equal('');
    expect(el.validationStates.error.MatchesOption).to.be.undefined;
  });

  it('updates the feedback message when the locale changes', async () => {
    loadComboboxMessagesNoSideEffects({ localize: localizeManager });
    const el = await createCombobox();
    await typeIntoCombobox(el, 'Banana');

    expect(await getFeedbackMessage(el)).to.equal(
      'Error, No matching results. Please try a different keyword or category.',
    );

    localizeManager.locale = 'de-DE';
    await localizeManager.loadingComplete;
    expect(await getFeedbackMessage(el)).to.equal(
      'Fehler, Keine übereinstimmenden Ergebnisse. Bitte versuchen Sie es mit einem anderen Schlüsselbegriff oder einer anderen Kategorie.',
    );
  });

  it('ignores subsequent calls once combobox messages have been loaded', async () => {
    loadComboboxMessagesNoSideEffects({ localize: localizeManager });
    const secondaryLocalize = new LocalizeManager();
    try {
      secondaryLocalize.addData(localizeManager.locale, 'lion-validate', {
        error: {
          MatchesOption: 'Secondary combobox message',
        },
      });
      loadComboboxMessagesNoSideEffects({ localize: secondaryLocalize });

      const el = await createCombobox();
      await typeIntoCombobox(el, 'Banana');
      expect(await getFeedbackMessage(el)).to.equal(
        'Error, No matching results. Please try a different keyword or category.',
      );
    } finally {
      secondaryLocalize.teardown();
    }
  });
});
