/**
 * Behaviour entries for the documented use cases of `lion-input-stepper`
 * (`docs/components/input-stepper/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputStepperBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Default" (use-cases.md:22). Without a range or step it goes on forever in steps of 1.
  'use-case/input-stepper--default': {
    kind: 'behaviour',
    documented:
      'with a step of 1 and no minimum or maximum the stepper goes on without limit when increased',
    check: async ({ documented, settle, expect }) => {
      await settle();
      // The defaults, set explicitly: no range and a step of 1.
      documented.min = Infinity;
      documented.max = Infinity;
      documented.step = 1;
      documented.modelValue = 0;
      await settle();
      const increase = documented.querySelectorAll('button')[1];
      expect(increase, 'the stepper has an increase button').to.not.equal(undefined);
      for (let i = 0; i < 25; i += 1) {
        increase.click();
        await settle();
      }
      expect(Number(documented.modelValue), 'each increase adds 1 and there is no maximum').to.equal(25);
    },
  },

  // docs: "## Attributes & Properties" (use-cases.md:33). The section documents step, min and max (range),
  // valueTextMapping, formatOptions, the aligning of the value to the step, and the disabled and readonly
  // states. The check sets each documented property on the element and asserts its behaviour.
  'use-case/input-stepper--attributes-properties': {
    kind: 'behaviour',
    documented:
      'step sets the increment, min and max bound the value, valueTextMapping replaces the shown value, formatOptions formats it, the value aligns to the step, and disabled or readonly block the buttons',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const buttonFor = kind => {
        const slot = kind === 'increase' ? 'suffix' : 'prefix';
        const buttons = [...documented.querySelectorAll('button')];
        return (
          buttons.find(b => b.closest('[slot]')?.getAttribute('slot') === slot) ??
          buttons[kind === 'increase' ? 1 : 0]
        );
      };
      const value = () => Number(documented.modelValue);
      const press = async kind => {
        buttonFor(kind).click();
        await settle();
      };
      const nativeInput = within(documented, 'input')[0];

      // step: the increase and decrease buttons move the value by step.
      documented.min = 100;
      documented.max = Infinity;
      documented.step = 100;
      documented.modelValue = 200;
      await settle();
      await press('increase');
      expect(value(), 'the increase button adds one step').to.equal(300);
      await press('decrease');
      expect(value(), 'the decrease button subtracts one step').to.equal(200);

      // min and max: the value stops at the bounds, and the button at a bound is disabled.
      documented.min = 200;
      documented.max = 500;
      documented.step = 100;
      documented.modelValue = 200;
      await settle();
      expect(buttonFor('decrease').disabled, 'at the minimum the decrease button is disabled').to.equal(
        true,
      );
      for (let i = 0; i < 10 && !buttonFor('increase').disabled; i += 1) {
        await press('increase');
      }
      expect(value(), 'the value stops at the maximum').to.equal(500);
      expect(buttonFor('increase').disabled, 'at the maximum the increase button is disabled').to.equal(
        true,
      );

      // aligning to step: a value off the step grid is moved to the next step when increasing.
      documented.min = 1;
      documented.max = 100;
      documented.step = 10;
      documented.modelValue = 55;
      await settle();
      await press('increase');
      expect(value(), 'an off-step value moves to the next step of the grid').to.equal(61);

      // valueTextMapping: the value is shown as the mapped text.
      const mapping = { 1: 'first', 2: 'second', 3: 'third' };
      documented.min = 1;
      documented.max = 10;
      documented.step = 1;
      documented.valueTextMapping = mapping;
      documented.modelValue = 1;
      await settle();
      await press('increase');
      expect(value(), 'the increase button moves to the next key').to.equal(2);
      const output = documented.shadowRoot?.querySelector('.input-stepper__value');
      expect(output?.textContent.trim(), 'the mapped text is shown for the value').to.equal(
        mapping[2],
      );
      expect(nativeInput.getAttribute('aria-valuetext'), 'the mapped text is the aria value text').to.equal(
        mapping[2],
      );

      // formatOptions: the displayed value is formatted with the options.
      documented.valueTextMapping = {};
      documented.min = Infinity;
      documented.max = Infinity;
      documented.formatOptions = { locale: 'nl-NL' };
      documented.modelValue = 1200;
      await settle();
      const expected = new Intl.NumberFormat('nl-NL').format(1200);
      expect(nativeInput.value, 'the value is shown in the configured locale').to.equal(expected);
      documented.formatOptions = {};

      // disabled and readOnly: the buttons do not change the value.
      for (const state of ['disabled', 'readOnly']) {
        documented.min = Infinity;
        documented.max = Infinity;
        documented.step = 100;
        documented[state] = true;
        documented.modelValue = 200;
        await settle();
        await press('increase');
        await press('decrease');
        expect(value(), `a ${state} stepper ignores its buttons`).to.equal(200);
        documented[state] = false;
        await settle();
      }
      expect(nativeInput.disabled || nativeInput.readOnly, 'the native input is not left blocked').to.equal(
        false,
      );
    },
  },
};
