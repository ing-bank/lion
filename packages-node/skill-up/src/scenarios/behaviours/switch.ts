/**
 * Behaviour entries for the documented use cases of `lion-switch`
 * (`docs/components/switch/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const switchBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Disabled" (use-cases.md:23)
  'use-case/switch--disabled': {
    kind: 'behaviour',
    documented: 'a disabled switch cannot be toggled by a click and keeps its checked state',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.disabled, 'the switch is disabled').to.equal(true);
      const button = within(documented, '[role="switch"]')[0];
      expect(button, 'the switch renders its toggle button').to.not.equal(undefined);
      const checkedBefore = documented.checked;
      button.click();
      await settle();
      expect(documented.checked, 'a click on a disabled switch does not toggle it').to.equal(
        checkedBefore,
      );
    },
  },

  // docs: "## Validation" (docs/components/switch/use-cases.md). The section's example shows an info
  // validator that is always displayed. The prompt says so ("illustrates how an info validation feedback
  // can be always displayed"), so the check asks for exactly that, with no interaction.
  'use-case/switch--validation': {
    kind: 'behaviour',
    documented:
      'an info validator shows its feedback on the switch without any interaction, and the message is laid out',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented, 'the switch renders').to.not.equal(undefined);
      expect(documented.touched, 'nothing has interacted with the switch').to.equal(false);
      const feedback = documented.querySelector('[data-tag-name="lion-validation-feedback"]');
      expect(feedback, 'the switch renders a validation feedback element').to.not.equal(null);
      await feedback.updateComplete;
      const [entry] = feedback.feedbackData ?? [];
      expect(entry && entry.type, 'the feedback is of type info').to.equal('info');
      const rendered = (feedback.shadowRoot ? feedback.shadowRoot.textContent : '')
        .replace(/\s+/g, ' ')
        .trim();
      if (typeof entry.message === 'string') {
        expect(rendered, 'the info message is rendered').to.include(entry.message.trim());
      }
      const box = feedback.getBoundingClientRect();
      expect(box.height, 'the info feedback is laid out, so it is visible').to.be.above(0);
    },
  },

  // docs: "## With model-value-changed handler" (use-cases.md:71)
  'use-case/switch--with-model-value-changed-handler': {
    kind: 'behaviour',
    documented:
      'model-value-changed is dispatched on the switch when it is toggled, and the switch then holds the new checked state',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const button = within(documented, '[role="switch"]')[0];
      expect(button, 'the switch renders its toggle button').to.not.equal(undefined);
      const seen = [];
      documented.addEventListener('model-value-changed', ev => {
        if (ev.target === documented) {
          seen.push(documented.checked);
        }
      });
      const before = documented.checked;
      button.click();
      await settle();
      expect(seen.length, 'model-value-changed fired on the switch').to.be.above(0);
      expect(documented.checked, 'the switch toggled').to.equal(!before);
      expect(seen[seen.length - 1], 'the event follows the toggled state').to.equal(!before);
    },
  },
};
