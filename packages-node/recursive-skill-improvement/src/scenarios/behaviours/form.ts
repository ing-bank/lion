/**
 * Behaviour entries for the documented use cases of `lion-form`
 * (`docs/components/form/use-cases.md`) and of the form system
 * (`docs/fundamentals/systems/form/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const formBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Submit & Reset" (use-cases.md:24)
  'use-case/form--submit-reset': {
    kind: 'behaviour',
    documented:
      'a submit button inside the native form, and lion-form.submit(), each fire submit on the lion-form with the serializedValue of its fields',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const fields = within(documented, 'lion-input').filter(field => field.name);
      expect(fields.length, 'the form has named fields').to.be.above(0);
      const submitButton = within(documented, 'button').find(button => button.type !== 'button');
      expect(submitButton, 'the form has a submit button inside the native form').to.not.equal(
        undefined,
      );

      const submitted = [];
      documented.addEventListener('submit', ev => {
        if (ev.target === documented) {
          submitted.push(documented.serializedValue);
        }
      });
      submitButton.click();
      await settle();
      expect(submitted.length, 'a click on the submit button fires submit on the form').to.be.above(0);
      for (const field of fields) {
        expect(submitted[0], 'the submitted value carries each named field').to.have.property(
          field.name,
        );
      }

      documented.submit();
      await settle();
      expect(submitted.length, 'submit() fires submit on the form').to.be.above(1);
    },
  },

  // docs: "## Prefilled data" (use-cases.md:81)
  'use-case/form--prefilled-data': {
    kind: 'behaviour',
    documented:
      'setting serializedValue on the form fills each named field with its value, and reading it back returns those values',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const fields = within(documented, 'lion-input').filter(field => field.name).slice(0, 2);
      expect(fields.length, 'the form has named fields').to.equal(2);
      const data = {};
      fields.forEach((field, index) => {
        data[field.name] = `prefilled-${index}`;
      });
      documented.serializedValue = data;
      await settle();
      for (const field of fields) {
        expect(field.modelValue, `"${field.name}" shows the prefilled value`).to.equal(data[field.name]);
      }
      expect(documented.serializedValue, 'the form reads back the prefilled data').to.deep.include(data);
    },
  },

  // docs: "## Sub forms" (use-cases.md:133)
  'use-case/form--sub-forms': {
    kind: 'behaviour',
    documented:
      'a lion-fieldset inside the form nests its fields under its name in the serializedValue, also when the fieldset is inside a sub-form component',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const fieldsets = within(documented, 'lion-fieldset').filter(fieldset => fieldset.name);
      expect([...documented.querySelectorAll('*')].map(e => e.tagName + (e.slot ? '[slot=' + e.slot + ']' : '') + (e.shadowRoot ? '{sr}' : '')).join(' '), 'DIAG').to.equal('x');
      expect(fieldsets.length, 'the form has named fieldsets').to.be.above(1);
      const data = documented.serializedValue;
      for (const fieldset of fieldsets) {
        expect(data[fieldset.name], `"${fieldset.name}" is nested in the serializedValue`).to.be.an(
          'object',
        );
        const names = within(fieldset, 'lion-input').filter(field => field.name).map(field => field.name);
        expect(names.length, `"${fieldset.name}" has named fields`).to.be.above(0);
        for (const name of names) {
          expect(data[fieldset.name], `"${fieldset.name}" holds "${name}"`).to.have.property(name);
        }
      }
    },
  },

  // docs: "## Umbrella Form" (fundamentals/systems/form/use-cases.md:52). A system: no documented element.
  'use-case/form--umbrella-form': {
    kind: 'behaviour',
    documented:
      'the lion-form serializes each of its named form elements, fieldsets and controls alike, and fires submit on submit()',
    check: async ({ all, settle, expect }) => {
      await settle();
      const form = all('lion-form')[0];
      expect(form, 'the system renders a lion-form').to.not.equal(undefined);
      const elements = form.formElements.filter(element => element.name && !element.disabled);
      expect(elements.length, 'the form has named elements').to.be.above(1);
      const data = form.serializedValue;
      for (const element of elements) {
        expect(data, `the serializedValue has "${element.name}"`).to.have.property(element.name);
      }

      let fired = 0;
      form.addEventListener('submit', ev => {
        if (ev.target === form) {
          fired += 1;
        }
      });
      form.submit();
      await settle();
      expect(fired, 'submit() fires submit on the form').to.be.above(0);
    },
  },
};
