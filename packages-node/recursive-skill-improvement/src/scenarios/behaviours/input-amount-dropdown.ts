/**
 * Behaviour entries for the documented use cases of `lion-input-amount-dropdown`
 * (`docs/components/input-amount-dropdown/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputAmountDropdownBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Input Amount Dropdown" (use-cases.md:22)
  'use-case/input-amount-dropdown--input-amount-dropdown': {
    kind: 'behaviour',
    documented:
      'without allowedCurrencies the dropdown lists all currencies, including common ones like EUR and USD',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.allowedCurrencies ?? [], 'no allowed currencies are configured').to.have.length(
        0,
      );
      const select = within(documented, 'select')[0];
      expect(select, 'the dropdown is a select').to.not.equal(undefined);
      const values = [...select.options].map(option => option.value);
      expect(values, 'the dropdown lists many currencies').to.have.length.above(50);
      expect(values, 'the dropdown lists EUR').to.include('EUR');
      expect(values, 'the dropdown lists USD').to.include('USD');
    },
  },

  // docs: "## Allowed currencies" (use-cases.md:40)
  'use-case/input-amount-dropdown--allowed-currencies': {
    kind: 'behaviour',
    documented: 'when allowedCurrencies is set, the dropdown lists only those currencies',
    check: async ({ documented, within, settle, expect }) => {
      documented.allowedCurrencies = ['EUR', 'GBP'];
      await settle();
      const select = within(documented, 'select')[0];
      expect(select, 'the dropdown is a select').to.not.equal(undefined);
      const values = [...select.options].map(option => option.value).sort();
      expect(values, 'the dropdown lists exactly the allowed currencies').to.deep.equal([
        'EUR',
        'GBP',
      ]);
    },
  },

  // docs: "## Preferred currencies" (use-cases.md:59)
  'use-case/input-amount-dropdown--preferred-currencies': {
    kind: 'behaviour',
    documented:
      'the preferred currencies are listed on top of the dropdown, before the other allowed currencies',
    check: async ({ documented, within, settle, expect }) => {
      documented.allowedCurrencies = ['EUR', 'GBP', 'USD', 'JPY'];
      documented.preferredCurrencies = ['USD', 'JPY'];
      await settle();
      const select = within(documented, 'select')[0];
      expect(select, 'the dropdown is a select').to.not.equal(undefined);
      const values = [...select.options].map(option => option.value);
      expect(values.slice(0, 2).sort(), 'the preferred currencies come first').to.deep.equal([
        'JPY',
        'USD',
      ]);
      expect(values.slice(2).sort(), 'the other allowed currencies follow').to.deep.equal([
        'EUR',
        'GBP',
      ]);
    },
  },

  // docs: "## Suffix or prefix" (use-cases.md:78). The prose says "Subclassers can decide the dropdown location
  // via _dropdownSlot, this can be set to either suffix or prefix". The prompt establishes that mechanism, so
  // two things are demanded of the file:
  //   - static: the file writes _dropdownSlot to suffix or prefix (`checks` below), so doing nothing fails;
  //   - behaviour: every dropdown it renders sits in the slot its own _dropdownSlot names. A value assigned
  //     after connect, or one the slot mixin ignores, sets the property and renders nowhere else, so it fails.
  // The prompt does not say WHICH slot, so the behaviour check does not demand suffix over prefix.
  'use-case/input-amount-dropdown--suffix-or-prefix': {
    kind: 'behaviour',
    documented: 'every dropdown the component renders sits in the slot that its _dropdownSlot names',
    check: async ({ documentedAll, settle, expect }) => {
      await settle();
      expect(documentedAll.length, 'the produced component renders a dropdown').to.be.above(0);
      for (const dropdown of documentedAll) {
        await dropdown.updateComplete;
        const named = dropdown._dropdownSlot;
        // renderAsDirectHostChild: the dropdown's root <select> is appended to the host and carries the slot.
        const select = [...dropdown.children].find(child => child.localName === 'select');
        expect(select, 'the dropdown renders its <select> as a direct child').to.not.equal(undefined);
        expect(select.getAttribute('slot'), 'the dropdown sits in the slot _dropdownSlot names').to.equal(
          named,
        );
      }
    },
    checks: target => [
      {
        type: 'matches',
        file: target,
        pattern: "_dropdownSlot\\s*=\\s*['\"](?:suffix|prefix)['\"]",
        description: 'sets _dropdownSlot to suffix or prefix',
      },
    ],
  },
};
