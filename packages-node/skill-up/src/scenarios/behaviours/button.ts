/**
 * Behaviour entries for the documented use cases of `lion-button`
 * (`docs/components/button/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const buttonBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## With click handler" (use-cases.md:22)
  'use-case/button--with-click-handler': {
    kind: 'behaviour',
    documented: 'a click, or Space or Enter pressed on the lion-button, fires click on it',
    check: async ({ documented, settle, expect }) => {
      await settle();
      let clicks = 0;
      documented.addEventListener('click', () => {
        clicks += 1;
      });
      documented.click();
      expect(clicks, 'a click fires click on the lion-button').to.equal(1);
      for (const key of ['Enter', ' ']) {
        documented.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
        documented.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true, composed: true }));
        await settle();
      }
      expect(clicks, 'Enter and Space each fire click on the lion-button').to.equal(3);
    },
  },

  // docs: "## Disabled button" (use-cases.md:32)
  'use-case/button--disabled-button': {
    kind: 'behaviour',
    documented:
      'a disabled lion-button is disabled: aria-disabled is set, it leaves the tab order and ignores the pointer',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.disabled, 'the button is disabled').to.equal(true);
      expect(documented.getAttribute('aria-disabled'), 'the button is aria-disabled').to.equal('true');
      expect(documented.getAttribute('tabindex'), 'the button leaves the tab order').to.equal('-1');
      expect(getComputedStyle(documented).pointerEvents, 'the pointer does not reach the button').to.equal(
        'none',
      );
    },
  },

  // docs: "## Minimum click area" (use-cases.md:38)
  'use-case/button--minimum-click-area': {
    kind: 'behaviour',
    documented: 'the clickable area of a lion-button is at least 44px by 44px, even when the button is small',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const area = getComputedStyle(documented, '::before');
      expect(parseFloat(area.height), 'the clickable area is at least 44px high').to.be.at.least(44);
      expect(parseFloat(area.width), 'the clickable area is at least 44px wide').to.be.at.least(44);
    },
  },

  // docs: "## Usage with native form" (use-cases.md:56). The section documents lion-button-submit and
  // lion-button-reset, not lion-button; the harness's documented element for this unit is lion-button.
  'use-case/button--usage-with-native-form': {
    kind: 'behaviour',
    documented:
      'clicking or pressing Enter or Space on lion-button-submit submits its form, and lion-button-reset resets the form fields',
    check: async ({ all, settle, expect }) => {
      await settle();
      const form = all('form')[0];
      const submit = all('lion-button-submit')[0];
      const reset = all('lion-button-reset')[0];
      expect(form, 'the example has a form').to.not.equal(undefined);
      expect(submit, 'the form has a lion-button-submit').to.not.equal(undefined);
      expect(reset, 'the form has a lion-button-reset').to.not.equal(undefined);

      let submits = 0;
      const onSubmit = event => {
        event.preventDefault();
        submits += 1;
      };
      form.addEventListener('submit', onSubmit);
      try {
        submit.click();
        await settle();
        expect(submits, 'a click on lion-button-submit submits the form').to.equal(1);
        for (const key of ['Enter', ' ']) {
          submit.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
          submit.dispatchEvent(new KeyboardEvent('keyup', { key, bubbles: true, composed: true }));
          await settle();
        }
        expect(submits, 'Enter and Space on lion-button-submit submit the form').to.equal(3);
      } finally {
        form.removeEventListener('submit', onSubmit);
      }

      const input = form.querySelector('input');
      expect(input, 'the form has an input').to.not.equal(undefined);
      input.value = 'changed';
      reset.click();
      await settle();
      expect(input.value, 'lion-button-reset resets the native field').to.equal(input.defaultValue);
    },
  },

  // docs: "## Considerations" (use-cases.md:93). The section is prose about the design; the runtime claim it
  // makes that can be asserted is the event target of a click on a lion-button.
  'use-case/button--considerations': {
    kind: 'behaviour',
    documented: 'a click on a lion-button reaches listeners with the lion-button itself as event target',
    check: async ({ documented, root, settle, expect }) => {
      await settle();
      let target;
      const listener = event => {
        target = event.target;
      };
      root.addEventListener('click', listener);
      try {
        documented.click();
        await settle();
      } finally {
        root.removeEventListener('click', listener);
      }
      // Identity as a boolean: on failure chai would print the element, and inspecting the DOM freezes the page,
      // so the failure was reported without a message.
      expect(target === documented, 'the click event targets the lion-button').to.equal(true);
      // The documented element is found by class, so it may be a LionButton subclass the docs also show
      // (lion-button-submit, lion-button-reset, in "Native form integration"). The claim is that the target is
      // the lion element and not the native button it renders, so that is what is asserted; the old tag check
      // (=== 'LION-BUTTON') rejected the subclasses although `target === documented` already holds.
      expect(target.tagName, 'the event target is the lion element, not a native button').to.not.equal('BUTTON');
    },
  },

  // docs: "## Icon button" (use-cases.md:131)
  'use-case/button--icon-button': {
    kind: 'behaviour',
    documented: 'a lion-button can show an svg icon next to its text',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(within(documented, 'svg').length, 'the button renders an svg icon').to.be.above(0);
      expect(documented.textContent.trim(), 'the button also has text').to.not.equal('');
    },
  },

  // docs: "## Icon only button" (use-cases.md:137)
  'use-case/button--icon-only-button': {
    kind: 'behaviour',
    documented: 'an icon-only lion-button renders its svg icon without text and carries an aria-label',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(within(documented, 'svg').length, 'the button renders an svg icon').to.be.above(0);
      expect(documented.textContent.trim(), 'the button has no text, only the icon').to.equal('');
      expect(documented.getAttribute('aria-label'), 'the button has an accessible name')
        .to.be.a('string')
        .and.not.equal('');
    },
  },

  // docs: "## Multiple buttons inline" (use-cases.md:145)
  'use-case/button--multiple-buttons-inline': {
    kind: 'behaviour',
    documented: 'several lion-buttons placed one after another sit inline, on the same row',
    check: async ({ all, settle, expect }) => {
      await settle();
      const buttons = all('lion-button');
      expect(buttons.length, 'several buttons are rendered').to.be.above(1);
      const rects = buttons.map(button => button.getBoundingClientRect());
      for (let i = 1; i < buttons.length; i += 1) {
        expect(Math.abs(rects[i].top - rects[0].top), 'the buttons share a row').to.be.below(1);
        expect(rects[i].left, 'the buttons follow each other on the row').to.be.at.least(rects[i - 1].right - 1);
      }
    },
  },
};
