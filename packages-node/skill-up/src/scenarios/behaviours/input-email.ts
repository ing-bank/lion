/**
 * Behaviour entries for the documented use cases of `lion-input-email`
 * (`docs/components/input-email/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const inputEmailBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Faulty Prefilled" (use-cases.md:21). A faulty prefilled value shows an error feedback message.
  'use-case/input-email--faulty-prefilled': {
    kind: 'behaviour',
    documented: 'a faulty prefilled modelValue makes the field show an error feedback message',
    check: async ({ documented, settle, expect }) => {
      await settle();
      await documented.feedbackComplete;
      await settle();
      expect(documented.modelValue, 'the field is prefilled').to.not.equal(undefined);
      expect(documented.hasFeedbackFor, 'the faulty value gives error feedback').to.include('error');
      const feedback = documented.querySelector('[slot="feedback"]');
      const messages = feedback?.feedbackData ?? [];
      expect(messages.length, 'an error feedback message is shown').to.be.above(0);
      expect(messages[0].message, 'the feedback message has text').to.be.a('string').and.not.equal(
        '',
      );
    },
  },

  // docs: "## Custom Validator" (use-cases.md:33). A validator passed via `validators` is applied:
  // a value it rejects shows its feedback message.
  'use-case/input-email--custom-validator': {
    kind: 'behaviour',
    documented:
      'a custom validator set in validators is applied, so a value it rejects shows its error feedback message',
    check: async ({ documented, settle, expect }) => {
      await settle();
      const custom = (documented.validators ?? []).filter(
        validator => validator.constructor.validatorName !== 'IsEmail',
      );
      expect(custom.length, 'a custom validator is set on the field').to.be.above(0);
      const validator = custom[0];
      // Well-formed addresses, so only the custom validator can reject them.
      const candidates = ['foo@bar.com', 'someone@example.com', 'jane.doe@company.org'];
      const rejected = candidates.find(candidate =>
        validator.execute(candidate, validator.param, validator.config),
      );
      expect(rejected, 'the custom validator rejects a well-formed address').to.not.equal(undefined);

      documented.modelValue = rejected;
      await settle();
      await documented.feedbackComplete;
      await settle();
      expect(documented.hasFeedbackFor, 'the rejected value gives error feedback').to.include(
        'error',
      );
      const feedback = documented.querySelector('[slot="feedback"]');
      const messages = feedback?.feedbackData ?? [];
      expect(messages.length, 'the custom validator message is shown').to.be.above(0);
      expect(messages[0].message, 'the feedback message has text').to.be.a('string').and.not.equal(
        '',
      );
    },
  },
};
