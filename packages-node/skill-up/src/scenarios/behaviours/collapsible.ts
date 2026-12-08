/**
 * Behaviour entries for the documented use cases of `lion-collapsible`
 * (`docs/components/collapsible/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const collapsibleBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Default open" (use-cases.md:20)
  'use-case/collapsible--default-open': {
    kind: 'behaviour',
    documented: 'a collapsible with the opened attribute is open on mount and its content is shown',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.opened, 'the collapsible is open by default').to.equal(true);
      const content = documented.querySelector('[slot="content"]');
      expect(content, 'the collapsible has a content element').to.not.equal(null);
      expect(getComputedStyle(content).display, 'the content is shown').to.not.equal('none');
    },
  },

  // docs: "## Methods" (use-cases.md:36)
  'use-case/collapsible--methods': {
    kind: 'behaviour',
    documented:
      'show() opens and hide() closes the extra content, and toggle() flips between the two states',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const content = documented.querySelector('[slot="content"]');
      expect(content, 'the collapsible has a content element').to.not.equal(null);

      documented.hide();
      await settle();
      expect(documented.opened, 'hide() closes the collapsible').to.equal(false);
      expect(getComputedStyle(content).display, 'hide() hides the content').to.equal('none');

      documented.show();
      await settle();
      expect(documented.opened, 'show() opens the collapsible').to.equal(true);
      expect(getComputedStyle(content).display, 'show() shows the content').to.not.equal('none');

      documented.toggle();
      await settle();
      expect(documented.opened, 'toggle() closes an open collapsible').to.equal(false);
      documented.toggle();
      await settle();
      expect(documented.opened, 'toggle() opens a closed collapsible').to.equal(true);
    },
  },

  // docs: "## Events" (use-cases.md:67)
  'use-case/collapsible--events': {
    kind: 'behaviour',
    documented:
      'opened-changed is dispatched on the collapsible each time the invoker opens or closes it',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const invoker = documented.querySelector('[slot="invoker"]');
      expect(invoker, 'the collapsible has an invoker').to.not.equal(null);
      const states = [];
      documented.addEventListener('opened-changed', () => {
        states.push(documented.opened);
      });

      invoker.click();
      await settle();
      expect(states, 'the first invoker click dispatches opened-changed').to.deep.equal([
        documented.opened,
      ]);
      const openedState = documented.opened;

      invoker.click();
      await settle();
      expect(states.length, 'the second invoker click dispatches opened-changed again').to.equal(2);
      expect(documented.opened, 'the second click reverses the state').to.equal(!openedState);
      expect(states[1], 'the event reports the new state').to.equal(documented.opened);
    },
  },
};
