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
    // Which element each claim is checked on. The docs show two configurations: a strategy example (strategies
    // switched at runtime, no country-code style) and a parentheses example (format-country-code-style set in
    // the markup, default strategy). A produced file often renders both. The strategy table is checked on an
    // element without the parentheses style (with it, e164 reads "(+46)707123456"), and the parentheses claim on
    // the element the file configured with it, at mount, as the docs do, before anything is changed at runtime.
    // Only when no element is configured with parentheses is the style set at runtime, with the docs' default
    // strategy. The previous spec always used the first element and set e164 + parentheses at runtime: a file
    // whose first element starts as `national` failed although its parentheses element was never looked at.
    // Live format starts from the docs' state ('+31' in the field, then '6' typed). The previous spec typed '+31'
    // and then wrote '+316' over the reflected '+31 ': same length, so it was no keystroke and nothing formats.
    check: async ({ documented, documentedAll, within, settle, expect }) => {
      for (let i = 0; i < 300 && !documented._phoneUtil; i += 1) {
        await new Promise(resolve => setTimeout(resolve, 10));
      }
      await settle();
      const styledAtMount = documentedAll.filter(tel => tel.formatCountryCodeStyle === 'parentheses');

      // Parentheses first, on the element's own configuration, before anything is changed at runtime.
      const parenthesesTel = styledAtMount[0] ?? documented;
      if (!styledAtMount.length) {
        parenthesesTel.formatStrategy = 'international';
        parenthesesTel.formatCountryCodeStyle = 'parentheses';
      }
      parenthesesTel.modelValue = '+46707123456';
      await settle();
      expect(parenthesesTel.value, 'the country code is wrapped in parentheses').to.include('(+46)');

      const strategyTel = documentedAll.find(tel => !styledAtMount.includes(tel)) ?? documented;
      strategyTel.formatCountryCodeStyle = 'default';
      strategyTel.modelValue = '+46707123456';
      await settle();
      const expected = {
        e164: '+46707123456',
        international: '+46 70 712 34 56',
        national: '070-712 34 56',
        significant: '707123456',
        rfc3966: 'tel:+46-70-712-34-56',
      };
      for (const [strategy, text] of Object.entries(expected)) {
        strategyTel.formatStrategy = strategy;
        await settle();
        expect(strategyTel.value, `format-strategy ${strategy} formats the number`).to.equal(text);
      }

      // Live format, the way the docs' example shows it: the field holds '+31' and the user types '6'.
      strategyTel.formatStrategy = 'international';
      strategyTel.modelValue = undefined;
      await settle();
      strategyTel.value = '+31';
      await settle();
      const input = within(strategyTel, 'input')[0];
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
