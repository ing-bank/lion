/**
 * Behaviour entries for the documented use cases of `lion-select`
 * (`docs/components/select/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const selectBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Pre-select" (use-cases.md:23)
  'use-case/select--pre-select': {
    kind: 'behaviour',
    documented:
      'setting the modelValue preselects the option with that value, and the native select shows it',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'select')[0];
      expect(native, 'the lion-select has a native select').to.not.equal(undefined);
      expect(documented.modelValue, 'the modelValue is set').to.not.equal(undefined);
      expect(documented.modelValue, 'the modelValue is not the empty placeholder').to.not.equal('');
      expect(native.value, 'the native select shows the modelValue').to.equal(documented.modelValue);
    },
  },

  // docs: "## Disabled" (use-cases.md:38). Either a disabled option, or a disabled select.
  'use-case/select--disabled': {
    kind: 'behaviour',
    documented:
      'a disabled option is marked disabled, and a disabled lion-select disables its native select',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'select')[0];
      expect(native, 'the lion-select has a native select').to.not.equal(undefined);
      if (documented.disabled) {
        expect(native.disabled, 'a disabled lion-select disables its native select').to.equal(true);
      } else {
        const disabledOptions = within(native, 'option').filter(option => option.disabled);
        expect(disabledOptions.length, 'at least one option is disabled').to.be.above(0);
        for (const option of disabledOptions) {
          expect(option.hasAttribute('disabled'), 'a disabled option has the disabled attribute').to.equal(
            true,
          );
        }
      }
    },
  },

  // docs: "## Validation" (use-cases.md:66). A validator on the select decides its feedback. The docs
  // point at the validation examples for the validator itself, so the check asserts the outcome.
  'use-case/select--validation': {
    kind: 'behaviour',
    documented:
      'a validator set on the select gives it error feedback while it has no value, and a chosen option clears that feedback',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.validators, 'the select has a validator').to.be.an('array').and.have.length.above(0);
      const native = within(documented, 'select')[0];
      documented.modelValue = '';
      await settle();
      documented.validate();
      await settle();
      expect(documented.hasFeedbackFor, 'an empty select gets error feedback').to.include('error');

      const option = within(native, 'option').find(item => item.value !== '' && !item.disabled);
      expect(option, 'there is an option with a value').to.not.equal(undefined);
      native.value = option.value;
      native.dispatchEvent(new Event('change', { bubbles: true }));
      await settle();
      expect(documented.modelValue, 'the chosen option is the modelValue').to.equal(option.value);
      expect(documented.hasFeedbackFor, 'a chosen option clears the error feedback').to.not.include('error');
    },
  },

  // docs: "## Rendering and updating select options" (use-cases.md:70). The options come from a repeating
  // template; the check asserts that every rendered option can be chosen and is reflected in the modelValue.
  'use-case/select--rendering-and-updating-select-options': {
    kind: 'behaviour',
    documented:
      'every option rendered from the template can be chosen, and choosing it sets the modelValue to its value',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'select')[0];
      const options = within(native, 'option').filter(option => option.value !== '' && !option.disabled);
      expect(options.length, 'the template renders options').to.be.above(0);
      for (const option of options) {
        native.value = option.value;
        native.dispatchEvent(new Event('change', { bubbles: true }));
        await settle();
        expect(documented.modelValue, 'choosing a rendered option sets the modelValue').to.equal(
          option.value,
        );
      }
    },
  },
};
