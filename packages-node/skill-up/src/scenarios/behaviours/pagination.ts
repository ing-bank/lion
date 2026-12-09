/**
 * Behaviour entries for the documented use cases of `lion-pagination`
 * (`docs/components/pagination/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const paginationBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Without current defined" (use-cases.md:20)
  'use-case/pagination--without-current-defined': {
    kind: 'behaviour',
    documented:
      'without a current value the pagination starts on page 1, and that page is marked as current in its page list',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.current, 'the pagination starts on page 1').to.equal(1);
      expect(documented.count, 'the pagination has a count').to.be.above(0);
      const pages = within(documented, 'button').filter(button => /^\d+$/.test(button.textContent.trim()));
      const first = pages.find(button => button.textContent.trim() === '1');
      expect(first, 'page 1 is listed').to.not.equal(undefined);
      expect(first.getAttribute('aria-current'), 'page 1 is the current page').to.equal('true');
    },
  },

  // docs: "## Ensure a count value" (use-cases.md:28), including its "### Methods" and "### Event"
  // subsections, which share this section. The check sets count, current and page itself.
  'use-case/pagination--ensure-a-count-value': {
    kind: 'behaviour',
    documented:
      'without a count the pagination lists no pages; with a count, next, previous, first, last and goto move the current page and current-changed fires',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const pageButtons = () =>
        within(documented, 'button').filter(button => /^\d+$/.test(button.textContent.trim()));

      documented.count = 0;
      await settle();
      expect(pageButtons().length, 'a pagination without a count lists no pages').to.equal(0);

      documented.count = 100;
      documented.current = 75;
      await settle();

      documented.previous();
      await settle();
      expect(documented.current, 'previous() goes back one page').to.equal(74);
      documented.next();
      await settle();
      expect(documented.current, 'next() goes forward one page').to.equal(75);
      documented.first();
      await settle();
      expect(documented.current, 'first() goes to the first page').to.equal(1);
      documented.last();
      await settle();
      expect(documented.current, 'last() goes to the last page').to.equal(100);
      documented.goto(55);
      await settle();
      expect(documented.current, 'goto(55) goes to page 55').to.equal(55);

      const seen = [];
      documented.addEventListener('current-changed', ev => {
        seen.push(ev.target.current);
      });
      documented.first();
      await settle();
      const two = pageButtons().find(button => button.textContent.trim() === '2');
      expect(two, 'page 2 is listed').to.not.equal(undefined);
      two.click();
      await settle();
      expect(documented.current, 'clicking a page number goes to that page').to.equal(2);
      expect(seen.length, 'current-changed fired on a page change').to.be.above(0);
      expect(seen[seen.length - 1], 'the event carries the new current page').to.equal(2);
    },
  },
};
