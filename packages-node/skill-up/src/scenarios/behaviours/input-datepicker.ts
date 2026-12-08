/**
 * Behaviour entries for the documented use cases of `lion-input-datepicker`
 * (`docs/components/input-datepicker/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputDatepickerBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Minimum and maximum date" (use-cases.md:24)
  'use-case/input-datepicker--minimum-and-maximum-date': {
    kind: 'behaviour',
    documented:
      'a MinMaxDate validator makes a date before the minimum or after the maximum an error, and a date in between valid',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const minMax = documented.validators.find(v => v.constructor.validatorName === 'MinMaxDate');
      expect(minMax, 'the datepicker has a MinMaxDate validator').to.not.equal(undefined);
      const { min, max } = minMax.param;
      const day = 24 * 60 * 60 * 1000;
      const hasError = async value => {
        documented.modelValue = value;
        await settle();
        await documented.validate();
        return documented.hasFeedbackFor.includes('error');
      };

      const between = new Date((min.getTime() + max.getTime()) / 2);
      expect(await hasError(between), 'a date between min and max is valid').to.equal(false);
      expect(
        await hasError(new Date(min.getTime() - 2 * day)),
        'a date before the minimum is an error',
      ).to.equal(true);
      expect(
        await hasError(new Date(max.getTime() + 2 * day)),
        'a date after the maximum is an error',
      ).to.equal(true);
    },
  },

  // docs: "## Disable specific dates" (use-cases.md:43)
  'use-case/input-datepicker--disable-specific-dates': {
    kind: 'behaviour',
    documented:
      'a date that the IsDateDisabled validator flags is an error, and the other dates of the month are valid',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const isDisabled = documented.validators.find(
        v => v.constructor.validatorName === 'IsDateDisabled',
      );
      expect(isDisabled, 'the datepicker has an IsDateDisabled validator').to.not.equal(undefined);
      const errors = [];
      for (let day = 1; day <= 28; day += 1) {
        documented.modelValue = new Date(2023, 5, day);
        await settle();
        await documented.validate();
        errors.push(documented.hasFeedbackFor.includes('error'));
      }
      expect(errors.some(Boolean), 'some dates of the month are disabled').to.equal(true);
      expect(
        errors.some(error => !error),
        'other dates of the month stay enabled',
      ).to.equal(true);
    },
  },

  // docs: "## Calendar heading" (use-cases.md:56)
  'use-case/input-datepicker--calendar-heading': {
    kind: 'behaviour',
    documented:
      'the calendarHeading property sets the heading shown on top of the calendar overlay',
    check: async ({ documented, within, all, settle, expect }) => {
      await settle();
      documented.calendarHeading = 'Calendar heading check';
      await settle();
      const invoker = within(documented, 'button[type="button"]')[0];
      expect(invoker, 'the datepicker has a calendar invoker button').to.not.equal(undefined);
      invoker.click();
      await settle();
      // The overlay lives in the shadow root of the datepicker itself, which `within` does not search.
      const heading = all('.calendar-overlay__heading')[0];
      expect(heading, 'the calendar overlay has a heading').to.not.equal(undefined);
      expect(heading.textContent.trim(), 'the overlay shows the calendarHeading').to.equal(
        'Calendar heading check',
      );
    },
  },

  // docs: "## Disabled" (use-cases.md:72)
  'use-case/input-datepicker--disabled': {
    kind: 'behaviour',
    documented: 'a disabled datepicker disables its input and its calendar invoker button',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.disabled, 'the datepicker is disabled').to.equal(true);
      const input = within(documented, 'input')[0];
      expect(input.disabled, 'the native input is disabled').to.equal(true);
      const invoker = within(documented, 'button[type="button"]')[0];
      expect(invoker, 'the datepicker has a calendar invoker button').to.not.equal(undefined);
      expect(invoker.disabled, 'the calendar invoker button is disabled').to.equal(true);
    },
  },

  // docs: "## Read only" (use-cases.md:82)
  'use-case/input-datepicker--read-only': {
    kind: 'behaviour',
    documented:
      'a read only datepicker sets its input to readonly and disables the calendar invoker',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.readOnly, 'the datepicker is read only').to.equal(true);
      const input = within(documented, 'input')[0];
      expect(input.readOnly, 'the native input is readonly').to.equal(true);
      const invoker = within(documented, 'button[type="button"]')[0];
      expect(invoker, 'the datepicker has a calendar invoker button').to.not.equal(undefined);
      expect(invoker.disabled, 'the invoker cannot open the calendar popup').to.equal(true);
    },
  },

  // docs: "## Faulty prefilled" (use-cases.md:93)
  'use-case/input-datepicker--faulty-prefilled': {
    kind: 'behaviour',
    documented: 'a faulty (invalid) date set as modelValue is cleared from the input',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      documented.modelValue = new Date('30/01/2022');
      await settle();
      const input = within(documented, 'input')[0];
      expect(input.value, 'the input is cleared').to.equal('');
    },
  },

  // docs: "## Accessibility" (use-cases.md:104)
  'use-case/input-datepicker--accessibility': {
    kind: 'behaviour',
    documented:
      'the calendar invoker is labelled "Open {label} picker", or with fieldName when a fieldName is given',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const invoker = within(documented, 'button[type="button"]')[0];
      expect(invoker, 'the datepicker has a calendar invoker button').to.not.equal(undefined);
      const name = documented.fieldName || documented.label;
      expect(name, 'the datepicker has a label or fieldName').to.be.a('string').and.not.equal('');
      expect(
        invoker.getAttribute('aria-label'),
        'the invoker is labelled with the field name',
      ).to.include(name);
    },
  },
};
