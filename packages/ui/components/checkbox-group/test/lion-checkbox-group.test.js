import { localizeTearDown } from '@lion/ui/localize-test-helpers.js';
import { expect, fixture as _fixture } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import sinon from 'sinon';
import { Required } from '@lion/ui/form-core.js';
import '@lion/ui/define/lion-checkbox.js';
import '@lion/ui/define/lion-checkbox-group.js';

/**
 * @typedef {import('../src/LionCheckboxGroup.js').LionCheckboxGroup} LionCheckboxGroup
 * @typedef {import('lit').TemplateResult} TemplateResult
 */

const fixture = /** @type {(arg: TemplateResult) => Promise<LionCheckboxGroup>} */ _fixture;
beforeEach(() => {
  localizeTearDown();
});
describe('<lion-checkbox-group>', () => {
  describe('resetGroup', () => {
    // TODO move to FormGroupMixin test suite and let CheckboxGroup make use of them
    it('restores default values of arrays if changes were made', async () => {
      const el = await fixture(html`
        <lion-checkbox-group name="scientists[]" label="Favorite scientists">
          <lion-checkbox label="Archimedes" .choiceValue=${'Archimedes'}></lion-checkbox>
          <lion-checkbox label="Francis Bacon" .choiceValue=${'Francis Bacon'}></lion-checkbox>
          <lion-checkbox
            label="Marie Curie"
            .modelValue=${{
              value: 'Marie Curie',
              checked: false,
            }}
          ></lion-checkbox>
        </lion-checkbox-group>
      `);
      el.formElements[0].checked = true;
      expect(el.modelValue).to.deep.equal(['Archimedes']);
      el.resetGroup();
      expect(el.modelValue).to.deep.equal([]);
    });
    it('restores default values of arrays if changes were made', async () => {
      const el = await fixture(html`
        <lion-checkbox-group name="scientists[]" label="Favorite scientists">
          <lion-checkbox label="Archimedes" .choiceValue=${'Archimedes'}></lion-checkbox>
          <lion-checkbox
            label="Francis Bacon"
            .modelValue=${{
              value: 'Francis Bacon',
              checked: true,
            }}
          ></lion-checkbox>
          <lion-checkbox label="Marie Curie" .choiceValue=${'Marie Curie'}></lion-checkbox>
        </lion-checkbox-group>
      `);
      el.formElements[0].checked = true;
      expect(el.modelValue).to.deep.equal(['Archimedes', 'Francis Bacon']);
      el.resetGroup();
      expect(el.modelValue).to.deep.equal(['Francis Bacon']);
      el.formElements[2].checked = true;
      expect(el.modelValue).to.deep.equal(['Francis Bacon', 'Marie Curie']);
      el.resetGroup();
      expect(el.modelValue).to.deep.equal(['Francis Bacon']);
    });
  });
  it('is accessible', async () => {
    const el = await fixture(html`
      <lion-checkbox-group name="scientists[]" label="Who are your favorite scientists?">
        <lion-checkbox label="Archimedes" .choiceValue=${'Archimedes'}></lion-checkbox>
        <lion-checkbox label="Francis Bacon" .choiceValue=${'Francis Bacon'}></lion-checkbox>
        <lion-checkbox
          label="Marie Curie"
          .modelValue=${{
            value: 'Marie Curie',
            checked: false,
          }}
        ></lion-checkbox>
      </lion-checkbox-group>
    `);
    await expect(el).to.be.accessible();
  });
  it('is accessible when pre-selected', async () => {
    const el = await fixture(html`
      <lion-checkbox-group name="scientists[]" label="Who are your favorite scientists?">
        <lion-checkbox label="Archimedes" .choiceValue=${'Archimedes'}></lion-checkbox>
        <lion-checkbox
          label="Francis Bacon"
          .choiceValue=${'Francis Bacon'}
          .choiceChecked=${true}
        ></lion-checkbox>
        <lion-checkbox
          label="Marie Curie"
          .modelValue=${{
            value: 'Marie Curie',
            checked: true,
          }}
        ></lion-checkbox>
      </lion-checkbox-group>
    `);
    await expect(el).to.be.accessible();
  });
  it('is accessible when disabled', async () => {
    const el = await fixture(html`
      <lion-checkbox-group name="scientists[]" label="Who are your favorite scientists?" disabled>
        <lion-checkbox label="Archimedes" .choiceValue=${'Archimedes'}></lion-checkbox>
        <lion-checkbox label="Francis Bacon" .choiceValue=${'Francis Bacon'}></lion-checkbox>
        <lion-checkbox
          label="Marie Curie"
          .modelValue=${{
            value: 'Marie Curie',
            checked: true,
          }}
        ></lion-checkbox>
      </lion-checkbox-group>
    `);
    await expect(el).to.be.accessible();
  });

  it('does not invoke feedbackCondition when removed from DOM', async () => {
    const feedbackConditionSpy = sinon.spy();
    const container = await fixture(html`
      <div>
        <lion-checkbox-group name="scientists[]" .feedbackCondition="${feedbackConditionSpy}">
          <lion-checkbox label="Archimedes" .choiceValue=${'Archimedes'}></lion-checkbox>
          <lion-checkbox label="Francis Bacon" .choiceValue=${'Francis Bacon'}></lion-checkbox>
        </lion-checkbox-group>
      </div>
    `);
    const el = /** @type {LionCheckboxGroup} */ (container.firstElementChild);
    await el.updateComplete;
    feedbackConditionSpy.resetHistory();

    el.remove();
    expect(feedbackConditionSpy).to.not.have.been.called;
  });

  it('does not invoke feedbackCondition when removed from DOM with validators and touched', async () => {
    const feedbackConditionSpy = sinon.spy();
    const container = await fixture(html`
      <div>
        <lion-checkbox-group
          name="scientists[]"
          .validators=${[new Required()]}
          .feedbackCondition="${feedbackConditionSpy}"
        >
          <lion-checkbox label="Archimedes" .choiceValue=${'Archimedes'}></lion-checkbox>
          <lion-checkbox label="Francis Bacon" .choiceValue=${'Francis Bacon'}></lion-checkbox>
        </lion-checkbox-group>
      </div>
    `);
    const el = /** @type {LionCheckboxGroup} */ (container.firstElementChild);
    el.touched = true;
    await el.updateComplete;
    feedbackConditionSpy.resetHistory();

    el.remove();
    expect(feedbackConditionSpy).to.not.have.been.called;
  });
});
