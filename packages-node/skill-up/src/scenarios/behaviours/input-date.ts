/**
 * Behaviour entries for the documented use cases of `lion-input-date`
 * (`docs/components/input-date/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputDateBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Is a date" (use-cases.md:23). The field only accepts a Date; an invalid Date is an error.
  'use-case/input-date--is-a-date': {
    kind: 'behaviour',
    documented:
      'the modelValue must be a date: an invalid Date gives an error, a valid Date does not',
    check: async ({ documented, settle, expect }) => {
      await settle();
      documented.modelValue = new Date('foo');
      await settle();
      expect(documented.hasFeedbackFor, 'an invalid Date is an error').to.include('error');
      documented.modelValue = new Date(2020, 0, 15);
      await settle();
      expect(documented.hasFeedbackFor, 'a valid Date is not an error').to.not.include('error');
    },
  },

  // docs: "## With minimum date" (use-cases.md:31). A date before the MinDate minimum is an error;
  // the minimum itself is accepted. The minimum is read from the validator the section sets.
  'use-case/input-date--with-minimum-date': {
    kind: 'behaviour',
    documented:
      'a MinDate validator makes a date before its minimum an error, and the minimum date itself is accepted',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const validator = (documented.validators ?? []).find(
        v => v.constructor.validatorName === 'MinDate',
      );
      expect(validator, 'a MinDate validator is set').to.not.equal(undefined);
      const min = new Date(validator.param);
      documented.modelValue = new Date(min.getFullYear(), min.getMonth(), min.getDate() - 1);
      await settle();
      expect(documented.hasFeedbackFor, 'a date before the minimum is an error').to.include('error');
      documented.modelValue = new Date(min.getFullYear(), min.getMonth(), min.getDate());
      await settle();
      expect(documented.hasFeedbackFor, 'the minimum date is accepted').to.not.include('error');
    },
  },

  // docs: "## With maximum date" (use-cases.md:48). A date after the MaxDate maximum is an error;
  // the maximum itself is accepted.
  'use-case/input-date--with-maximum-date': {
    kind: 'behaviour',
    documented:
      'a MaxDate validator makes a date after its maximum an error, and the maximum date itself is accepted',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const validator = (documented.validators ?? []).find(
        v => v.constructor.validatorName === 'MaxDate',
      );
      expect(validator, 'a MaxDate validator is set').to.not.equal(undefined);
      const max = new Date(validator.param);
      documented.modelValue = new Date(max.getFullYear(), max.getMonth(), max.getDate() + 1);
      await settle();
      expect(documented.hasFeedbackFor, 'a date after the maximum is an error').to.include('error');
      documented.modelValue = new Date(max.getFullYear(), max.getMonth(), max.getDate());
      await settle();
      expect(documented.hasFeedbackFor, 'the maximum date is accepted').to.not.include('error');
    },
  },

  // docs: "## With minimum and maximum date" (use-cases.md:64). Dates outside [min, max] are errors,
  // dates on either bound are accepted.
  'use-case/input-date--with-minimum-and-maximum-date': {
    kind: 'behaviour',
    documented:
      'a MinMaxDate validator makes dates outside its minimum and maximum an error, and dates on either bound are accepted',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const validator = (documented.validators ?? []).find(
        v => v.constructor.validatorName === 'MinMaxDate',
      );
      expect(validator, 'a MinMaxDate validator is set').to.not.equal(undefined);
      const min = new Date(validator.param.min);
      const max = new Date(validator.param.max);
      const day = (d, offset) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + offset);
      const cases = [
        [day(min, -1), true, 'a date before the minimum is an error'],
        [day(max, 1), true, 'a date after the maximum is an error'],
        [day(min, 0), false, 'the minimum date is accepted'],
        [day(max, 0), false, 'the maximum date is accepted'],
      ];
      for (const [date, isError, message] of cases) {
        documented.modelValue = date;
        await settle();
        expect(documented.hasFeedbackFor.includes('error'), message).to.equal(isError);
      }
    },
  },

  // docs: "## Faulty prefilled" (use-cases.md:86). A faulty prefilled value is an error and is cleared.
  'use-case/input-date--faulty-prefilled': {
    kind: 'behaviour',
    documented: 'a faulty prefilled value gives an error and the field is cleared',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.hasFeedbackFor, 'the faulty prefilled value is an error').to.include('error');
      const native = within(documented, 'input')[0];
      expect(native.value, 'the faulty value is cleared from the input').to.equal('');
    },
  },
};
