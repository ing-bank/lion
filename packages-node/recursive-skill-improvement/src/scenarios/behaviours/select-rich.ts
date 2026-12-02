/**
 * Behaviour entries for the documented use cases of `lion-select-rich`
 * (`docs/components/select-rich/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const selectRichBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Model value" (use-cases.md:21). Both forms (modelValue and choiceValue with checked) give the
  // checked option's value as the modelValue.
  'use-case/select-rich--model-value': {
    kind: 'behaviour',
    documented:
      'the modelValue is the choiceValue of the checked option, and setting the modelValue checks the option with that value',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const options = within(documented, 'lion-option');
      expect(options.length, 'the select has options').to.be.above(0);
      const checked = options.filter(option => option.checked);
      expect(checked.length, 'one option is checked').to.be.above(0);
      expect(documented.modelValue, 'the modelValue is the checked choiceValue').to.equal(
        checked[0].choiceValue,
      );

      const target = options.find(option => !option.checked);
      expect(target, 'there is an unchecked option').to.not.equal(undefined);
      documented.modelValue = target.choiceValue;
      await settle();
      expect(target.checked, 'setting the modelValue checks the option with that value').to.equal(true);
    },
  },

  // docs: "## Options with HTML" (use-cases.md:43)
  'use-case/select-rich--options-with-html': {
    kind: 'behaviour',
    documented:
      'options can contain HTML, and the invoker shows the HTML of the checked option',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const options = within(documented, 'lion-option');
      expect(options.length, 'the select has options').to.be.above(0);
      for (const option of options) {
        expect(within(option, 'p').length, 'each option contains HTML').to.be.above(0);
      }
      const checked = options.find(option => option.checked);
      expect(checked, 'one option is checked').to.not.equal(undefined);
      const text = within(checked, 'p')[0].textContent.trim();
      const invoker = within(documented, 'lion-select-invoker')[0];
      await invoker.updateComplete;
      await settle();
      const shown = invoker.shadowRoot?.textContent ?? '';
      expect(shown, 'the invoker shows the HTML of the checked option').to.include(text);
    },
  },

  // docs: "## Many Options with Scrolling" (use-cases.md:64). The options sit in a scrollable container.
  'use-case/select-rich--many-options-with-scrolling': {
    kind: 'behaviour',
    documented:
      'a select with many options opens, and its options sit in a container that scrolls',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const options = within(documented, 'lion-option');
      expect(options.length, 'the select has many options').to.be.above(4);
      const invoker = within(documented, 'lion-select-invoker')[0];
      invoker.click();
      await settle();
      await new Promise(resolve => setTimeout(resolve, 50));
      expect(documented.opened, 'DIAG opened=' + documented.opened + ' blocked=' + documented.__blockListShow + ' disabled=' + documented.disabled + ' ro=' + documented.readOnly + ' single=' + documented.singleOption + ' invoker=' + invoker.localName + ' inv.single=' + invoker.singleOption + ' inv.disabled=' + invoker.disabled + ' ctrl=' + !!documented._overlayCtrl + ' shown=' + (documented._overlayCtrl && documented._overlayCtrl.isShown)).to.equal(true);

      let container;
      let node = options[options.length - 1];
      while (node && !container) {
        if (node.nodeType === 1) {
          const style = window.getComputedStyle(node);
          const scrolls = style.overflowY === 'auto' || style.overflowY === 'scroll';
          if (scrolls && node.scrollHeight > node.clientHeight) container = node;
        }
        node = node.assignedSlot || node.parentElement || (node.parentNode && node.parentNode.host);
      }
      expect(container, 'the options are in a scrolling container').to.not.equal(undefined);
      options[options.length - 1].scrollIntoView({ block: 'end' });
      await settle();
      expect(container.scrollTop, 'the container scrolls to the last option').to.be.above(0);
    },
  },

  // docs: "## Read only prefilled" (use-cases.md:104)
  'use-case/select-rich--read-only-prefilled': {
    kind: 'behaviour',
    documented:
      'a readonly select keeps its checked option as the modelValue and does not open when clicked',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.readOnly, 'the select is read only').to.equal(true);
      const checked = within(documented, 'lion-option').filter(option => option.checked);
      expect(checked.length, 'an option is prefilled').to.be.above(0);
      expect(documented.modelValue, 'the prefilled modelValue is the checked choiceValue').to.equal(
        checked[0].choiceValue,
      );
      within(documented, 'lion-select-invoker')[0].click();
      await settle();
      expect(documented.opened, 'a read only select does not open').to.equal(false);
    },
  },

  // docs: "## Disabled Select" (use-cases.md:119). Either the whole select, or specific options.
  'use-case/select-rich--disabled-select': {
    kind: 'behaviour',
    documented:
      'a disabled select does not open, and a disabled option cannot be chosen',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const invoker = within(documented, 'lion-select-invoker')[0];
      if (documented.disabled) {
        expect(invoker.disabled, 'the invoker is disabled with the select').to.equal(true);
        invoker.click();
        await settle();
        expect(documented.opened, 'a disabled select does not open').to.equal(false);
      } else {
        const options = within(documented, 'lion-option');
        const disabledOptions = options.filter(option => option.disabled);
        expect(disabledOptions.length, 'some options are disabled').to.be.above(0);
        const before = documented.modelValue;
        invoker.click();
        await settle();
        disabledOptions[0].click();
        await settle();
        expect(documented.modelValue, 'a disabled option cannot be chosen').to.equal(before);
      }
    },
  },

  // docs: "## Render options" (use-cases.md:143). A choiceValue can be an object; choosing it sets the
  // modelValue to that same value and fires model-value-changed.
  'use-case/select-rich--render-options': {
    kind: 'behaviour',
    documented:
      'a choiceValue can be an object, and choosing that option sets the modelValue to the same object and fires model-value-changed',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const options = within(documented, 'lion-option');
      const target = options.find(option => !option.checked);
      expect(target, 'there is an unchecked option').to.not.equal(undefined);
      let fired = 0;
      documented.addEventListener('model-value-changed', () => {
        fired += 1;
      });
      within(documented, 'lion-select-invoker')[0].click();
      await settle();
      target.click();
      await settle();
      expect(documented.modelValue, 'the modelValue is the choiceValue of the chosen option').to.equal(
        target.choiceValue,
      );
      expect(fired, 'model-value-changed fired').to.be.above(0);
    },
  },

  // docs: "## Interaction Mode" (use-cases.md:172). The mode is the attribute when given, and it sets the keyboard
  // interaction (selectionFollowsFocus and navigateWithinInvoker) as lion derives them.
  'use-case/select-rich--interaction-mode': {
    kind: 'behaviour',
    documented:
      'the interaction-mode is mac or windows/linux, as given by the attribute, and it sets the keyboard interaction',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const mode = documented.interactionMode;
      expect(['mac', 'windows/linux'], 'the interaction mode is mac or windows/linux').to.include(mode);
      const attribute = documented.getAttribute('interaction-mode');
      if (attribute !== null) {
        expect(mode, 'the interaction-mode attribute sets the mode').to.equal(attribute);
      }
      const isMac = mode === 'mac';
      expect(documented.selectionFollowsFocus, 'selectionFollowsFocus follows the mode').to.equal(!isMac);
      expect(documented.navigateWithinInvoker, 'navigateWithinInvoker follows the mode').to.equal(!isMac);
    },
  },

  // docs: "## Checked index & value" (use-cases.md:192). checkedIndex and the modelValue (the checked value) are
  // both read and set.
  'use-case/select-rich--checked-index-value': {
    kind: 'behaviour',
    documented:
      'checkedIndex and modelValue (the checked value) can be read and set, and setting one updates the other',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const elements = documented.formElements;
      expect(elements.length, 'the select has options').to.be.above(1);
      documented.checkedIndex = 1;
      await settle();
      expect(documented.checkedIndex, 'checkedIndex reads back the set index').to.equal(1);
      expect(documented.modelValue, 'the checked value is the choiceValue at that index').to.equal(
        elements[1].choiceValue,
      );

      const last = elements.length - 1;
      documented.modelValue = elements[last].choiceValue;
      await settle();
      expect(documented.checkedIndex, 'setting the checked value sets checkedIndex').to.equal(last);
    },
  },

  // docs: "## No default selection" (use-cases.md:235). has-no-default-selected leaves nothing checked at first.
  'use-case/select-rich--no-default-selection': {
    kind: 'behaviour',
    documented:
      'has-no-default-selected leaves no option checked, so the checkedIndex is -1 and the modelValue is empty',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.hasNoDefaultSelected, 'the select has no default selection').to.equal(true);
      expect(documented.checkedIndex, 'no option is checked').to.equal(-1);
      expect(within(documented, 'lion-option').some(option => option.checked), 'no option is checked').to.equal(
        false,
      );
      expect(documented.modelValue, 'the modelValue is empty').to.equal('');
    },
  },

  // docs: "## Single Option" (use-cases.md:261). One option sets singleOption on the select and its invoker.
  'use-case/select-rich--single-option': {
    kind: 'behaviour',
    documented:
      'a select with a single option sets singleOption on itself and its invoker, and does not open when clicked',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(within(documented, 'lion-option').length, 'the select has one option').to.equal(1);
      expect(documented.singleOption, 'the select is a single option select').to.equal(true);
      const invoker = within(documented, 'lion-select-invoker')[0];
      expect(invoker.singleOption, 'the invoker gets singleOption too').to.equal(true);
      expect(invoker.hasAttribute('single-option'), 'the invoker has the single-option attribute').to.equal(
        true,
      );
      invoker.click();
      await settle();
      expect(documented.opened, 'a single option select does not open').to.equal(false);
    },
  },

  // docs: "## Custom Invoker" (use-cases.md:322). The invoker in the invoker slot gets the host and the
  // selected element, and follows changes of the checked option.
  'use-case/select-rich--custom-invoker': {
    kind: 'behaviour',
    documented:
      'an invoker in the invoker slot gets the select as hostElement and the checked option as selectedElement, and follows checkedIndex',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const invoker = [...documented.children].find(child => child.slot === 'invoker');
      expect(invoker, 'an invoker is in the invoker slot').to.not.equal(undefined);
      expect(invoker.hostElement, 'the invoker gets the select as hostElement').to.equal(documented);
      expect(invoker.selectedElement, 'the invoker gets the checked option').to.equal(
        documented.formElements[documented.checkedIndex],
      );
      const other = documented.formElements.length - 1;
      documented.checkedIndex = other;
      await settle();
      expect(invoker.selectedElement, 'the invoker follows checkedIndex').to.equal(
        documented.formElements[other],
      );
    },
  },
};
