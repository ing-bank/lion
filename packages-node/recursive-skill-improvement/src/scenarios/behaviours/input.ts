/**
 * Behaviour entries for the documented use cases of `lion-input`
 * (`docs/components/input/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Label" (use-cases.md:20). The label comes from the label attribute or from slot="label".
  'use-case/input--label': {
    kind: 'behaviour',
    documented: 'the label is given by the label attribute or by slot="label" and is rendered',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.label, 'the field has a label').to.be.a('string').and.not.equal('');
      const labelNode = documented.querySelector('[slot="label"]');
      expect(labelNode, 'the label is rendered in the label slot').to.not.equal(null);
      expect(labelNode.textContent.trim(), 'the rendered label is the label').to.equal(
        documented.label.trim(),
      );
    },
  },

  // docs: "## Label sr-only (a11y)" (use-cases.md:28). The label is hidden visually but kept in the DOM.
  'use-case/input--label-sr-only-a11y': {
    kind: 'behaviour',
    documented:
      'label-sr-only hides the label visually while the label text stays in the DOM for screen readers',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.labelSrOnly, 'label-sr-only is set on the field').to.equal(true);
      // The label wrapper is in the field's own shadow root, which `within` does not search.
      const labelWrapper = documented.shadowRoot?.querySelector('.form-field__label');
      expect(labelWrapper, 'the label wrapper is rendered').to.not.equal(null);
      const rect = labelWrapper.getBoundingClientRect();
      expect(rect.width, 'the visually hidden label is at most 1px wide').to.be.at.most(1);
      expect(rect.height, 'the visually hidden label is at most 1px high').to.be.at.most(1);
      const labelNode = documented.querySelector('[slot="label"]');
      expect(labelNode?.textContent.trim(), 'the label text is still in the DOM').to.equal(
        documented.label.trim(),
      );
    },
  },

  // docs: "## Help-text" (use-cases.md:42). Help text comes from help-text or from slot="help-text".
  'use-case/input--help-text': {
    kind: 'behaviour',
    documented:
      'the help text is given by the help-text attribute or by slot="help-text" markup and is rendered below the label',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const text = documented.helpText.trim();
      expect(text, 'the field has help text').to.not.equal('');
      const helpNode = documented.querySelector('[slot="help-text"]');
      expect(helpNode, 'the help text is rendered in the help-text slot').to.not.equal(null);
      expect(helpNode.textContent, 'the rendered help text is the help text').to.include(text);
    },
  },

  // docs: "## Prefilled" (use-cases.md:60)
  'use-case/input--prefilled': {
    kind: 'behaviour',
    documented: 'a modelValue set on the field is shown in its native input and makes it prefilled',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.modelValue, 'the field has a prefilled modelValue').to.be.a('string').and.not.equal('');
      const native = within(documented, 'input')[0];
      expect(native, 'the field has a native input').to.not.equal(undefined);
      expect(native.value, 'the native input shows the modelValue').to.equal(documented.modelValue);
      expect(documented.prefilled, 'a non-empty value makes the field prefilled').to.equal(true);
    },
  },

  // docs: "## Read only" (use-cases.md:68). readonly is delegated to the native <input>.
  'use-case/input--read-only': {
    kind: 'behaviour',
    documented: 'the readonly attribute is delegated to the native input, which becomes read-only',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.readOnly, 'the field is read-only').to.equal(true);
      const native = within(documented, 'input')[0];
      expect(native.readOnly, 'the native input is read-only').to.equal(true);
      expect(native.value, 'the read-only value is shown').to.equal(documented.modelValue);
    },
  },

  // docs: "## Disabled" (use-cases.md:80). disabled is delegated to the native <input>.
  'use-case/input--disabled': {
    kind: 'behaviour',
    documented: 'the disabled attribute is delegated to the native input, which becomes disabled',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.disabled, 'the field is disabled').to.equal(true);
      const native = within(documented, 'input')[0];
      expect(native.disabled, 'the native input is disabled').to.equal(true);
    },
  },
};
