/**
 * Behaviour entries for the documented use cases of `lion-input-tel`
 * (`docs/components/input-tel/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputTelBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Regions: some context" (use-cases.md:30). The section is background, but it states a rule
  // that can be asserted: the region is derived from the phone number (+34 is Spain).
  'use-case/input-tel--regions-some-context': {
    kind: 'behaviour',
    documented:
      'with no allowed regions, the active region is derived from the phone number (+34919930432 is ES)',
    check: async ({ documented, settle, expect }) => {
      for (let i = 0; i < 300 && !documented._phoneUtil; i += 1) {
        await new Promise(resolve => setTimeout(resolve, 10));
      }
      await settle();
      documented.allowedRegions = [];
      documented.modelValue = '+34919930432';
      await settle();
      expect(documented.activeRegion, 'the region is derived from the number').to.equal('ES');
    },
  },

  // docs: "## Allowed regions" (use-cases.md:139)
  'use-case/input-tel--allowed-regions': {
    kind: 'behaviour',
    documented:
      'the active region is restricted to allowedRegions, and with one allowed region it is always that region',
    check: async ({ documented, within, settle, expect }) => {
      for (let i = 0; i < 300 && !documented._phoneUtil; i += 1) {
        await new Promise(resolve => setTimeout(resolve, 10));
      }
      await settle();
      documented.allowedRegions = ['NL', 'BE', 'DE'];
      documented.modelValue = '+31612345678';
      await settle();
      expect(documented.activeRegion, 'an allowed region is derived from the number').to.equal('NL');

      documented.modelValue = '+46707123456';
      await settle();
      expect(documented.activeRegion, 'a region outside allowedRegions is not active').to.not.equal(
        'SE',
      );

      documented.allowedRegions = ['DE'];
      documented.modelValue = '+31612345678';
      await settle();
      expect(documented.activeRegion, 'one allowed region is always the active region').to.equal(
        'DE',
      );

      const input = within(documented, 'input')[0];
      input.value = '+32 6 1234 5678';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(documented.activeRegion, 'typing another region does not change it').to.equal('DE');
    },
  },

  // docs: "## Format" (use-cases.md:191). The format strategies table and the parentheses country code
  // style. The live format subsection is asserted too: typing formats the number as it is typed.
  'use-case/input-tel--format': {
    kind: 'behaviour',
    documented:
      'formatStrategy sets the displayed format (e164, international, national, significant, rfc3966), parentheses wraps the country code, and typing is formatted live',
    check: async ({ documented, within, settle, expect }) => {
      for (let i = 0; i < 300 && !documented._phoneUtil; i += 1) {
        await new Promise(resolve => setTimeout(resolve, 10));
      }
      await settle();
      documented.modelValue = '+46707123456';
      await settle();
      const expected = {
        e164: '+46707123456',
        international: '+46 70 712 34 56',
        national: '070-712 34 56',
        significant: '707123456',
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

      documented.formatCountryCodeStyle = 'default';
      documented.formatStrategy = 'international';
      documented.modelValue = undefined;
      await settle();
      const input = within(documented, 'input')[0];
      input.value = '+31';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      input.value = '+316';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(input.value, 'the partial number is formatted while typing').to.equal('+31 6');
    },
  },

  // docs: "## Active phone number type" (use-cases.md:292)
  'use-case/input-tel--active-phone-number-type': {
    kind: 'behaviour',
    documented:
      'activePhoneNumberType is derived from the text box value (a Dutch 06 number is mobile) and cannot be written',
    check: async ({ documented, settle, expect }) => {
      for (let i = 0; i < 300 && !documented._phoneUtil; i += 1) {
        await new Promise(resolve => setTimeout(resolve, 10));
      }
      await settle();
      documented.modelValue = '+31612345678';
      await settle();
      expect(documented.activePhoneNumberType, 'a Dutch 06 number is a mobile number').to.equal(
        'mobile',
      );

      documented.activePhoneNumberType = 'toll-free';
      await settle();
      expect(documented.activePhoneNumberType, 'the accessor is readonly').to.equal('mobile');
    },
  },
};
