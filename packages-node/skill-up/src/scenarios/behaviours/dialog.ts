/**
 * Behaviour entries for the documented use cases of `lion-dialog`
 * (`docs/components/dialog/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const dialogBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Alert dialog" (use-cases.md:37)
  'use-case/dialog--alert-dialog': {
    kind: 'behaviour',
    documented:
      'with is-alert-dialog the content has role alertdialog, the invoker opens it and its answer closes it',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const until = async predicate => {
        for (let i = 0; i < 150 && !predicate(); i += 1) {
          await new Promise(resolve => setTimeout(resolve, 20));
        }
      };
      const invoker = within(documented, '[slot="invoker"]')[0];
      const content = within(documented, '[slot="content"]')[0];
      expect(invoker, 'the dialog has an invoker').to.not.equal(undefined);
      expect(content, 'the dialog has content').to.not.equal(undefined);
      expect(documented.isAlertDialog, 'is-alert-dialog is set').to.equal(true);
      expect(content.getAttribute('role'), 'the content is an alertdialog').to.equal('alertdialog');

      invoker.click();
      await until(() => documented.opened);
      await settle();
      expect(documented.opened, 'the invoker opens the dialog').to.equal(true);
      expect(content.getClientRects().length, 'the content is displayed when opened').to.be.above(0);
      expect(content.getAttribute('role'), 'the opened content is still an alertdialog').to.equal(
        'alertdialog',
      );

      const answer = within(content, 'button')[0];
      expect(answer, 'the alert offers a button that answers it').to.not.equal(undefined);
      answer.dispatchEvent(new Event('close-overlay', { bubbles: true }));
      await until(() => !documented.opened);
      expect(documented.opened, 'answering closes the dialog').to.equal(false);
    },
  },

  // docs: "## External trigger" (use-cases.md:69)
  'use-case/dialog--external-trigger': {
    kind: 'behaviour',
    documented:
      'the opened property opens and closes the dialog from outside, and opened-changed reports each change',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const until = async predicate => {
        for (let i = 0; i < 150 && !predicate(); i += 1) {
          await new Promise(resolve => setTimeout(resolve, 20));
        }
      };
      const content = within(documented, '[slot="content"]')[0];
      expect(content, 'the dialog has content').to.not.equal(undefined);
      const reported = [];
      documented.addEventListener('opened-changed', ev => reported.push(ev.detail.opened));

      documented.opened = true;
      await until(() => content.getClientRects().length > 0);
      await settle();
      expect(documented.opened, 'setting opened from outside opens the dialog').to.equal(true);
      expect(documented.hasAttribute('opened'), 'the opened state is reflected as an attribute').to.equal(
        true,
      );
      expect(content.getClientRects().length, 'the content is displayed').to.be.above(0);
      expect(reported, 'opened-changed reports the opening').to.include(true);

      content.dispatchEvent(new Event('close-overlay', { bubbles: true }));
      await until(() => !documented.opened);
      await settle();
      expect(documented.opened, 'closing from inside the dialog closes it').to.equal(false);
      expect(reported, 'opened-changed reports the closing').to.include(false);
    },
  },

  // docs: "## Placement overrides" (use-cases.md:114)
  'use-case/dialog--placement-overrides': {
    kind: 'behaviour',
    documented:
      'config.viewportConfig.placement positions the dialog, here bottom-right puts the content in the bottom-right quarter',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const until = async predicate => {
        for (let i = 0; i < 150 && !predicate(); i += 1) {
          await new Promise(resolve => setTimeout(resolve, 20));
        }
      };
      const content = within(documented, '[slot="content"]')[0];
      expect(content, 'the dialog has content').to.not.equal(undefined);

      documented.config = { viewportConfig: { placement: 'bottom-right' } };
      documented.opened = true;
      await until(() => content.getClientRects().length > 0);
      await settle();
      expect(documented.opened, 'the dialog opens').to.equal(true);
      const rect = content.getBoundingClientRect();
      expect(rect.left, 'bottom-right: the content starts in the right half').to.be.at.least(
        window.innerWidth / 2,
      );
      expect(rect.top, 'bottom-right: the content starts in the bottom half').to.be.at.least(
        window.innerHeight / 2,
      );
    },
  },

  // docs: "## Other overrides" (use-cases.md:157)
  'use-case/dialog--other-overrides': {
    kind: 'behaviour',
    documented:
      'the configured dialog has no backdrop, hides on Escape, prevents scrolling while opened, and focuses the body when hiding',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const until = async predicate => {
        for (let i = 0; i < 150 && !predicate(); i += 1) {
          await new Promise(resolve => setTimeout(resolve, 20));
        }
      };
      const invoker = within(documented, '[slot="invoker"]')[0];
      const content = within(documented, '[slot="content"]')[0];
      expect(invoker, 'the dialog has an invoker').to.not.equal(undefined);
      const wrapper = within(documented.shadowRoot, '[data-overlay-outer-wrapper]')[0];
      expect(Boolean(wrapper), 'the overlay wrapper is rendered').to.equal(true);

      invoker.focus();
      invoker.click();
      await until(() => content.getClientRects().length > 0);
      await settle();
      expect(documented.opened, 'the invoker opens the dialog').to.equal(true);
      expect(
        Boolean(wrapper.querySelector('.overlays__backdrop')),
        'the dialog has no backdrop',
      ).to.equal(false);
      expect(getComputedStyle(document.body).overflow, 'scrolling is prevented while opened').to.equal(
        'hidden',
      );

      content.dispatchEvent(
        new KeyboardEvent('keyup', { key: 'Escape', bubbles: true, composed: true }),
      );
      await until(() => !documented.opened);
      await settle();
      expect(documented.opened, 'Escape hides the dialog').to.equal(false);
      expect(getComputedStyle(document.body).overflow, 'scrolling is allowed again when hidden').to.not.equal(
        'hidden',
      );
      expect(
        document.activeElement?.localName,
        'hiding focuses the body, not the invoker',
      ).to.equal('body');
    },
  },
};
