/* eslint-disable no-unused-vars, no-param-reassign */
import { expect, fixture } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import sinon from 'sinon';
import '@lion/ui/define/lion-validation-feedback.js';
import { AlwaysInvalid, AlwaysValid } from '@lion/ui/form-core-test-helpers.js';

/**
 * @typedef {import('../../src/validate/LionValidationFeedback.js').LionValidationFeedback} LionValidationFeedback
 */

describe('lion-validation-feedback', () => {
  it('renders a validation message', async () => {
    const el = /** @type {LionValidationFeedback} */ (
      await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
    );
    expect(el.shadowRoot?.textContent).to.not.include('hello');
    el.feedbackData = [{ message: 'hello', type: 'error', validator: new AlwaysInvalid() }];
    await el.updateComplete;
    expect(el.shadowRoot?.textContent).to.include('hello');
  });

  it('renders the validation type attribute', async () => {
    const el = /** @type {LionValidationFeedback} */ (
      await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
    );
    el.feedbackData = [{ message: 'hello', type: 'error', validator: new AlwaysInvalid() }];
    await el.updateComplete;
    expect(el.getAttribute('type')).to.equal('error');

    el.feedbackData = [{ message: 'hello', type: 'warning', validator: new AlwaysInvalid() }];
    await el.updateComplete;
    expect(el.getAttribute('type')).to.equal('warning');
  });

  it('does not clear error messages', async () => {
    const el = /** @type {LionValidationFeedback} */ (
      await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
    );

    const clock = sinon.useFakeTimers();

    el.feedbackData = [{ message: 'hello', type: 'success', validator: new AlwaysValid() }];
    await el.updateComplete;
    expect(el.getAttribute('type')).to.equal('success');

    el.feedbackData = [{ message: 'hello', type: 'error', validator: new AlwaysInvalid() }];
    await el.updateComplete;
    clock.tick(3100);
    expect(el.getAttribute('type')).to.equal('error');

    clock.restore();
  });

  it('shares to the user the type of validation feedback', async () => {
    const el = /** @type {LionValidationFeedback} */ (
      await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
    );

    el.feedbackData = [{ message: 'hello', type: 'error', validator: new AlwaysInvalid() }];
    await el.updateComplete;

    const validationFeedbackType = el.shadowRoot?.querySelector('.validation-feedback__type');
    expect(validationFeedbackType?.textContent?.trim()).to.equal('Error,');

    el.feedbackData = [{ message: 'hello', type: 'info', validator: new AlwaysInvalid() }];
    await el.updateComplete;

    expect(validationFeedbackType?.textContent?.trim()).to.equal('Info,');
  });

  it('it does not share the type if there is no message', async () => {
    const el = /** @type {LionValidationFeedback} */ (
      await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
    );

    el.feedbackData = [{ message: '', type: 'error', validator: new AlwaysInvalid() }];
    await el.updateComplete;

    const validationFeedbackType = el.shadowRoot?.querySelector('.validation-feedback__type');
    expect(validationFeedbackType?.textContent?.trim()).to.not.equal('Error');
  });

  describe('screenReaderMessage', () => {
    const message = 'Please use alphanumeric characters only (do not use !@##$%^%&*())';
    const screenReaderMessage = 'Please use alphanumeric characters only';

    it('shows the message visually but hides it from screen readers', async () => {
      const el = /** @type {LionValidationFeedback} */ (
        await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
      );
      el.feedbackData = [
        { message, screenReaderMessage, type: 'error', validator: new AlwaysInvalid() },
      ];
      await el.updateComplete;

      const visible = el.shadowRoot?.querySelector('.validation-feedback__message');
      expect(visible?.getAttribute('aria-hidden')).to.equal('true');
      expect(visible?.textContent?.trim()).to.equal(message);
    });

    it('renders screenReaderMessage visually hidden for screen readers', async () => {
      const el = /** @type {LionValidationFeedback} */ (
        await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
      );
      el.feedbackData = [
        { message, screenReaderMessage, type: 'error', validator: new AlwaysInvalid() },
      ];
      await el.updateComplete;

      const alt = /** @type {HTMLElement} */ (
        el.shadowRoot?.querySelector('.validation-feedback__screen-reader-message')
      );
      expect(alt.textContent?.trim()).to.equal(screenReaderMessage);
      expect(alt.closest('[aria-hidden]')).to.be.null;
      expect(getComputedStyle(alt).position).to.equal('absolute');
      expect(alt.getBoundingClientRect().width).to.be.at.most(1);
    });

    it('does not hide the message when no screenReaderMessage is given', async () => {
      const el = /** @type {LionValidationFeedback} */ (
        await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
      );
      el.feedbackData = [{ message, type: 'error', validator: new AlwaysInvalid() }];
      await el.updateComplete;

      expect(el.shadowRoot?.querySelector('[aria-hidden]')).to.be.null;
      expect(el.shadowRoot?.querySelector('.validation-feedback__screen-reader-message')).to.be
        .null;
      expect(el.shadowRoot?.textContent).to.include(message);
    });
  });

  describe('accessibility', () => {
    it('passes a11y audit with an screenReaderMessage', async () => {
      const el = /** @type {LionValidationFeedback} */ (
        await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
      );
      el.feedbackData = [
        {
          message: 'hello (details)',
          screenReaderMessage: 'hello',
          type: 'error',
          validator: new AlwaysInvalid(),
        },
      ];
      await el.updateComplete;
      await expect(el).to.be.accessible();
    });

    it('passes a11y audit when with a message', async () => {
      const el = /** @type {LionValidationFeedback} */ (
        await fixture(html`<lion-validation-feedback></lion-validation-feedback>`)
      );
      el.feedbackData = [{ message: 'hello', type: 'error', validator: new AlwaysInvalid() }];
      await el.updateComplete;
      await expect(el).to.be.accessible();
    });
  });
});
