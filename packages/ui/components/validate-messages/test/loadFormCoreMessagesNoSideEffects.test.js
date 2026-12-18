import { expect, fixture } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import '@lion/ui/define/lion-input.js';
import {
  EqualsLength,
  IsDate,
  IsDateDisabled,
  IsEmail,
  IsNumber,
  MaxDate,
  MaxLength,
  MaxNumber,
  MinMaxDate,
  MinMaxLength,
  MinMaxNumber,
  MinNumber,
  Pattern,
} from '@lion/ui/form-core.js';
import { getLocalizeManager, LocalizeManager } from '@lion/ui/localize-no-side-effects.js';
import { loadFormCoreMessagesNoSideEffects } from '@lion/ui/validate-messages-no-side-effects.js';

/**
 * @typedef {import('@lion/ui/input.js').LionInput} LionInput
 * @typedef {import('@lion/ui/form-core.js').LionValidationFeedback} LionValidationFeedback
 * @typedef {import('@lion/ui/form-core.js').Validator} Validator
 */

/**
 * @param {{ label: string, validators: Validator[], modelValue: unknown }} opts
 * @returns {Promise<LionInput>}
 */
async function createValidatedInput({ label, validators, modelValue }) {
  const el = /** @type {LionInput} */ (
    await fixture(html`
      <lion-input
        label="${label}"
        .validators="${validators}"
        .modelValue="${modelValue}"
      ></lion-input>
    `)
  );
  el.submitted = true;
  return el;
}

/**
 * @param {import('lit').LitElement} el
 */
async function updatesSettled(el) {
  // eslint-disable-next-line no-await-in-loop
  while (!(await el.updateComplete));
}

/**
 * @param {LionInput} el
 * @returns {Promise<string>}
 */
async function getFeedbackMessage(el) {
  await updatesSettled(el);
  await el.validateComplete;
  await updatesSettled(el);
  await el.feedbackComplete;
  const feedbackEl = /** @type {LionValidationFeedback} */ (el.querySelector('[slot="feedback"]'));
  await feedbackEl.localizeNamespacesLoaded;
  await updatesSettled(feedbackEl);
  return feedbackEl.shadowRoot?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

describe('loadFormCoreMessagesNoSideEffects', () => {
  const localizeManager = getLocalizeManager();
  const initialLocale = localizeManager.locale;

  afterEach(async () => {
    localizeManager.locale = initialLocale;
    await localizeManager.loadingComplete;
  });

  it('provides a localized validation message once form-core messages are loaded', async () => {
    const el = await createValidatedInput({
      label: 'Code',
      validators: [new EqualsLength(5)],
      modelValue: 'abc',
    });

    expect(await getFeedbackMessage(el)).to.equal(
      'Error, Please configure an error message for "EqualsLength" by overriding "static async getMessage()"',
    );

    loadFormCoreMessagesNoSideEffects({ localize: localizeManager });
    await el.validate();
    expect(el.validationStates.error.EqualsLength).to.be.true;
    expect(await getFeedbackMessage(el)).to.equal(
      'Error, Please enter a correct Code of exactly 5 characters.',
    );
  });

  /**
   * @type {Array<{
   *   validatorName: string,
   *   label: string,
   *   createValidator: () => Validator,
   *   invalidValue: unknown,
   *   validValue: unknown,
   *   expectedMessage: string,
   * }>}
   */
  const validatorCases = [
    {
      validatorName: 'EqualsLength',
      label: 'Code',
      createValidator: () => new EqualsLength(5),
      invalidValue: 'abc',
      validValue: 'abcde',
      expectedMessage: 'Error, Please enter a correct Code of exactly 5 characters.',
    },
    {
      validatorName: 'MaxLength',
      label: 'Code',
      createValidator: () => new MaxLength(5),
      invalidValue: 'abcdef',
      validValue: 'abc',
      expectedMessage: 'Error, Please enter a correct Code (up to 5 characters).',
    },
    {
      validatorName: 'MinMaxLength',
      label: 'Code',
      createValidator: () => new MinMaxLength({ min: 3, max: 5 }),
      invalidValue: 'ab',
      validValue: 'abcd',
      expectedMessage: 'Error, Please enter a correct Code (between 3 and 5 characters).',
    },
    {
      validatorName: 'Pattern',
      label: 'Code',
      createValidator: () => new Pattern(/^[A-Z]+$/),
      invalidValue: '123',
      validValue: 'ABC',
      expectedMessage: 'Error, Please enter a valid Code',
    },
    {
      validatorName: 'IsEmail',
      label: 'Email',
      createValidator: () => new IsEmail(),
      invalidValue: 'invalid-email',
      validValue: 'name@example.com',
      expectedMessage: 'Error, Please enter a valid Email in the format "name@example.com".',
    },
    {
      validatorName: 'IsNumber',
      label: 'Age',
      createValidator: () => new IsNumber(),
      invalidValue: 'abc',
      validValue: 42,
      expectedMessage: 'Error, Please enter a valid Age.',
    },
    {
      validatorName: 'MinNumber',
      label: 'Age',
      createValidator: () => new MinNumber(10),
      invalidValue: 5,
      validValue: 12,
      expectedMessage: 'Error, Please enter a(n) Age higher than or equal to 10.',
    },
    {
      validatorName: 'MaxNumber',
      label: 'Age',
      createValidator: () => new MaxNumber(10),
      invalidValue: 15,
      validValue: 8,
      expectedMessage: 'Error, Please enter a(n) Age lower than or equal to 10.',
    },
    {
      validatorName: 'MinMaxNumber',
      label: 'Age',
      createValidator: () => new MinMaxNumber({ min: 5, max: 10 }),
      invalidValue: 2,
      validValue: 7,
      expectedMessage: 'Error, Please enter a(n) Age between 5 and 10.',
    },
    {
      validatorName: 'IsDate',
      label: 'Date',
      createValidator: () => new IsDate(),
      invalidValue: 'not-a-date',
      validValue: new Date(2024, 0, 15),
      expectedMessage: 'Error, Please enter a valid date (DD/MM/YYYY).',
    },
    {
      validatorName: 'MaxDate',
      label: 'Date',
      createValidator: () => new MaxDate(new Date(2024, 0, 29)),
      invalidValue: new Date(2024, 1, 1),
      validValue: new Date(2024, 0, 15),
      expectedMessage: 'Error, Please enter a(n) Date before or equal to 29/01/2024.',
    },
    {
      validatorName: 'MinMaxDate',
      label: 'Date',
      createValidator: () =>
        new MinMaxDate({ min: new Date(2024, 0, 1), max: new Date(2024, 0, 31) }),
      invalidValue: new Date(2024, 1, 15),
      validValue: new Date(2024, 0, 15),
      expectedMessage: 'Error, Please enter a Date between 01/01/2024 and 31/01/2024.',
    },
    {
      validatorName: 'IsDateDisabled',
      label: 'Date',
      createValidator: () =>
        new IsDateDisabled(/** @param {Date} date */ date => date.getDay() === 0),
      invalidValue: new Date(2024, 0, 28),
      validValue: new Date(2024, 0, 29),
      expectedMessage: 'Error, This date is unavailable, please choose another one.',
    },
  ];

  validatorCases.forEach(
    ({ validatorName, label, createValidator, invalidValue, validValue, expectedMessage }) => {
      it(`provides and clears feedback message for ${validatorName}`, async () => {
        loadFormCoreMessagesNoSideEffects({ localize: localizeManager });
        const el = await createValidatedInput({
          label,
          validators: [createValidator()],
          modelValue: invalidValue,
        });

        expect(await getFeedbackMessage(el)).to.equal(expectedMessage);
        expect(el.validationStates.error[validatorName]).to.be.true;

        el.modelValue = validValue;
        expect(await getFeedbackMessage(el)).to.equal('');
        expect(el.validationStates.error[validatorName]).to.be.undefined;
      });
    },
  );

  it('updates the feedback message when the locale changes', async () => {
    loadFormCoreMessagesNoSideEffects({ localize: localizeManager });
    const el = await createValidatedInput({
      label: 'Code',
      validators: [new MaxLength(5)],
      modelValue: 'abcdef',
    });

    expect(await getFeedbackMessage(el)).to.equal(
      'Error, Please enter a correct Code (up to 5 characters).',
    );

    localizeManager.locale = 'de-DE';
    await localizeManager.loadingComplete;
    expect(await getFeedbackMessage(el)).to.equal('Fehler, Du kannst maximal 5 Zeichen eingeben.');
  });

  it('ignores subsequent calls once form-core messages have been loaded', async () => {
    loadFormCoreMessagesNoSideEffects({ localize: localizeManager });
    const secondaryLocalize = new LocalizeManager();
    try {
      secondaryLocalize.addData(localizeManager.locale, 'lion-validate', {
        error: {
          IsEmail: 'Secondary email message',
        },
      });
      loadFormCoreMessagesNoSideEffects({ localize: secondaryLocalize });

      const el = await createValidatedInput({
        label: 'Email',
        validators: [new IsEmail()],
        modelValue: 'invalid-email',
      });
      expect(await getFeedbackMessage(el)).to.equal(
        'Error, Please enter a valid Email in the format "name@example.com".',
      );
    } finally {
      secondaryLocalize.teardown();
    }
  });
});
