/**
 * Behaviour entries for the documented use cases of `lion-textarea`
 * (`docs/components/textarea/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const textareaBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Prefilled" (use-cases.md:20)
  'use-case/textarea--prefilled': {
    kind: 'behaviour',
    documented:
      'the textarea is prefilled with its modelValue, and the native textarea shows that value',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'textarea')[0];
      expect(native, 'the lion-textarea has a native textarea').to.not.equal(undefined);
      expect(documented.modelValue, 'the modelValue is prefilled').to.be.a('string').and.not.equal('');
      expect(native.value, 'the native textarea shows the modelValue').to.equal(documented.modelValue);
    },
  },

  // docs: "## Disabled" (use-cases.md:33)
  'use-case/textarea--disabled': {
    kind: 'behaviour',
    documented: 'the disabled attribute disables the textarea and its native textarea',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'textarea')[0];
      expect(documented.disabled, 'the lion-textarea is disabled').to.equal(true);
      expect(native.disabled, 'the native textarea is disabled').to.equal(true);
    },
  },

  // docs: "## Readonly" (use-cases.md:41). Readonly keeps the textarea enabled (clickable and
  // selectable), unlike disabled, and keeps its content.
  'use-case/textarea--readonly': {
    kind: 'behaviour',
    documented:
      'the readonly attribute makes the textarea read only without disabling it, and it keeps its modelValue',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'textarea')[0];
      expect(documented.readOnly, 'the lion-textarea is read only').to.equal(true);
      expect(native.readOnly, 'the native textarea is read only').to.equal(true);
      expect(native.disabled, 'read only does not disable the native textarea').to.equal(false);
      expect(documented.modelValue, 'the read only textarea keeps its content').to.be.a('string').and.not.equal('');
    },
  },

  // docs: "## Stop growing" (use-cases.md:55)
  'use-case/textarea--stop-growing': {
    kind: 'behaviour',
    documented:
      'with max-rows set, the textarea grows with its content up to that many rows and then stops growing',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'textarea')[0];
      // max-height is set on the content box (lion's textarea), so add the padding and border back
      const borderBoxMaxHeight = node => {
        const cs = window.getComputedStyle(node);
        const chrome =
          parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) +
          parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
        return parseFloat(node.style.maxHeight) + (cs.boxSizing === 'content-box' ? chrome : 0);
      };
      expect(documented.maxRows, 'max-rows is a positive number').to.be.a('number').and.above(0);
      const lines = Array.from({ length: 30 }, (_, index) => `line ${index + 1}`);
      documented.modelValue = lines.join('\n');
      await settle();
      await new Promise(resolve => setTimeout(resolve, 50));
      const maxHeight = borderBoxMaxHeight(native);
      expect(maxHeight, 'the textarea has a maximum height').to.be.above(0);
      const height = native.getBoundingClientRect().height;
      expect(height, 'the textarea stops growing at its maximum height').to.be.closeTo(maxHeight, 2);
      expect(native.scrollHeight, 'the content overflows the capped textarea').to.be.above(native.clientHeight);
    },
  },

  // docs: "## Non-growing" (use-cases.md:69). rows and max-rows are the same value, so the height is fixed.
  'use-case/textarea--non-growing': {
    kind: 'behaviour',
    documented:
      'when rows and max-rows have the same value, the textarea keeps the same height whatever its content',
    check: async ({ documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'textarea')[0];
      expect(documented.rows, 'rows is set').to.be.a('number').and.above(0);
      expect(documented.rows, 'rows and max-rows have the same value').to.equal(documented.maxRows);
      documented.modelValue = '';
      await settle();
      const emptyHeight = native.getBoundingClientRect().height;
      const lines = Array.from({ length: 30 }, (_, index) => `line ${index + 1}`);
      documented.modelValue = lines.join('\n');
      await settle();
      await new Promise(resolve => setTimeout(resolve, 50));
      const fullHeight = native.getBoundingClientRect().height;
      expect(fullHeight, 'the height does not change with the content').to.be.closeTo(emptyHeight, 2);
    },
  },

  // docs: "## Intersection Observer" (use-cases.md:79). The textarea is hidden, its content changes, and it
  // is shown again: the observer then resizes it to its maximum rows.
  'use-case/textarea--intersection-observer': {
    kind: 'behaviour',
    documented:
      'a textarea that is shown after being hidden is resized to its max-rows height by the intersection observer',
    check: async ({ el, documented, within, settle, expect }) => {
      await settle();
      const native = within(documented, 'textarea')[0];
      // max-height is set on the content box (lion's textarea), so add the padding and border back
      const borderBoxMaxHeight = node => {
        const cs = window.getComputedStyle(node);
        const chrome =
          parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) +
          parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
        return parseFloat(node.style.maxHeight) + (cs.boxSizing === 'content-box' ? chrome : 0);
      };
      const maxHeightBefore = borderBoxMaxHeight(native);
      expect(maxHeightBefore, 'the textarea has a maximum height').to.be.above(0);
      el.style.display = 'none';
      const lines = Array.from({ length: 30 }, (_, index) => `line ${index + 1}`);
      documented.modelValue = lines.join('\n');
      await settle();
      el.style.display = '';
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await new Promise(resolve => setTimeout(resolve, 50));
      await settle();
      const maxHeight = borderBoxMaxHeight(native);
      const height = native.getBoundingClientRect().height;
      expect(height, 'the shown textarea is resized to its maximum rows').to.be.closeTo(maxHeight, 2);
    },
  },
};
