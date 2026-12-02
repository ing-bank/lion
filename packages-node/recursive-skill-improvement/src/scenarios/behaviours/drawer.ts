/**
 * Behaviour entries for the documented use cases of `lion-drawer`
 * (`docs/components/drawer/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const drawerBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Positioning" (use-cases.md:32). The docs describe a default left drawer, and the
  // position property moving it to the top or the right.
  'use-case/drawer--positioning': {
    kind: 'behaviour',
    documented:
      'the drawer is on the left by default, position right reverses its headline row, and position top spans the full width',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const fresh = document.createElement(documented.localName);
      expect(fresh.position, 'a drawer is positioned on the left by default').to.equal('left');

      const original = documented.position;
      documented.position = 'right';
      await settle();
      expect(documented.getAttribute('position'), 'position is reflected as an attribute').to.equal(
        'right',
      );
      const headline = within(documented.shadowRoot, '.headline-container')[0];
      expect(headline, 'the drawer renders its headline row').to.not.equal(undefined);
      expect(getComputedStyle(headline).flexDirection, 'right: the invoker sits after the headline').to.equal(
        'row-reverse',
      );

      documented.position = 'top';
      await settle();
      const container = within(documented.shadowRoot, '.container')[0];
      expect(
        container.getBoundingClientRect().width,
        'top: the drawer spans the full width of its host',
      ).to.be.closeTo(documented.getBoundingClientRect().width, 1);

      documented.position = original;
      await settle();
    },
  },

  // docs: "## Opened" (use-cases.md:98)
  'use-case/drawer--opened': {
    kind: 'behaviour',
    documented: 'the opened attribute displays the drawer opened, with its content shown',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const content = within(documented, '[slot="content"]')[0];
      expect(content, 'the drawer has content').to.not.equal(undefined);
      expect(documented.hasAttribute('opened'), 'the opened attribute is set').to.equal(true);
      expect(documented.opened, 'the drawer is opened').to.equal(true);
      expect(content.getClientRects().length, 'the content is displayed').to.be.above(0);
    },
  },

  // docs: "## Methods" (use-cases.md:126)
  'use-case/drawer--methods': {
    kind: 'behaviour',
    documented:
      'show() opens the extra content, hide() closes it, and toggle() flips between the two',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const content = within(documented, '[slot="content"]')[0];
      const was = documented.opened;

      documented.hide();
      expect(documented.opened, 'hide() closes the content').to.equal(false);
      documented.show();
      await settle();
      expect(documented.opened, 'show() opens the content').to.equal(true);
      expect(content.getClientRects().length, 'the shown content is displayed').to.be.above(0);

      documented.toggle();
      expect(documented.opened, 'toggle() closes an opened drawer').to.equal(false);
      documented.toggle();
      expect(documented.opened, 'toggle() opens a closed drawer').to.equal(true);

      documented.opened = was;
      await settle();
    },
  },

  // docs: "## Events" (use-cases.md:167)
  'use-case/drawer--events': {
    kind: 'behaviour',
    documented:
      'opened-changed fires on the drawer each time the invoker opens or closes it',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const invoker = within(documented, '[slot="invoker"]')[0];
      expect(invoker, 'the drawer has an invoker').to.not.equal(undefined);
      const was = documented.opened;
      const events = [];
      documented.addEventListener('opened-changed', ev => {
        events.push(ev.target === documented);
      });

      invoker.click();
      await settle();
      expect(documented.opened, 'the invoker toggles the drawer').to.equal(!was);
      expect(events.length, 'opened-changed fired after the click').to.be.above(0);
      expect(events.every(Boolean), 'the event target is the drawer').to.equal(true);

      invoker.click();
      await settle();
      expect(documented.opened, 'a second click toggles it back').to.equal(was);
    },
  },
};
