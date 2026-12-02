/**
 * Behaviour entries for the documented use cases of `lion-tooltip`
 * (`docs/components/tooltip/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const tooltipBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## invokerRelation" (use-cases.md:21)
  'use-case/tooltip--invokerrelation': {
    kind: 'behaviour',
    documented:
      'the invoker is described by the content by default, and labelled by it when invokerRelation is label',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const invoker = within(documented, '[slot="invoker"]')[0];
      const content = within(documented, '[slot="content"]')[0];
      expect(invoker, 'the tooltip has an invoker').to.not.equal(undefined);
      expect(content, 'the tooltip has content').to.not.equal(undefined);
      const fresh = document.createElement(documented.localName);
      expect(fresh.invokerRelation, 'the default relation is description').to.equal('description');

      const relation = documented.config.invokerRelation ?? documented.invokerRelation;
      expect(content.id, 'the content has an id').to.be.a('string').and.not.equal('');
      if (relation === 'label') {
        expect(invoker.getAttribute('aria-labelledby'), 'the invoker is labelled by the content').to.equal(
          content.id,
        );
        expect(invoker.getAttribute('aria-describedby'), 'the invoker is not described by the content').to.equal(
          null,
        );
      } else {
        expect(invoker.getAttribute('aria-describedby'), 'the invoker is described by the content').to.equal(
          content.id,
        );
        expect(invoker.getAttribute('aria-labelledby'), 'the invoker is not labelled by the content').to.equal(
          null,
        );
      }
    },
  },

  // docs: "## Placements" (use-cases.md:44)
  'use-case/tooltip--placements': {
    kind: 'behaviour',
    documented:
      'config.popperConfig.placement puts the content on the chosen side of the invoker (top, bottom, left or right)',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const until = async predicate => {
        for (let i = 0; i < 150 && !predicate(); i += 1) {
          await new Promise(resolve => setTimeout(resolve, 20));
        }
      };
      const invoker = within(documented, '[slot="invoker"]')[0];
      const content = within(documented, '[slot="content"]')[0];
      expect(invoker, 'the tooltip has an invoker').to.not.equal(undefined);
      expect(content, 'the tooltip has content').to.not.equal(undefined);
      // Room on every side of the invoker, so Popper does not flip the placement.
      invoker.style.margin = '150px';

      const placements = ['top', 'bottom', 'left', 'right'];
      for (const placement of placements) {
        documented.config = { popperConfig: { placement } };
        if (documented.opened) {
          documented.opened = false;
          await until(() => !documented.opened);
        }
        documented.opened = true;
        await until(() => documented.opened && content.getClientRects().length > 0);
        await settle();
        const c = content.getBoundingClientRect();
        const i = invoker.getBoundingClientRect();
        const onSide = {
          top: c.bottom <= i.top + 1,
          bottom: c.top >= i.bottom - 1,
          left: c.right <= i.left + 1,
          right: c.left >= i.right - 1,
        }[placement];
        expect(onSide, `placement ${placement} puts the content on the ${placement} of the invoker`).to.equal(
          true,
        );
      }
      documented.opened = false;
    },
  },

  // docs: "## Override Popper configuration" (use-cases.md:86)
  'use-case/tooltip--override-popper-configuration': {
    kind: 'behaviour',
    documented:
      'a popperConfig with placement bottom-start, fixed strategy and an offset modifier places the content below the invoker, start-aligned, 4px away',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const until = async predicate => {
        for (let i = 0; i < 150 && !predicate(); i += 1) {
          await new Promise(resolve => setTimeout(resolve, 20));
        }
      };
      const invoker = within(documented, '[slot="invoker"]')[0];
      const content = within(documented, '[slot="content"]')[0];
      expect(invoker, 'the tooltip has an invoker').to.not.equal(undefined);
      expect(content, 'the tooltip has content').to.not.equal(undefined);
      invoker.style.margin = '150px';

      documented.config = {
        popperConfig: {
          placement: 'bottom-start',
          strategy: 'fixed',
          modifiers: [{ name: 'offset', options: { offset: [0, 4] }, enabled: true }],
        },
      };
      if (documented.opened) {
        documented.opened = false;
        await until(() => !documented.opened);
      }
      documented.opened = true;
      await until(() => documented.opened && content.getClientRects().length > 0);
      await settle();
      const c = content.getBoundingClientRect();
      const i = invoker.getBoundingClientRect();
      expect(c.top, 'the content is below the invoker').to.be.at.least(i.bottom - 1);
      expect(c.top - i.bottom, 'the offset modifier keeps 4px between invoker and content').to.be.closeTo(4, 2);
      expect(c.left, 'bottom-start aligns the content with the invoker start').to.be.closeTo(i.left, 2);
      documented.opened = false;
    },
  },

  // docs: "## Mobile: longpress" (use-cases.md:150)
  'use-case/tooltip--mobile-longpress': {
    kind: 'behaviour',
    documented:
      'on hover-capable devices hover and focus show the tooltip; on touch-only devices a 500ms long-press on the invoker shows it',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const until = async predicate => {
        for (let i = 0; i < 150 && !predicate(); i += 1) {
          await new Promise(resolve => setTimeout(resolve, 20));
        }
      };
      const invoker = within(documented, '[slot="invoker"]')[0];
      expect(invoker, 'the tooltip has an invoker').to.not.equal(undefined);
      const hoverCapable = window.matchMedia('(hover: hover)').matches;

      if (hoverCapable) {
        invoker.dispatchEvent(new Event('mouseenter'));
        await until(() => documented.opened);
        expect(documented.opened, 'hovering the invoker shows the tooltip').to.equal(true);
        invoker.dispatchEvent(new Event('mouseleave'));
        await until(() => !documented.opened);
        expect(documented.opened, 'leaving the invoker hides the tooltip').to.equal(false);

        invoker.dispatchEvent(new Event('focusin'));
        await until(() => documented.opened);
        expect(documented.opened, 'focusing the invoker shows the tooltip').to.equal(true);
        invoker.dispatchEvent(new Event('focusout'));
        await until(() => !documented.opened);
        expect(documented.opened, 'blurring the invoker hides the tooltip').to.equal(false);
      } else {
        invoker.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', bubbles: true }));
        await new Promise(resolve => setTimeout(resolve, 700));
        expect(documented.opened, 'a 500ms long-press shows the tooltip').to.equal(true);
        invoker.dispatchEvent(new PointerEvent('pointerup', { pointerType: 'touch', bubbles: true }));
        await until(() => !documented.opened);
        expect(documented.opened, 'releasing the long-press hides the tooltip').to.equal(false);
      }
    },
  },

  // docs: "## Arrow" (use-cases.md:205)
  'use-case/tooltip--arrow': {
    kind: 'behaviour',
    documented: 'the arrow is off by default, and has-arrow (hasArrow) shows it',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const arrow = within(documented.shadowRoot, '.arrow')[0];
      expect(arrow, 'the tooltip renders an arrow element').to.not.equal(undefined);
      const fresh = document.createElement(documented.localName);
      expect(fresh.hasArrow, 'the arrow is disabled by default').to.equal(false);

      const original = documented.hasArrow;
      const shown = () => getComputedStyle(arrow).display !== 'none';
      documented.hasArrow = true;
      await settle();
      expect(shown(), 'hasArrow shows the arrow').to.equal(true);
      documented.hasArrow = false;
      await settle();
      expect(shown(), 'without hasArrow the arrow is hidden').to.equal(false);
      documented.hasArrow = original;
      await settle();
    },
  },
};
