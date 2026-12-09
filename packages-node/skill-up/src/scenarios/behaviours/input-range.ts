/**
 * Behaviour entries for the documented use cases of `lion-input-range`
 * (`docs/components/input-range/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputRangeBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Units" (use-cases.md:20)
  'use-case/input-range--units': {
    kind: 'behaviour',
    documented: 'the unit is shown next to the value of the range',
    check: async ({ documented, within, all, settle, expect }) => {
      await settle();
      expect(documented.unit, 'the range has a unit').to.be.a('string').and.not.equal('');
      // The value and unit spans render in the shadow root of the range itself, which `within` does not search.
      const value = all('.input-range__value')[0];
      expect(value, 'the range shows its value').to.not.equal(undefined);
      const unit = all('.input-range__unit')[0];
      expect(unit, 'the unit is rendered next to the value').to.not.equal(undefined);
      expect(unit.textContent.trim(), 'the rendered unit is the unit of the range').to.equal(
        documented.unit,
      );
      expect(
        value.textContent.replace(/[^0-9]/g, ''),
        'the rendered value is the modelValue',
      ).to.equal(String(documented.modelValue).replace(/[^0-9]/g, ''));
    },
  },

  // docs: "## Steps" (use-cases.md:37)
  'use-case/input-range--steps': {
    kind: 'behaviour',
    documented:
      'the range moves in increments of its step: one step up from the modelValue adds the step to it',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.step, 'the range has a step').to.be.above(0);
      const input = within(documented, 'input')[0];
      expect(input.step, 'the native input takes the step').to.equal(String(documented.step));
      const before = documented.modelValue;
      expect(before + documented.step, 'there is room for one step up').to.be.at.most(
        documented.max,
      );
      input.stepUp();
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      await settle();
      expect(documented.modelValue, 'one step up adds the step to the modelValue').to.equal(
        before + documented.step,
      );
    },
  },

  // docs: "## Without Min Max Labels" (use-cases.md:51)
  'use-case/input-range--without-min-max-labels': {
    kind: 'behaviour',
    documented: 'no-min-max-labels hides the minimum and maximum labels of the range',
    check: async ({ documented, all, settle, expect }) => {
      await settle();
      expect(documented.noMinMaxLabels, 'the range has no min and max labels').to.equal(true);
      expect(
        all('.input-range__limits').length,
        'no minimum and maximum labels are rendered',
      ).to.equal(0);
    },
  },

  // docs: "## Custom Min Max Labels" (use-cases.md:63)
  'use-case/input-range--custom-min-max-labels': {
    kind: 'behaviour',
    documented:
      'at the minimum and at the maximum, the range shows min-label and max-label instead of the number',
    check: async ({ documented, within, all, settle, expect }) => {
      await settle();
      expect(documented.minLabel, 'the range has a min-label').to.be.a('string').and.not.equal('');
      expect(documented.maxLabel, 'the range has a max-label').to.be.a('string').and.not.equal('');
      const input = within(documented, 'input')[0];
      const shown = () => all('.input-range__value')[0].textContent.trim();

      documented.modelValue = documented.min;
      await settle();
      expect(shown(), 'at the minimum the min-label is shown').to.equal(documented.minLabel);
      expect(input.getAttribute('aria-valuetext'), 'the min-label is the aria value text').to.equal(
        documented.minLabel,
      );

      documented.modelValue = documented.max;
      await settle();
      expect(shown(), 'at the maximum the max-label is shown').to.equal(documented.maxLabel);
      expect(input.getAttribute('aria-valuetext'), 'the max-label is the aria value text').to.equal(
        documented.maxLabel,
      );
    },
  },

  // docs: "## Disabled" (use-cases.md:77)
  'use-case/input-range--disabled': {
    kind: 'behaviour',
    documented: 'a disabled range disables its native input',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      expect(documented.disabled, 'the range is disabled').to.equal(true);
      const input = within(documented, 'input')[0];
      expect(input.disabled, 'the native range input is disabled').to.equal(true);
    },
  },
};
