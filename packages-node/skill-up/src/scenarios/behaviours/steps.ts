/**
 * Behaviour entries for the documented use cases of `lion-steps` and `lion-step`
 * (`docs/components/steps/use-cases.md`). One entry per `## ` section.
 *
 * Each check reads the status, condition and event the source of LionSteps.js / LionStep.js sets, and drives
 * the flow only through the produced element's own `next()` / `previous()` and its `data`.
 */
import type { UseCaseBehaviour } from './types.ts';

export const stepsBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Define steps" (use-cases.md:110). "The first step needs to be explicitly set via `initial-step`
  // so that it get status `entered`, while others are `untouched` by default."
  'use-case/steps--define-steps': {
    kind: 'behaviour',
    documented:
      'the first step is entered and every later step is untouched, and the steps are the direct children of lion-steps',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented, 'the produced component renders a lion-steps').to.not.equal(undefined);
      const steps = documented.steps;
      expect(steps.length, 'the produced component renders more than one step').to.be.above(1);
      expect(steps[0].status, 'the first step is entered').to.equal('entered');
      for (const step of steps.slice(1)) {
        expect(step.status, 'a later step is untouched until it is navigated to').to.equal('untouched');
      }
      for (const step of steps) {
        expect(step.parentNode, 'each step is a direct child of lion-steps').to.equal(documented);
      }
    },
  },

  // docs: "## Conditions" (use-cases.md:131). "If a condition was not met a step gets a status `skipped`."
  'use-case/steps--conditions': {
    kind: 'behaviour',
    documented:
      'a step whose condition is not met is never entered, and the flow that passes over it marks it skipped',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const steps = documented.steps;
      expect(steps.length, 'the produced component renders more than one step').to.be.above(1);
      const unmet = steps.filter(step => !step.passesCondition(documented.data));
      expect(unmet.length, 'the produced component has a step whose condition is not met').to.be.above(0);

      // Drive the flow forward to its end. A step whose condition fails is skipped and the flow moves on.
      for (let guard = 0; guard < steps.length * 2 && documented.current < steps.length - 1; guard += 1) {
        try {
          documented.next();
        } catch {
          break;
        }
        await settle();
      }
      for (const step of unmet) {
        expect(step.status, 'a step whose condition is not met is never entered').to.not.equal('entered');
      }
      const passedOver = unmet.filter(step => steps.indexOf(step) < documented.current);
      expect(passedOver.length, 'the flow passed over a step whose condition is not met').to.be.above(0);
      for (const step of passedOver) {
        expect(step.status, 'the passed-over step is skipped').to.equal('skipped');
      }
    },
  },

  // docs: "## Forward only steps" (use-cases.md:150). "forward-only ... ensures that navigation to the
  // previous step is possible and does not lead to another AJAX request which leads to next step again".
  'use-case/steps--forward-only-steps': {
    kind: 'behaviour',
    documented:
      'going back from the step after a forward-only step does not re-enter the forward-only step, it lands before it',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const steps = documented.steps;
      const forwardOnly = steps.map((step, index) => ({ step, index })).filter(
        ({ step, index }) => index > 0 && step.forwardOnly,
      );
      expect(forwardOnly.length, 'the produced component has a forward-only step after the first').to.be.above(0);
      const { index } = forwardOnly[0];

      // Walk forward until the step after the forward-only one is current.
      for (let guard = 0; guard < steps.length * 2 && documented.current < index + 1; guard += 1) {
        documented.next();
        await settle();
      }
      expect(documented.current, 'the flow reached the step after the forward-only step').to.equal(index + 1);

      documented.previous();
      await settle();
      expect(documented.current, 'going back does not land on the forward-only step').to.not.equal(index);
      expect(documented.current, 'going back lands before the forward-only step').to.be.below(index);
    },
  },

  // docs: "## Events" (use-cases.md:173). "use the `transition` event by providing steps data".
  'use-case/steps--events': {
    kind: 'behaviour',
    documented:
      'a transition event is dispatched on lion-steps when the flow moves, with the from and to step numbers and elements',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const steps = documented.steps;
      const seen = [];
      documented.addEventListener('transition', ev => seen.push(ev.detail));
      documented.next();
      await settle();
      expect(seen.length, 'a transition event fired on lion-steps').to.be.above(0);
      const { fromStep, toStep } = seen[0];
      expect(toStep.number, 'the event names a step it moved forward to').to.be.above(fromStep.number);
      expect(fromStep.element, 'fromStep carries the lion-step it left').to.equal(steps[fromStep.number]);
      expect(toStep.element, 'toStep carries the lion-step it entered').to.equal(steps[toStep.number]);
    },
  },
};
