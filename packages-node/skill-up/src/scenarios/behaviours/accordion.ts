/**
 * Behaviour entries for the documented use cases of `lion-accordion`
 * (`docs/components/accordion/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const accordionBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Default Accordion collapsed" (use-cases.md:21)
  'use-case/accordion--default-accordion-collapsed': {
    kind: 'behaviour',
    documented:
      'every accordion panel starts collapsed: its invoker is not expanded and its content is hidden',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const buttons = within(documented, 'button');
      expect(buttons.length, 'the accordion has invokers').to.be.above(0);
      expect(documented.expanded, 'no panel is expanded').to.deep.equal([]);
      for (const button of buttons) {
        expect(button.getAttribute('aria-expanded'), 'the invoker is collapsed').to.equal('false');
        const content = within(documented, '#' + CSS.escape(button.getAttribute('aria-controls')))[0];
        expect(content, 'the invoker controls a content element').to.not.equal(undefined);
        expect(getComputedStyle(content).display, 'the content is hidden').to.equal('none');
      }
    },
  },

  // docs: "## Expanded" (use-cases.md:58). The docs also say the accordion does not autoscroll the page
  // when a panel expands; that is not asserted here.
  'use-case/accordion--expanded': {
    kind: 'behaviour',
    documented:
      'several panels can be expanded at the same time: expanding a panel leaves the other open panels open',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const buttons = within(documented, 'button');
      expect(buttons.length, 'the accordion has at least two invokers').to.be.above(1);
      const [first, second] = buttons;
      if (second.getAttribute('aria-expanded') !== 'true') {
        second.click();
        await settle();
      }
      if (first.getAttribute('aria-expanded') === 'true') {
        first.click();
        await settle();
      }
      first.click();
      await settle();
      expect(first.getAttribute('aria-expanded'), 'the first panel expands').to.equal('true');
      expect(second.getAttribute('aria-expanded'), 'the second panel stays expanded').to.equal('true');
    },
  },

  // docs: "## Slots Order" (use-cases.md:95)
  'use-case/accordion--slots-order': {
    kind: 'behaviour',
    documented:
      'invokers and contents pair up by DOM order, so expanding an invoker shows only its own content',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const buttons = within(documented, 'button');
      expect(buttons.length, 'the accordion has at least two invokers').to.be.above(1);
      const controlled = buttons.map(button => button.getAttribute('aria-controls'));
      const contentIdsInDomOrder = Array.from(documented.children)
        .map(child => child.id)
        .filter(id => controlled.includes(id));
      expect(contentIdsInDomOrder, 'the i-th invoker controls the i-th content in DOM order').to.deep.equal(
        controlled,
      );

      const contents = controlled.map(id => within(documented, '#' + CSS.escape(id))[0]);
      buttons[0].click();
      await settle();
      expect(getComputedStyle(contents[0]).display, 'the first invoker shows its content').to.not.equal(
        'none',
      );
      expect(getComputedStyle(contents[1]).display, 'the other content stays hidden').to.equal('none');
    },
  },

  // docs: "## Multiline header" (use-cases.md:132)
  'use-case/accordion--multiline-header': {
    kind: 'behaviour',
    documented:
      'an invoker whose header wraps onto several lines is still a working header that expands its panel',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const button = within(documented, 'button')[0];
      expect(button, 'the accordion has an invoker').to.not.equal(undefined);
      const style = getComputedStyle(button);
      const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
      expect(button.getBoundingClientRect().height, 'the header wraps onto more than one line').to.be.above(
        lineHeight * 2,
      );
      button.click();
      await settle();
      expect(button.getAttribute('aria-expanded'), 'the multiline header expands its panel').to.equal(
        'true',
      );
    },
  },

  // docs: "## Exclusive" (use-cases.md:175)
  'use-case/accordion--exclusive': {
    kind: 'behaviour',
    documented:
      'with exclusive set, only one panel is expanded at a time: expanding another panel collapses the open one',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const [first, second] = within(documented, 'button');
      expect(second, 'the accordion has two invokers').to.not.equal(undefined);
      first.click();
      await settle();
      expect(first.getAttribute('aria-expanded'), 'the first panel expands').to.equal('true');
      second.click();
      await settle();
      expect(second.getAttribute('aria-expanded'), 'the second panel expands').to.equal('true');
      expect(first.getAttribute('aria-expanded'), 'the first panel collapses').to.equal('false');
      const expandedCount = within(documented, 'button').filter(
        button => button.getAttribute('aria-expanded') === 'true',
      ).length;
      expect(expandedCount, 'one panel is expanded at a time').to.equal(1);
    },
  },

  // docs: "## Distribute New Elements" (use-cases.md:214). The section shows a demo that appends or pushes a
  // new invoker and content into an accordion at runtime.
  'use-case/accordion--distribute-new-elements': {
    kind: 'behaviour',
    documented:
      'an invoker and content added at runtime, by DOM append or by rendering new markup, become a working panel',
    // The triggers are found by role, not by label: the prompt never states the labels, and the docs' second label
    // ("Push to tabs collection") is a leftover from the tabs docs. The demand is unchanged: two triggers (the docs
    // show appending DOM and pushing to the rendered collection), each adding an invoker whose panel works.
    // A button that adds nothing (a reset, a remove) is clicked and passed over, never counted.
    check: async ({ all, within, settle, expect }) => {
      await settle();
      const accordions = all('lion-accordion');
      expect(accordions.length, 'an accordion is rendered').to.be.above(0);
      const triggers = all('button').filter(button => !accordions.some(accordion => accordion.contains(button)));
      let adding = 0;
      for (const trigger of triggers) {
        const label = trigger.textContent.trim();
        const before = accordions.map(accordion => within(accordion, 'button').length);
        trigger.click();
        await settle();
        const grownIndex = accordions.findIndex(
          (accordion, index) => within(accordion, 'button').length > before[index],
        );
        if (grownIndex === -1) continue;
        adding += 1;
        const accordion = accordions[grownIndex];
        const buttons = within(accordion, 'button');
        const added = buttons[buttons.length - 1];
        added.click();
        await settle();
        expect(added.getAttribute('aria-expanded'), `"${label}": the added invoker expands its panel`).to.equal(
          'true',
        );
        const content = within(accordion, '#' + CSS.escape(added.getAttribute('aria-controls')))[0];
        expect(getComputedStyle(content).display, `"${label}": the added content is shown`).to.not.equal('none');
      }
      expect(adding, 'two buttons each add an invoker and content to an accordion').to.be.at.least(2);
    },
  },
};
