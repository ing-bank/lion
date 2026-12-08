/**
 * Behaviour entries for the documented use cases of `lion-input-iban`
 * (`docs/components/input-iban/use-cases.md`). One entry per `## ` section.
 *
 * The country checks use fixed IBANs from the docs, one per country, and read the restriction from the
 * validator the section adds, so they assert the documented rule for whatever countries the model picks.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputIbanBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Prefilled" (use-cases.md:22)
  'use-case/input-iban--prefilled': {
    kind: 'behaviour',
    documented: 'a valid prefilled IBAN is shown in the input and has no error',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      documented.modelValue = 'NL20INGB0001234567';
      await settle();
      await documented.validate();
      const input = within(documented, 'input')[0];
      expect(input, 'the IBAN has a native input').to.not.equal(undefined);
      expect(input.value.replace(/\s/g, ''), 'the input shows the prefilled IBAN').to.equal(
        'NL20INGB0001234567',
      );
      expect(documented.hasFeedbackFor, 'a valid IBAN has no error').to.not.include('error');
    },
  },

  // docs: "## Faulty Prefilled" (use-cases.md:30)
  'use-case/input-iban--faulty-prefilled': {
    kind: 'behaviour',
    documented: 'a faulty (invalid) IBAN set as modelValue is reported as an error',
    check: async ({ documented, settle, expect }) => {
      await settle();
      documented.modelValue = 'NL20INGB0001234567XXXX';
      await settle();
      await documented.validate();
      expect(documented.hasFeedbackFor, 'an invalid IBAN is an error').to.include('error');
    },
  },

  // docs: "## Country Restrictions" (use-cases.md:42)
  'use-case/input-iban--country-restrictions': {
    kind: 'behaviour',
    documented:
      'an IsCountryIBAN validator rejects IBANs from countries outside its list and accepts IBANs from the listed countries',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const restriction = documented.validators.find(
        v => v.constructor.validatorName === 'IsCountryIBAN',
      );
      expect(restriction, 'the IBAN has an IsCountryIBAN validator').to.not.equal(undefined);
      const allowed = [restriction.param].flat().map(country => String(country).toUpperCase());
      const samples = {
        NL: 'NL20INGB0001234567',
        BE: 'BE68539007547034',
        LU: 'LU280019400644750000',
        DE: 'DE89370400440532013000',
      };
      expect(
        Object.keys(samples).some(country => allowed.includes(country)),
        'at least one sample country is allowed',
      ).to.equal(true);
      for (const [country, iban] of Object.entries(samples)) {
        documented.modelValue = iban;
        await settle();
        await documented.validate();
        const rejected = documented.hasFeedbackFor.includes('error');
        expect(
          rejected,
          `an ${country} IBAN is rejected only when ${country} is not allowed`,
        ).to.equal(!allowed.includes(country));
      }
    },
  },

  // docs: "## Blacklisted Country" (use-cases.md:89)
  'use-case/input-iban--blacklisted-country': {
    kind: 'behaviour',
    documented:
      'an IsNotCountryIBAN validator rejects IBANs from the blacklisted countries and accepts IBANs from other countries',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const blacklist = documented.validators.find(
        v => v.constructor.validatorName === 'IsNotCountryIBAN',
      );
      expect(blacklist, 'the IBAN has an IsNotCountryIBAN validator').to.not.equal(undefined);
      const blocked = [blacklist.param].flat().map(country => String(country).toUpperCase());
      const samples = {
        NL: 'NL20INGB0001234567',
        BE: 'BE68539007547034',
        DE: 'DE89370400440532013000',
        RO: 'RO89RZBR6997372848645577',
      };
      expect(
        Object.keys(samples).some(country => !blocked.includes(country)),
        'at least one sample country is not blacklisted',
      ).to.equal(true);
      for (const [country, iban] of Object.entries(samples)) {
        documented.modelValue = iban;
        await settle();
        await documented.validate();
        const rejected = documented.hasFeedbackFor.includes('error');
        expect(
          rejected,
          `an ${country} IBAN is rejected only when ${country} is blacklisted`,
        ).to.equal(blocked.includes(country));
      }
    },
  },
};
