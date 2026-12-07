/**
 * Behaviour entries for the documented use cases of `lion-input-tel-dropdown`
 * (`docs/components/input-tel-dropdown/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputTelDropdownBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Input Tel Dropdown" (use-cases.md:27)
  'use-case/input-tel-dropdown--input-tel-dropdown': {
    kind: 'behaviour',
    documented:
      'without allowedRegions the dropdown lists all regions, and choosing a region changes the dial code of the number',
    check: async ({ documented, within, settle, expect }) => {
      for (let i = 0; i < 300 && !documented._phoneUtil; i += 1) {
        await new Promise(resolve => setTimeout(resolve, 10));
      }
      await settle();
      expect(documented.allowedRegions ?? [], 'no allowed regions are configured').to.have.length(0);
      const select = within(documented, 'select')[0];
      expect(select, 'the dropdown is a select').to.not.equal(undefined);
      const values = [...select.options].map(option => option.value);
      expect(values, 'the dropdown lists all regions').to.have.length.above(50);
      expect(values, 'the dropdown lists NL').to.include('NL');
      expect(values, 'the dropdown lists BE').to.include('BE');

      documented.modelValue = '+31612345678';
      await settle();
      select.value = 'BE';
      select.dispatchEvent(new Event('change'));
      select.dispatchEvent(new Event('input'));
      await settle();
      expect(documented.activeRegion, 'the chosen region is the active region').to.equal('BE');
      expect(documented.modelValue, 'the dial code follows the chosen region').to.match(/^\+32/);
    },
  },

  // docs: "## Allowed regions" (use-cases.md:49)
  'use-case/input-tel-dropdown--allowed-regions': {
    kind: 'behaviour',
    documented: 'when allowedRegions is set, the dropdown lists only those regions',
    check: async ({ documented, within, settle, expect }) => {
      documented.allowedRegions = ['NL', 'DE', 'GB'];
      await settle();
      const select = within(documented, 'select')[0];
      expect(select, 'the dropdown is a select').to.not.equal(undefined);
      const values = [...select.options].map(option => option.value).sort();
      expect(values, 'the dropdown lists exactly the allowed regions').to.deep.equal([
        'DE',
        'GB',
        'NL',
      ]);
    },
  },

  // docs: "## Preferred regions" (use-cases.md:73)
  'use-case/input-tel-dropdown--preferred-regions': {
    kind: 'behaviour',
    documented:
      'the preferred regions are listed on top of the dropdown, before the other allowed regions',
    check: async ({ documented, within, settle, expect }) => {
      documented.allowedRegions = ['BE', 'CA', 'DE', 'GB', 'NL', 'US'];
      documented.preferredRegions = ['DE', 'NL'];
      await settle();
      const select = within(documented, 'select')[0];
      expect(select, 'the dropdown is a select').to.not.equal(undefined);
      const values = [...select.options].map(option => option.value);
      expect(values.slice(0, 2).sort(), 'the preferred regions come first').to.deep.equal([
        'DE',
        'NL',
      ]);
      expect(values.slice(2).sort(), 'the other allowed regions follow').to.deep.equal([
        'BE',
        'CA',
        'GB',
        'US',
      ]);
    },
  },

  // docs: "## Format" (use-cases.md:97). The strategies table (e164, international, rfc3966) and the
  // parentheses country code style.
  'use-case/input-tel-dropdown--format': {
    kind: 'behaviour',
    documented:
      'formatStrategy sets the displayed format (e164, international or rfc3966), and parentheses wraps the country code',
    check: async ({ documented, settle, expect }) => {
      for (let i = 0; i < 300 && !documented._phoneUtil; i += 1) {
        await new Promise(resolve => setTimeout(resolve, 10));
      }
      await settle();
      documented.modelValue = '+46707123456';
      await settle();
      const expected = {
        e164: '+46707123456',
        international: '+46 70 712 34 56',
        rfc3966: 'tel:+46-70-712-34-56',
      };
      for (const [strategy, text] of Object.entries(expected)) {
        documented.formatStrategy = strategy;
        await settle();
        expect(documented.value, `format-strategy ${strategy} formats the number`).to.equal(text);
      }

      documented.formatStrategy = 'e164';
      documented.formatCountryCodeStyle = 'parentheses';
      await settle();
      expect(documented.value, 'the country code is wrapped in parentheses').to.include('(+46)');
    },
  },
};
