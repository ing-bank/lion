/**
 * Behaviour entries for the documented use cases of `lion-combobox`
 * (`docs/components/combobox/use-cases.md`). One entry per `## ` section, plus the two hand-authored
 * scenarios (narrow a long list by typing, suggest while you type) that describe the Autocomplete section.
 *
 * Typing is simulated the way the browser delivers it: the textbox value is set, then a native `input`
 * event is dispatched, which is what lion's own combobox tests do (`mimicUserTypingAdvanced`). Option
 * visibility is read from `aria-hidden`, the attribute lion's `_handleAutocompletion` sets.
 */
import type { UseCaseBehaviour } from './types.ts';

export const comboboxBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Require option match" (use-cases.md:29)
  'use-case/combobox--require-option-match': {
    kind: 'behaviour',
    documented:
      'with requireOptionMatch true, text that matches no option is Unparseable, and with false the text itself is the modelValue',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);
      const type = async text => {
        input.focus();
        const key = text === '' ? 'Backspace' : text.slice(-1);
        input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
        input.value = text;
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        input.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true, composed: true }));
        await settle();
      };

      documented.requireOptionMatch = true;
      await settle();
      await type('zzqx');
      expect(documented.modelValue?.type, 'text matching no option is Unparseable').to.equal(
        'unparseable',
      );
      expect(documented.modelValue.viewValue, 'the Unparseable keeps the typed text').to.equal(
        'zzqx',
      );

      documented.requireOptionMatch = false;
      await settle();
      await type('zzqx');
      expect(documented.modelValue, 'with requireOptionMatch false the text is the modelValue').to.equal(
        'zzqx',
      );
    },
  },

  // docs: "## Autocomplete" (use-cases.md:45). The section documents the four autocomplete values as a
  // matrix: list filters, inline completes the textbox, both does both, none does neither.
  'use-case/combobox--autocomplete': {
    kind: 'behaviour',
    documented:
      'autocomplete none neither filters nor completes, list only filters, inline only completes, and both filters and completes',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);
      const labels = documented.formElements.map(option => String(option.choiceValue));
      expect(labels.length, 'the combobox has options').to.be.above(1);
      const target = labels[0];
      const typed = target.slice(0, 2);
      const type = async text => {
        input.focus();
        const key = text === '' ? 'Backspace' : text.slice(-1);
        input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
        input.value = text;
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        input.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true, composed: true }));
        await settle();
      };
      const visibleLabels = () =>
        documented.formElements
          .filter(option => option.getAttribute('aria-hidden') !== 'true')
          .map(option => String(option.choiceValue));

      const modes = [
        { autocomplete: 'none', filters: false, completes: false },
        { autocomplete: 'list', filters: true, completes: false },
        { autocomplete: 'inline', filters: false, completes: true },
        { autocomplete: 'both', filters: true, completes: true },
      ];
      for (const mode of modes) {
        documented.autocomplete = mode.autocomplete;
        await settle();
        await type('');
        await type(typed);
        const visible = visibleLabels();
        if (mode.filters) {
          expect(visible.length, `autocomplete "${mode.autocomplete}" filters the options`).to.be.below(
            labels.length,
          );
          for (const label of visible) {
            expect(label.toLowerCase(), 'a listed option contains the typed text').to.include(
              typed.toLowerCase(),
            );
          }
        } else {
          expect(visible.length, `autocomplete "${mode.autocomplete}" does not filter`).to.equal(
            labels.length,
          );
        }
        if (mode.completes) {
          expect(input.value, `autocomplete "${mode.autocomplete}" completes the textbox`).to.equal(
            target,
          );
          expect(input.selectionStart, 'the completed part is selected').to.equal(typed.length);
        } else {
          expect(input.value, `autocomplete "${mode.autocomplete}" does not complete`).to.equal(
            typed,
          );
        }
      }
    },
  },

  // docs: "## Match Mode" (use-cases.md:115)
  'use-case/combobox--match-mode': {
    kind: 'behaviour',
    documented:
      'match-mode begin lists only options whose value begins with the typed text, while the default all also lists options where it occurs inside the word',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);
      const labels = documented.formElements.map(option => String(option.choiceValue));
      expect(labels.length, 'the combobox has options').to.be.above(1);
      const typed = labels[0].slice(0, 2);
      const type = async text => {
        input.focus();
        const key = text === '' ? 'Backspace' : text.slice(-1);
        input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
        input.value = text;
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        input.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true, composed: true }));
        await settle();
      };
      const visibleLabels = () =>
        documented.formElements
          .filter(option => option.getAttribute('aria-hidden') !== 'true')
          .map(option => String(option.choiceValue));
      // An option where the typed text occurs, but not at its beginning: only match-mode all lists it.
      const middle = labels.find(label => label.toLowerCase().indexOf(typed.toLowerCase()) > 0);

      documented.matchMode = 'begin';
      await settle();
      await type(typed);
      const beginning = visibleLabels();
      expect(beginning, 'match-mode begin lists the option that starts with the typed text').to.include(
        labels[0],
      );
      for (const label of beginning) {
        expect(
          label.toLowerCase().startsWith(typed.toLowerCase()),
          'every option listed with match-mode begin starts with the typed text',
        ).to.equal(true);
      }

      if (middle !== undefined) {
        expect(beginning, 'match-mode begin does not list an option where the text is inside the word').to.not.include(
          middle,
        );
        documented.matchMode = 'all';
        await settle();
        await type(typed);
        expect(visibleLabels(), 'match-mode all lists the option where the text is inside the word').to.include(
          middle,
        );
      }
    },
  },

  // docs: "## Disabled option" (use-cases.md:148). The section toggles the combobox's disabled state.
  'use-case/combobox--disabled-option': {
    kind: 'behaviour',
    documented:
      'a disabled combobox disables its textbox and does not open on click, and clearing disabled enables it again',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);

      documented.disabled = true;
      await settle();
      expect(documented.disabled, 'the combobox is disabled').to.equal(true);
      expect(input.disabled, 'the textbox is disabled').to.equal(true);
      input.dispatchEvent(new Event('click', { bubbles: true, composed: true }));
      await settle();
      expect(documented.opened, 'a disabled combobox does not open').to.equal(false);

      documented.disabled = false;
      await settle();
      expect(input.disabled, 'the textbox is enabled again').to.equal(false);
    },
  },

  // docs: "## Readonly option" (use-cases.md:192). The section toggles the combobox's readonly state.
  'use-case/combobox--readonly-option': {
    kind: 'behaviour',
    documented:
      'a readonly combobox makes its textbox readonly and does not open on click, and clearing readOnly makes it editable again',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);

      documented.readOnly = true;
      await settle();
      expect(documented.readOnly, 'the combobox is readonly').to.equal(true);
      expect(input.readOnly, 'the textbox is readonly').to.equal(true);
      input.dispatchEvent(new Event('click', { bubbles: true, composed: true }));
      await settle();
      expect(documented.opened, 'a readonly combobox does not open').to.equal(false);

      documented.readOnly = false;
      await settle();
      expect(input.readOnly, 'the textbox is editable again').to.equal(false);
    },
  },

  // docs: "## Options" (use-cases.md:236). Covers show-all-on-empty and the "Changing defaults" subsection,
  // which documents selection-follows-focus and rotate-keyboard-navigation as true by default.
  'use-case/combobox--options': {
    kind: 'behaviour',
    documented:
      'show-all-on-empty lists every option when the textbox is empty, and selection-follows-focus and rotate-keyboard-navigation default to true',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);
      expect(documented.showAllOnEmpty, 'show-all-on-empty is set').to.equal(true);
      expect(documented.selectionFollowsFocus, 'selection-follows-focus is true by default').to.equal(
        true,
      );
      expect(documented.rotateKeyboardNavigation, 'rotate-keyboard-navigation is true by default').to.equal(
        true,
      );

      input.focus();
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, composed: true }));
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new KeyboardEvent('keyup', { key: 'Backspace', bubbles: true, composed: true }));
      await settle();
      expect(documented.opened, 'an empty textbox opens the list').to.equal(true);
      const listed = documented.formElements.filter(
        option => option.getAttribute('aria-hidden') !== 'true',
      );
      expect(listed.length, 'every option is listed on an empty textbox').to.equal(
        documented.formElements.length,
      );
      expect(listed.length, 'the combobox has options').to.be.above(0);
    },
  },

  // docs: "## Multiple choice" (use-cases.md:291). Asserts the flag's documented effects: an Array
  // modelValue, and the listbox stays open after an option is chosen. The custom-entry variant (with
  // requireOptionMatch false) is not asserted here.
  'use-case/combobox--multiple-choice': {
    kind: 'behaviour',
    documented:
      'multiple-choice makes the modelValue an Array and keeps the listbox open after an option is chosen',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.multipleChoice, 'multiple-choice is set').to.equal(true);
      expect(Array.isArray(documented.modelValue), 'the modelValue is an Array').to.equal(true);

      documented.opened = true;
      await settle();
      const option = documented.formElements.find(entry => !entry.checked);
      expect(option, 'there is an option that is not chosen yet').to.not.equal(undefined);
      option.click();
      await settle();
      expect(documented.opened, 'choosing an option keeps the listbox open').to.equal(true);
      expect(documented.modelValue, 'the chosen value is in the modelValue array').to.include(
        option.choiceValue,
      );
    },
  },

  // docs: "## Validation" (use-cases.md:346)
  'use-case/combobox--validation': {
    kind: 'behaviour',
    documented:
      'with a Required validator an empty combobox has an error, and a value matching an option clears it',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);
      const labels = documented.formElements.map(option => String(option.choiceValue));
      expect(labels.length, 'the combobox has options').to.be.above(0);
      const type = async text => {
        input.focus();
        const key = text === '' ? 'Backspace' : text.slice(-1);
        input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
        input.value = text;
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        input.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true, composed: true }));
        await settle();
      };

      await type('');
      documented.submitted = true;
      await documented.feedbackComplete;
      expect(documented.hasFeedbackFor, 'an empty combobox has an error (Required)').to.include(
        'error',
      );

      await type(labels[0]);
      await documented.feedbackComplete;
      expect(documented.hasFeedbackFor, 'a value matching an option has no error').to.not.include(
        'error',
      );
    },
  },

  // docs: "## Invoker button" (use-cases.md:362). The button in the suffix slot toggles the listbox.
  'use-case/combobox--invoker-button': {
    kind: 'behaviour',
    documented:
      'a button in the suffix slot toggles the listbox open and closed when clicked',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const button = within(documented, 'button[slot="suffix"]')[0];
      expect(button, 'the combobox has a button in the suffix slot').to.not.equal(undefined);

      const before = documented.opened;
      button.click();
      await settle();
      expect(documented.opened, 'the invoker button toggles the listbox').to.equal(!before);
      button.click();
      await settle();
      expect(documented.opened, 'a second click toggles it back').to.equal(before);
    },
  },

  // docs: "## Server interaction" (use-cases.md:383). The options arrive later from a server, and when
  // they are rendered into the combobox the autocompletion runs on the textbox value.
  'use-case/combobox--server-interaction': {
    kind: 'behaviour',
    documented:
      'options fetched after typing are rendered into the combobox, and the textbox is then autocompleted with the first option that begins with the typed text',
    // There is no server in the sandbox, so a file that fetches from a real endpoint (fetch('/api/search?q=c'))
    // could never get an answer, while the docs' simulated fetchMyData passed: the spec measured where the data
    // came from, not what the combobox does with it. For the duration of the check, fetch answers every request
    // the way the docs' server does: after a delay, with a JSON array of option strings. It is restored after.
    check: async ({ documented, within, settle, expect }) => {
      const realFetch = window.fetch;
      const answer = ['Apple', 'Celery', 'Cherry', 'Chicory', 'Lemon'];
      window.fetch = async () => {
        await new Promise(resolve => setTimeout(resolve, 200));
        return new Response(JSON.stringify(answer), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      };
      try {
        await settle();
        const input = within(documented, 'input')[0];
        expect(input, 'the combobox has a textbox').to.not.equal(undefined);

        input.focus();
        input.dispatchEvent(new KeyboardEvent('keydown', { key: 'c', bubbles: true, composed: true }));
        input.value = 'c';
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        input.dispatchEvent(new KeyboardEvent('keyup', { key: 'c', bubbles: true, composed: true }));
        await settle();
        // The server answer arrives asynchronously; wait for the textbox to be completed (up to 6 seconds).
        const deadline = Date.now() + 6000;
        while (input.value.toLowerCase() === 'c' && Date.now() < deadline) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
        await settle();
        const begins = documented.formElements
          .map(option => String(option.choiceValue))
          .find(label => label.toLowerCase().startsWith('c'));
        expect(begins, 'the server answer contains an option that begins with the typed text').to.not.equal(
          undefined,
        );
        expect(input.value, 'the rendered options autocomplete the textbox').to.equal(begins);
      } finally {
        window.fetch = realFetch;
      }
    },
  },

  // docs: "## Complex options" (use-cases.md:459). The choiceValue stays a simple string, and the
  // data-key element of an option carries the highlighted match.
  'use-case/combobox--complex-options': {
    kind: 'behaviour',
    documented:
      'each option keeps a string choiceValue and its data-key element is highlighted with the matching text when typing',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);
      const options = documented.formElements;
      expect(options.length, 'the combobox has options').to.be.above(0);
      for (const option of options) {
        expect(option.choiceValue, 'the choiceValue is a simple string, not a complex object').to.be.a(
          'string',
        );
        expect(within(option, '[data-key]').length, 'the label element is tagged data-key').to.be.above(0);
      }

      const target = options[0];
      const typed = String(target.choiceValue).slice(0, 2);
      input.focus();
      input.dispatchEvent(new KeyboardEvent('keydown', { key: typed.slice(-1), bubbles: true, composed: true }));
      input.value = typed;
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new KeyboardEvent('keyup', { key: typed.slice(-1), bubbles: true, composed: true }));
      await settle();
      expect(target.getAttribute('aria-hidden'), 'the matching option is listed').to.not.equal('true');
      const key = within(target, '[data-key]')[0];
      expect(key.textContent, 'the data-key element shows the label').to.include(
        String(target.choiceValue),
      );
      const highlighted = within(key, 'b').map(part => part.textContent.toLowerCase());
      expect(highlighted, 'the typed text is highlighted in the data-key element').to.include(
        typed.toLowerCase(),
      );
    },
  },

  // docs: "## Listbox compatibility" (use-cases.md:526). The listbox API of the combobox works on it:
  // its options are listbox options and the listbox checked index drives the modelValue.
  'use-case/combobox--listbox-compatibility': {
    kind: 'behaviour',
    documented:
      'the listbox options and checked index of the combobox work as they do on a listbox, so setting the checked index sets the modelValue',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const options = documented.formElements;
      expect(options.length, 'the combobox has listbox options').to.be.above(1);
      documented.setCheckedIndex(1);
      await settle();
      expect(documented.checkedIndex, 'the listbox checked index is applied').to.equal(1);
      expect(documented.modelValue, 'the modelValue follows the checked option').to.equal(
        options[1].choiceValue,
      );
    },
  },

  // Hand-authored scenario (goal: narrow a long list by typing). Describes the Autocomplete section's
  // list filtering: typing lists only the options that contain the typed text, and the list is open.
  'use-case/combobox--narrow-a-long-list-by-typing': {
    kind: 'behaviour',
    documented:
      'typing in the combobox opens its list and narrows it to the options that contain the typed text, keeping the target option',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);
      const labels = documented.formElements.map(option => String(option.choiceValue));
      expect(labels.length, 'the combobox has options').to.be.above(2);
      const target = labels[0];
      const typed = target.slice(1, 3);

      input.focus();
      input.dispatchEvent(new KeyboardEvent('keydown', { key: typed.slice(-1), bubbles: true, composed: true }));
      input.value = typed;
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new KeyboardEvent('keyup', { key: typed.slice(-1), bubbles: true, composed: true }));
      await settle();
      expect(documented.opened, 'typing opens the list').to.equal(true);
      const listed = documented.formElements
        .filter(option => option.getAttribute('aria-hidden') !== 'true')
        .map(option => String(option.choiceValue));
      expect(listed, 'the option that contains the typed text is still listed').to.include(target);
      expect(listed.length, 'the list is narrowed by the typed text').to.be.below(labels.length);
      for (const label of listed) {
        expect(label.toLowerCase(), 'every listed option contains the typed text').to.include(
          typed.toLowerCase(),
        );
      }
    },
  },

  // Hand-authored scenario (goal: suggest while you type from a fixed list). Describes the Autocomplete
  // section's completion: typing the start of an option completes the textbox with the rest of it,
  // selected, and the option becomes the value.
  'use-case/combobox--suggest-while-you-type': {
    kind: 'behaviour',
    documented:
      'typing the start of an option completes the textbox with the rest of that option, selected, and the completed option becomes the modelValue',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the combobox has a textbox').to.not.equal(undefined);
      const labels = documented.formElements.map(option => String(option.choiceValue));
      expect(labels.length, 'the suggestions come from options in the combobox').to.be.above(0);
      const target = labels[0];
      const typed = target.slice(0, 2);

      input.focus();
      input.dispatchEvent(new KeyboardEvent('keydown', { key: typed.slice(-1), bubbles: true, composed: true }));
      input.value = typed;
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new KeyboardEvent('keyup', { key: typed.slice(-1), bubbles: true, composed: true }));
      await settle();
      expect(input.value, 'the textbox is completed with the suggestion').to.equal(target);
      expect(input.selectionStart, 'the suggested remainder is selected').to.equal(typed.length);
      expect(documented.modelValue, 'the suggested option is the value').to.equal(target);
    },
  },
};
