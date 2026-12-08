/**
 * Behaviour entries for the documented use cases of `lion-input-amount`
 * (`docs/components/input-amount/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputAmountBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Negative Number" (use-cases.md:25)
  'use-case/input-amount--negative-number': {
    kind: 'behaviour',
    documented: 'a negative number typed with a minus symbol becomes a negative modelValue',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the input-amount has a native input').to.not.equal(undefined);

      input.value = '-42';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(documented.modelValue, 'the typed negative number is the modelValue').to.equal(-42);
    },
  },

  // docs: "## Set currency" (use-cases.md:35)
  'use-case/input-amount--set-currency': {
    kind: 'behaviour',
    documented: 'a currency set with the currency attribute is shown in the after slot',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented.currency, 'a currency is set').to.be.a('string').and.not.equal('');
      const node = documented.querySelector('[slot="after"]');
      expect(node, 'the currency is rendered in the after slot').to.not.equal(null);
      expect(node.textContent.trim(), 'the after slot shows the currency label').to.not.equal('');
    },
  },

  // docs: "## Force locale" (use-cases.md:58)
  'use-case/input-amount--force-locale': {
    kind: 'behaviour',
    documented:
      'a locale set on the input formats the amount with the separators of that locale',
    check: async ({ documented, settle, expect }) => {
      documented.locale = 'nl-NL';
      documented.modelValue = 123456.78;
      await settle();
      expect(documented.value, 'nl-NL uses a dot for grouping and a comma for decimals').to.match(
        /^123\.456,\d+$/,
      );

      documented.locale = 'en-US';
      await settle();
      expect(documented.value, 'en-US uses a comma for grouping and a dot for decimals').to.match(
        /^123,456\.\d+$/,
      );
    },
  },

  // docs: "## Force digits as input" (use-cases.md:77)
  'use-case/input-amount--force-digits-as-input': {
    kind: 'behaviour',
    documented:
      'with the preprocessAmount preprocessor, letters typed by the user are removed and digits and separators are kept',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the input-amount has a native input').to.not.equal(undefined);

      input.value = '12a,3b';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(input.value, 'the letters are removed, the separator is kept').to.equal('12,3');
    },
  },

  // docs: "## Faulty prefilled" (use-cases.md:96)
  'use-case/input-amount--faulty-prefilled': {
    kind: 'behaviour',
    documented: 'a prefilled modelValue that is not a number shows error feedback',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(Number.isFinite(documented.modelValue), 'the prefilled modelValue is faulty').to.equal(
        false,
      );
      expect(documented.showsFeedbackFor, 'the faulty prefill shows error feedback').to.include(
        'error',
      );
    },
  },

  // docs: "## Modifying the amount of decimals" (use-cases.md:112)
  'use-case/input-amount--modifying-the-amount-of-decimals': {
    kind: 'behaviour',
    documented:
      'formatOptions override the decimals, so a whole number is formatted without fraction digits',
    check: async ({ documented, settle, expect }) => {
      documented.modelValue = 20;
      await settle();
      expect(documented.value, 'the amount is formatted as a whole number').to.equal('20');
    },
  },

  // docs: "## Paste behavior" (use-cases.md:132). The docs say typed "400,0" becomes 4000 in en-GB, but
  // the parser (localize parseNumber) reads one comma followed by one digit as a decimal separator
  // when typed. What differs is a comma followed by three digits: typed, the locale decides (group
  // separator); pasted, the heuristic decides (decimal separator), so the same text reads differently.
  'use-case/input-amount--paste-behavior': {
    kind: 'behaviour',
    documented:
      'in an English locale a typed "400,000" is read with the locale (400000), while a pasted "400,0" is read as a decimal (400)',
    check: async ({ documented, within, settle, expect }) => {
      documented.locale = 'en-GB';
      await settle();
      const input = within(documented, 'input')[0];
      expect(input, 'the input-amount has a native input').to.not.equal(undefined);

      input.value = '400,000';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(documented.modelValue, 'typed 400,000 is read with the en-GB locale').to.equal(400000);

      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();

      input.dispatchEvent(new Event('paste', { bubbles: true }));
      input.value = '400,0';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      await settle();
      expect(documented.modelValue, 'pasted 400,0 is read as a decimal separator').to.equal(400);
    },
  },
};
