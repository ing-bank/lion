/**
 * Behaviour entries for the documented use cases of `lion-radio-group`
 * (`docs/components/radio-group/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const radioGroupBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Model value" (use-cases.md:21)
  'use-case/radio-group--model-value': {
    kind: 'behaviour',
    documented: 'the modelValue of the group is the choiceValue of the radio that is checked',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const radios = within(documented, 'lion-radio').filter(radio => !radio.disabled);
      expect(radios.length, 'the group has at least two enabled radios').to.be.above(1);
      for (const radio of [radios[radios.length - 1], radios[0]]) {
        const input = within(radio, 'input[type="radio"]')[0];
        expect(input, 'the radio has a native radio input').to.not.equal(undefined);
        input.click();
        await settle();
        expect(documented.modelValue, 'the modelValue is the choiceValue of the checked radio').to.equal(
          radio.choiceValue,
        );
      }
    },
  },

  // docs: "## The `name` attribute" (use-cases.md:35)
  'use-case/radio-group--the-name-attribute': {
    kind: 'behaviour',
    documented:
      'the name of the group is assigned automatically to each lion-radio child (a conflicting child name throwing is not asserted)',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.name, 'the group has a name').to.be.a('string').and.not.equal('');
      const radios = within(documented, 'lion-radio');
      expect(radios.length, 'the group has radios').to.be.above(0);
      for (const radio of radios) {
        expect(radio.name, 'a radio takes the group name').to.equal(documented.name);
      }
    },
  },

  // docs: "## Pre-select" (use-cases.md:41)
  'use-case/radio-group--pre-select': {
    kind: 'behaviour',
    documented: 'a radio with the checked attribute is the one selected, so it is the modelValue',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const radios = within(documented, 'lion-radio');
      const preselected = radios.filter(radio => radio.checked === true);
      expect(preselected.length, 'exactly one choice is pre-selected').to.equal(1);
      expect(documented.modelValue, 'the modelValue is the pre-selected choiceValue').to.equal(
        preselected[0].choiceValue,
      );
    },
  },

  // docs: "## Disabled" (use-cases.md:55)
  'use-case/radio-group--disabled': {
    kind: 'behaviour',
    documented:
      'a disabled radio, or every radio of a disabled group, cannot be selected by a click and the modelValue does not change',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const radios = within(documented, 'lion-radio');
      const disabled = radios.filter(radio => radio.disabled === true);
      expect(documented.disabled === true || disabled.length > 0, 'the group or a radio is disabled')
        .to.equal(true);
      expect(disabled.length, 'there are disabled radios to click').to.be.above(0);

      const before = documented.modelValue;
      for (const radio of disabled) {
        const checkedBefore = radio.checked;
        const input = within(radio, 'input[type="radio"]')[0];
        input.click();
        await settle();
        expect(radio.checked, 'a disabled radio keeps its state on click').to.equal(checkedBefore);
      }
      expect(documented.modelValue, 'a click on a disabled radio changes nothing').to.equal(before);
    },
  },

  // docs: "## Label" (use-cases.md:81). A radio takes its label from the label attribute or from a
  // slot="label" element, and the docs show both as valid.
  'use-case/radio-group--label': {
    kind: 'behaviour',
    documented: 'each radio has a label, given by the label attribute or by slot="label" markup',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const radios = within(documented, 'lion-radio');
      expect(radios.length, 'the group has radios').to.be.above(0);
      for (const radio of radios) {
        const slotted = radio.querySelector('[slot="label"]');
        const text = radio.label || (slotted ? slotted.textContent.trim() : '');
        expect(text, 'the radio has a non-empty label (attribute or slot="label")').to.be.a('string').and.not.equal('');
      }
    },
  },

  // docs: "## Help text" (use-cases.md:101)
  'use-case/radio-group--help-text': {
    kind: 'behaviour',
    documented: 'a radio with the help-text attribute renders that help text',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const radios = within(documented, 'lion-radio');
      const withHelp = radios.find(radio => radio.helpText);
      expect(withHelp, 'at least one radio has help text').to.not.equal(undefined);
      const node = within(withHelp, '[slot="help-text"]')[0];
      expect(node, 'the help text is rendered in a help-text slot').to.not.equal(undefined);
      expect(node.textContent, 'the rendered help text is the help-text of the radio').to.include(
        withHelp.helpText,
      );
    },
  },

  // docs: "## Event" (use-cases.md:127)
  'use-case/radio-group--event': {
    kind: 'behaviour',
    documented:
      'model-value-changed is dispatched on the group when its value changes, and the group then holds the new value',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const target = within(documented, 'lion-radio').find(radio => !radio.disabled && !radio.checked);
      expect(target, 'a radio is available to select').to.not.equal(undefined);
      const seen = [];
      documented.addEventListener('model-value-changed', ev => {
        if (ev.target === documented) {
          seen.push(documented.modelValue);
        }
      });
      within(target, 'input[type="radio"]')[0].click();
      await settle();
      expect(seen.length, 'model-value-changed fired on the group').to.be.above(0);
      expect(seen[seen.length - 1], 'the event follows the new value').to.equal(target.choiceValue);
    },
  },
};
