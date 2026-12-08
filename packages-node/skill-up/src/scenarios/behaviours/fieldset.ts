/**
 * Behaviour entries for the documented use cases of `lion-fieldset`
 * (`docs/components/fieldset/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const fieldsetBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## With Data" (use-cases.md:24)
  'use-case/fieldset--with-data': {
    kind: 'behaviour',
    documented:
      'the modelValue of the fieldset is an object keyed by the name of each named field, holding that field modelValue',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const fields = documented.formElements.filter(field => field.name && !field.disabled);
      expect(fields.length, 'the fieldset has named fields').to.be.above(0);
      const data = documented.modelValue;
      expect(data, 'the modelValue is an object').to.be.an('object');
      for (const field of fields) {
        expect(data[field.name], `the modelValue holds the value of "${field.name}"`).to.deep.equal(
          field.modelValue,
        );
      }
    },
  },

  // docs: "## Disabled" (use-cases.md:40)
  'use-case/fieldset--disabled': {
    kind: 'behaviour',
    documented:
      'disabling a fieldset disables all its fields, and enabling it again keeps the fields that were disabled explicitly disabled',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.disabled, 'the fieldset is disabled').to.equal(true);
      const fields = within(documented, 'lion-input');
      expect(fields.length, 'the fieldset has fields').to.be.above(0);
      for (const field of fields) {
        expect(field.disabled, 'every field of a disabled fieldset is disabled').to.equal(true);
      }

      // Fields disabled explicitly, as opposed to by the fieldset: the ones the produced file disabled in their own
      // markup (the docs' example does, on FirstName2), read from DisabledMixin's record of the consumer's own
      // setting, plus one the check disables itself. The old check only knew about its own, so the docs' example,
      // copied as is, failed "enabling the fieldset enables its other fields" on FirstName2.
      const disabledInMarkup = fields.filter(field => field.__restoreDisabledTo === true);
      const others = fields.filter(field => !disabledInMarkup.includes(field));
      expect(others.length, 'the fieldset has fields that are not disabled on their own').to.be.above(0);
      const explicit = others[0];
      explicit.disabled = true;
      await settle();
      documented.disabled = false;
      await settle();
      for (const field of [explicit, ...disabledInMarkup]) {
        expect(field.disabled, 'an explicitly disabled field stays disabled').to.equal(true);
      }
      for (const field of others.slice(1)) {
        expect(field.disabled, 'enabling the fieldset enables its other fields').to.equal(false);
      }
    },
  },

  // docs: "## Nesting fieldsets" (use-cases.md:70)
  'use-case/fieldset--nesting-fieldsets': {
    kind: 'behaviour',
    documented:
      'a nested fieldset is a value of its parent modelValue, so the nesting level matches the modelValue object',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const nested = documented.formElements.filter(
        field => field.name && field.formElements !== undefined,
      );
      expect(nested.length, 'the fieldset has a named nested fieldset').to.be.above(0);
      const data = documented.modelValue;
      for (const fieldset of nested) {
        expect(data[fieldset.name], `"${fieldset.name}" is an object in the modelValue`).to.be.an(
          'object',
        );
        expect(data[fieldset.name], `"${fieldset.name}" holds its own fields`).to.deep.equal(
          fieldset.modelValue,
        );
      }
    },
  },

  // docs: "## Validation" (use-cases.md:99). The section leads with a validator on the fieldset; the
  // two later subsections (validating several fields, validating several fieldsets) are not asserted.
  'use-case/fieldset--validation': {
    kind: 'behaviour',
    documented:
      'a validator on the fieldset evaluates the fieldset value: an error shows on the fieldset when its field is emptied, and clears when the field is typed in',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const field = within(documented, 'lion-input')[0];
      expect(field, 'the fieldset has a field').to.not.equal(undefined);
      const native = within(field, 'input')[0];
      expect(native, 'the field has a native input').to.not.equal(undefined);

      native.value = 'typed';
      native.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(documented.hasFeedbackFor, 'no error while the field has a value').to.not.include(
        'error',
      );

      native.value = '';
      native.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(documented.hasFeedbackFor, 'an error once the field is emptied').to.include('error');
    },
  },
};
