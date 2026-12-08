/**
 * Behaviour entries for the documented use cases of `lion-menu`
 * (`docs/components/menu/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const menuBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Default" (use-cases.md:24). The section has no prose: the example is a menu of menuitems,
  // with a nested lion-menu (Peek) that is disclosed from the data-invoker button placed before it.
  // Disclosure is reported on the invoker (aria-expanded); the nested menu's `opened` is not set.
  'use-case/menu--default': {
    kind: 'behaviour',
    documented:
      'the data-invoker button before a nested lion-menu is collapsed at first, and clicking it expands it and shows the nested menu',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const nested = within(documented, 'lion-menu')[0];
      expect(nested, 'the menu has a nested lion-menu').to.not.equal(undefined);
      const invoker = nested.previousElementSibling;
      expect(invoker?.hasAttribute('data-invoker'), 'the nested menu follows its data-invoker button').to.equal(
        true,
      );
      expect(invoker.getAttribute('aria-expanded'), 'the invoker is collapsed at first').to.equal('false');

      invoker.click();
      await settle();
      expect(invoker.getAttribute('aria-expanded'), 'clicking the invoker expands it').to.equal('true');
      expect(getComputedStyle(nested).display, 'the nested menu is shown').to.not.equal('none');
    },
  },

  // docs: "## Overflow" (use-cases.md:46). The heading has no prose and no example below it.
  'use-case/menu--overflow': {
    kind: 'minimum',
    documented: 'the section is an empty heading and documents no behaviour',
    reason: 'the section has no prose and no example, so it states no runtime behaviour to assert',
  },

  // docs: "## Attributes & Properties" (use-cases.md:48), whose only content is "### Bar" (use-cases.md:52)
  'use-case/menu--attributes-properties': {
    kind: 'behaviour',
    documented:
      'the bar attribute makes the menu an inline axis menu whose list node has role menubar',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.bar, 'the menu has the bar attribute').to.equal(true);
      expect(documented.axis, 'a bar has the inline axis').to.equal('inline');
      const list = documented.querySelector('[slot="list"]');
      expect(list, 'the menu has its list node').to.not.equal(null);
      expect(list.getAttribute('role'), 'the list node of a bar has role menubar').to.equal(
        'menubar',
      );
    },
  },
};
