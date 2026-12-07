/**
 * Behaviour entries for the documented use cases of `lion-checkbox-group`
 * (`docs/components/checkbox-group/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const checkboxGroupBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Model value" (use-cases.md:22)
  'use-case/checkbox-group--model-value': {
    kind: 'behaviour',
    documented:
      'the modelValue of the group is the array of the choiceValues of the checked checkboxes',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const boxes = within(documented, 'lion-checkbox');
      expect(boxes.length, 'the group has checkboxes').to.be.above(0);
      const box = boxes[0];
      const input = within(box, 'input[type="checkbox"]')[0];
      expect(input, 'the checkbox has a native checkbox input').to.not.equal(undefined);

      input.click();
      await settle();
      expect(documented.modelValue, 'a checked choiceValue is in the modelValue').to.include(
        box.choiceValue,
      );

      input.click();
      await settle();
      expect(documented.modelValue, 'an unchecked choiceValue leaves the modelValue').to.not.include(
        box.choiceValue,
      );
    },
  },

  // docs: "## The `name` attribute" (use-cases.md:37)
  'use-case/checkbox-group--the-name-attribute': {
    kind: 'behaviour',
    documented:
      'the name of the group is assigned automatically to each lion-checkbox child',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.name, 'the group has a name').to.be.a('string').and.not.equal('');
      const boxes = within(documented, 'lion-checkbox');
      expect(boxes.length, 'the group has checkboxes').to.be.above(0);
      for (const box of boxes) {
        expect(box.name, 'a checkbox takes the group name').to.equal(documented.name);
      }
    },
  },

  // docs: "## Example" (use-cases.md:43). The example is markup only; what it documents is a labelled
  // group whose choices each carry a label and a value.
  'use-case/checkbox-group--example': {
    kind: 'behaviour',
    documented: 'the group has a label and each choice has a label and a choiceValue',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.label, 'the group has a label').to.be.a('string').and.not.equal('');
      const boxes = within(documented, 'lion-checkbox');
      expect(boxes.length, 'the group has choices').to.be.above(0);
      for (const box of boxes) {
        expect(box.label, 'each choice has a label').to.be.a('string').and.not.equal('');
        expect(box.choiceValue, 'each choice has a choiceValue').to.not.equal(undefined);
      }
    },
  },

  // docs: "## Pre-select" (use-cases.md:53)
  'use-case/checkbox-group--pre-select': {
    kind: 'behaviour',
    documented:
      'a checkbox whose checked state is set on mount is part of the modelValue of the group',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const boxes = within(documented, 'lion-checkbox');
      const preselected = boxes.filter(box => box.checked === true);
      expect(preselected.length, 'at least one choice is pre-selected').to.be.above(0);
      for (const box of preselected) {
        expect(documented.modelValue, 'a pre-selected choiceValue is in the modelValue').to.include(
          box.choiceValue,
        );
      }
    },
  },

  // docs: "## Disabled" (use-cases.md:65)
  'use-case/checkbox-group--disabled': {
    kind: 'behaviour',
    documented: 'a disabled group disables every checkbox, and a disabled checkbox cannot be toggled',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.disabled, 'the group is disabled').to.equal(true);
      const boxes = within(documented, 'lion-checkbox');
      expect(boxes.length, 'the group has checkboxes').to.be.above(0);
      for (const box of boxes) {
        expect(box.disabled, 'every checkbox is disabled').to.equal(true);
      }

      const box = boxes[0];
      const input = within(box, 'input[type="checkbox"]')[0];
      const valueBefore = [...documented.modelValue];
      const checkedBefore = box.checked;
      input.click();
      await settle();
      expect(documented.modelValue, 'a click on a disabled checkbox changes nothing').to.deep.equal(
        valueBefore,
      );
      expect(box.checked, 'the disabled checkbox keeps its state').to.equal(checkedBefore);
    },
  },

  // docs: "## Label" (use-cases.md:77). A choice takes its label from the label attribute or from a
  // slot="label" element, and the docs show both as valid.
  'use-case/checkbox-group--label': {
    kind: 'behaviour',
    documented: 'each choice has a label, given by the label attribute or by slot="label" markup',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const boxes = within(documented, 'lion-checkbox');
      expect(boxes.length, 'the group has checkboxes').to.be.above(0);
      for (const box of boxes) {
        const labelled = box.label || box.querySelector('[slot="label"]');
        expect(labelled, 'the choice has a label (attribute or slot="label")').to.be.ok;
      }
    },
  },

  // docs: "## Help text" (use-cases.md:95). The docs set help-text on each choice.
  'use-case/checkbox-group--help-text': {
    kind: 'behaviour',
    documented: 'a choice with help text renders that help text',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const boxes = within(documented, 'lion-checkbox');
      const withHelp = boxes.find(box => box.getAttribute('help-text') || box.helpText);
      expect(withHelp, 'at least one choice has help text').to.not.equal(undefined);
      const text = withHelp.getAttribute('help-text') || withHelp.helpText;
      const rendered = [withHelp.shadowRoot?.textContent ?? '', withHelp.textContent ?? ''].join(' ');
      expect(rendered, 'the help text is rendered for the choice').to.include(text);
    },
  },

  // docs: "## Event" (use-cases.md:119)
  'use-case/checkbox-group--event': {
    kind: 'behaviour',
    documented: 'model-value-changed is dispatched on the group when its value changes',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const box = within(documented, 'lion-checkbox')[0];
      const input = within(box, 'input[type="checkbox"]')[0];
      let fired = 0;
      documented.addEventListener('model-value-changed', () => {
        fired += 1;
      });
      input.click();
      await settle();
      expect(fired, 'model-value-changed fired on the group').to.be.above(0);
    },
  },

  // docs: "## Indeterminate" (use-cases.md:144)
  'use-case/checkbox-group--indeterminate': {
    kind: 'behaviour',
    documented:
      'a lion-checkbox-indeterminate is indeterminate when some of its checkboxes are checked and some are not',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const parent = within(documented, 'lion-checkbox-indeterminate')[0];
      expect(parent, 'the group has a lion-checkbox-indeterminate').to.not.equal(undefined);
      await parent.updateComplete;
      const children = within(parent, 'lion-checkbox');
      expect(children.length, 'the indeterminate checkbox has children').to.be.above(1);
      const input = within(children[0], 'input[type="checkbox"]')[0];
      input.click();
      await settle();
      await parent.updateComplete;
      expect(parent.indeterminate, 'some checked and some unchecked means indeterminate').to.equal(
        true,
      );
    },
  },
};
