/**
 * Behaviour entries for the documented use cases of `lion-listbox`
 * (`docs/components/listbox/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const listboxBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Multiple choice" (use-cases.md:25)
  'use-case/listbox--multiple-choice': {
    kind: 'behaviour',
    documented:
      'with multiple-choice the modelValue is an Array of the choiceValues of all checked options, and clicking an option keeps the others checked',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.multipleChoice, 'the listbox allows multiple choice').to.equal(true);
      const options = documented.formElements;
      expect(options.length, 'the listbox has options').to.be.above(1);
      expect(documented.modelValue, 'the modelValue is an Array').to.be.an('array');

      options[0].click();
      await settle();
      options[1].click();
      await settle();
      expect(documented.modelValue, 'both clicked choiceValues are in the modelValue').to.include(
        options[0].choiceValue,
      );
      expect(documented.modelValue, 'both clicked choiceValues are in the modelValue').to.include(
        options[1].choiceValue,
      );

      options[0].click();
      await settle();
      expect(documented.modelValue, 'clicking a checked option unchecks it').to.not.include(
        options[0].choiceValue,
      );
      expect(documented.modelValue, 'the other option stays checked').to.include(
        options[1].choiceValue,
      );
    },
  },

  // docs: "## Orientation" (use-cases.md:49)
  'use-case/listbox--orientation': {
    kind: 'behaviour',
    documented:
      'with orientation horizontal the left and right arrow keys move the active option, the up and down keys do not, and the listbox is announced as horizontal',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const press = (node, key) =>
        node.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
      expect(documented.orientation, 'the listbox is horizontal').to.equal('horizontal');
      const listNode = documented.querySelector('[role="listbox"]');
      expect(listNode, 'the listbox has its options node').to.not.equal(null);
      expect(listNode.getAttribute('aria-orientation'), 'the options node is announced as horizontal').to.equal(
        'horizontal',
      );
      expect(documented.formElements.length, 'the listbox has options').to.be.above(1);

      documented.activeIndex = 0;
      await settle();
      press(listNode, 'ArrowRight');
      expect(documented.activeIndex, 'ArrowRight moves to the next option').to.equal(1);
      press(listNode, 'ArrowLeft');
      expect(documented.activeIndex, 'ArrowLeft moves back').to.equal(0);
      press(listNode, 'ArrowDown');
      expect(documented.activeIndex, 'ArrowDown does nothing when horizontal').to.equal(0);
    },
  },

  // docs: "## Selection-follows-focus" (use-cases.md:92)
  'use-case/listbox--selection-follows-focus': {
    kind: 'behaviour',
    documented:
      'with selection-follows-focus, arrow key navigation checks the option it moves to, so the modelValue is that option choiceValue',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.selectionFollowsFocus, 'selection follows focus is on').to.equal(true);
      const listNode = documented.querySelector('[role="listbox"]');
      const options = documented.formElements;
      // Start on an enabled option whose next option is enabled too: the docs example disables
      // Artichoke, and navigation can land on a disabled option (it is not skipped).
      const start = options.findIndex(
        (option, i) => !option.disabled && options[i + 1] && !options[i + 1].disabled,
      );
      expect(start, 'the listbox has two adjacent enabled options').to.be.above(-1);

      documented.activeIndex = start;
      await settle();
      listNode.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, composed: true }),
      );
      await settle();
      const next = start + 1;
      expect(documented.activeIndex, 'ArrowDown moves to the next option').to.equal(next);
      expect(options[next].checked, 'the option moved to is checked').to.equal(true);
      expect(documented.modelValue, 'the modelValue is the choiceValue of the option moved to').to.equal(
        options[next].choiceValue,
      );
    },
  },

  // docs: "## Rotate keyboard navigation" (use-cases.md:114)
  'use-case/listbox--rotate-keyboard-navigation': {
    kind: 'behaviour',
    documented:
      'with rotate-keyboard-navigation, moving past the last option gives the first option the active state',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.rotateKeyboardNavigation, 'rotation is on').to.equal(true);
      const listNode = documented.querySelector('[role="listbox"]');
      const options = documented.formElements;
      expect(options.length, 'the listbox has options').to.be.above(1);
      const key = documented.orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';

      documented.activeIndex = options.length - 1;
      await settle();
      listNode.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
      await settle();
      expect(documented.activeIndex, 'navigating past the last option wraps to the first').to.equal(0);
      expect(options[0].active, 'the first option has the active state').to.equal(true);
    },
  },

  // docs: "## Disabled options" (use-cases.md:133). The section says navigation skips disabled options.
  // lion's ListboxMixin does not: its keyboard navigation only skips `aria-hidden` options, and its own
  // suite asserts "does not skip disabled options but prevents checking them". The documented claim is
  // contradicted by the implementation, so there is no documented runtime behaviour to assert here.
  'use-case/listbox--disabled-options': {
    kind: 'minimum',
    documented:
      'the section says keyboard navigation skips disabled options (the implementation does not skip them)',
    reason:
      'the documented skipping contradicts ListboxMixin and its own test suite, which say disabled options are not skipped by navigation; asserting the docs would fail any correct listbox',
  },

  // docs: "## Validation" (use-cases.md:152). The section has no markup: it says a validator can make
  // the listbox e.g. required, and links to the validation examples.
  'use-case/listbox--validation': {
    kind: 'behaviour',
    documented:
      'a validator (for example Required) makes the listbox invalid while nothing is selected and valid once an option is selected',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.validators.length, 'the listbox has a validator').to.be.above(0);
      const options = documented.formElements;
      documented.setCheckedIndex(-1);
      await settle();
      expect(documented.modelValue, 'nothing is selected').to.be.empty;

      await documented.validate();
      await settle();
      expect(documented.hasFeedbackFor, 'an empty listbox has an error').to.include('error');

      const enabled = options.find(option => !option.disabled);
      expect(enabled, 'the listbox has an enabled option').to.not.equal(undefined);
      enabled.click();
      await settle();
      await documented.validate();
      await settle();
      expect(documented.hasFeedbackFor, 'a selected option clears the error').to.not.include('error');
    },
  },
};
