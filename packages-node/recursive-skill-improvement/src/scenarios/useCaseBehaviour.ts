/**
 * The behaviour tier for the documented use cases that have a runtime contract a check can measure.
 *
 * A use-case scenario's convention checks read the file. They cannot see whether the documented feature
 * works: a file can name the right API and still render nothing. A behaviour test runs the PRODUCED class in
 * a real browser (the behaviour tier, `behaviour/runner.ts`) and asserts what the section says happens.
 *
 * Only the use cases listed in `USE_CASE_BEHAVIOURS` get one. Every other use case keeps its convention
 * checks alone, and the ledger and results page say so, so a missing behaviour is never read as a pass.
 *
 * Each entry is written against the section's own prose, and its `check` runs only on the produced
 * element (`ctx.el`) or the documented element it renders (`ctx.documented`). It must never exercise the
 * library on its own: a probe of `documented.constructor` would pass a file that implements nothing.
 *
 * `check` is serialised with `Function.prototype.toString()` into the generated test, so it must be
 * self-contained: it uses only the context it receives and the globals of the browser test page.
 */
import { classNameFor, entrypointFor, ownTagFor, targetFileFor, testTagFor } from './lionUi.ts';
import type { ScenarioCheck, TestScenario } from './types.ts';

/** What a behaviour `check` receives. Every field is for the produced component, mounted in a fixture. */
export type UseCaseBehaviourContext = {
  /** The produced element, mounted and awaited. */
  el: any;
  /**
   * The documented element: the produced element itself when it IS the documented class (the section's
   * subclass route), otherwise the first one the produced component renders under its shadow root.
   */
  documented: any;
  /** Every match of a CSS selector under the produced element, looking through shadow roots. */
  all: (selector: string) => any[];
  /** Waits until the produced and the documented element have updated, then one frame. */
  settle: () => Promise<void>;
  /** The chai `expect` of the browser test page. */
  expect: any;
};

export type UseCaseBehaviourEntry = {
  /** The documented behaviour, in one sentence, as the section states it. Becomes the test title. */
  documented: string;
  /** The runtime assertion. It must call `expect` at least once. */
  check: (ctx: UseCaseBehaviourContext) => Promise<void>;
  /**
   * Static checks this entry adds to the scenario. The behaviour proves the rendering; a static check can
   * only prove the documented API is written down, so it is added only where the prompt names that API.
   */
  checks?: (target: string) => ScenarioCheck[];
};

/** Helper the generated test uses to look through shadow roots. */
const DEEP_QUERY = [
  'const deepQueryAll = (node, selector) => {',
  '  const found = [];',
  '  const visit = scope => {',
  '    found.push(...scope.querySelectorAll(selector));',
  "    for (const element of scope.querySelectorAll('*')) {",
  '      if (element.shadowRoot) visit(element.shadowRoot);',
  '    }',
  '  };',
  '  visit(node);',
  '  return found;',
  '};',
].join('\n');

export const USE_CASE_BEHAVIOURS: Record<string, UseCaseBehaviourEntry> = {
  // docs: "## Validation" (docs/components/switch/use-cases.md). The section's example shows an info
  // validator that is always displayed. The prompt says so ("illustrates how an info validation feedback
  // can be always displayed"), so the check asks for exactly that, with no interaction.
  'use-case/switch--validation': {
    documented:
      'an info validator shows its feedback on the switch without any interaction, and the message is laid out',
    check: async ({ documented, settle, expect }) => {
      await settle();
      expect(documented, 'the switch renders').to.not.equal(undefined);
      expect(documented.touched, 'nothing has interacted with the switch').to.equal(false);
      const feedback = documented.querySelector('[data-tag-name="lion-validation-feedback"]');
      expect(feedback, 'the switch renders a validation feedback element').to.not.equal(null);
      await feedback.updateComplete;
      const [entry] = feedback.feedbackData ?? [];
      expect(entry && entry.type, 'the feedback is of type info').to.equal('info');
      const rendered = (feedback.shadowRoot ? feedback.shadowRoot.textContent : '')
        .replace(/\s+/g, ' ')
        .trim();
      if (typeof entry.message === 'string') {
        expect(rendered, 'the info message is rendered').to.include(entry.message.trim());
      }
      const box = feedback.getBoundingClientRect();
      expect(box.height, 'the info feedback is laid out, so it is visible').to.be.above(0);
    },
  },

  // docs: "## Suffix or prefix" (docs/components/input-amount-dropdown/use-cases.md). The prose says
  // "Subclassers can decide the dropdown location via _dropdownSlot, this can be set to either suffix or
  // prefix". The prompt establishes that mechanism, so two things are demanded of the file:
  //   - static: the file writes _dropdownSlot to suffix or prefix (`checks` below), so doing nothing fails;
  //   - behaviour: every dropdown it renders sits in the slot its own _dropdownSlot names. A value assigned
  //     after connect, or one the slot mixin ignores, sets the property and renders nowhere else, so it fails.
  // The prompt does not say WHICH slot, so the behaviour check does not demand suffix over prefix.
  'use-case/input-amount-dropdown--suffix-or-prefix': {
    documented: 'every dropdown the component renders sits in the slot that its _dropdownSlot names',
    check: async ({ documentedAll, settle, expect }) => {
      await settle();
      expect(documentedAll.length, 'the produced component renders a dropdown').to.be.above(0);
      for (const dropdown of documentedAll) {
        await dropdown.updateComplete;
        const named = dropdown._dropdownSlot;
        // renderAsDirectHostChild: the dropdown's root <select> is appended to the host and carries the slot.
        const select = [...dropdown.children].find(child => child.localName === 'select');
        expect(select, 'the dropdown renders its <select> as a direct child').to.not.equal(undefined);
        expect(select.getAttribute('slot'), 'the dropdown sits in the slot _dropdownSlot names').to.equal(
          named,
        );
      }
    },
    checks: target => [
      {
        type: 'matches',
        file: target,
        pattern: "_dropdownSlot\\s*=\\s*['\"](?:suffix|prefix)['\"]",
        description: 'sets _dropdownSlot to suffix or prefix',
      },
    ],
  },
};

/**
 * The generated behaviour test for one use case that has an entry.
 *
 * The produced class is mounted the way the component behaviour tests mount it (its own registration is
 * reused, never defined twice). Then the entry's check runs on the produced element.
 *
 * @param options.name scenario name, e.g. `use-case/switch--validation`
 * @param options.unit the component folder the use case documents, e.g. `switch`
 * @param options.where `file:line` of the documented heading
 * @param options.heading the heading as written in the docs
 * @param options.documentedClass the class the component's entrypoint exports, e.g. `LionSwitch`
 * @param options.entry the entry from `USE_CASE_BEHAVIOURS`
 */
export function useCaseBehaviourTest({
  name,
  unit,
  where,
  heading,
  documentedClass,
  entry,
}: {
  name: string;
  unit: string;
  where: string;
  heading: string;
  documentedClass: string | undefined;
  entry: UseCaseBehaviourEntry;
}): NonNullable<TestScenario['behaviour']> {
  if (!documentedClass) {
    throw new Error(
      `${name}: lion-${unit} has no class in the custom elements manifest, so its behaviour test cannot import it`,
    );
  }
  const targetFile = targetFileFor(unit);
  const producedClass = classNameFor(unit);
  const ownTag = ownTagFor(unit);
  const testTag = testTagFor(unit);

  const lines: string[] = [
    "import { expect, fixture } from '@open-wc/testing';",
    `import { ${documentedClass} } from '${entrypointFor(unit)}';`,
    `import { ${producedClass} } from './${targetFile}';`,
    '',
    `// Generated for ${name} (${where}, "${heading}").`,
    '// Template: mount the produced class, await its update, then run the check on the produced element.',
    '',
    '// The produced file may register the class itself under its own tag. Registering the same',
    '// constructor twice throws NotSupportedError, so any registration is reused before defining one.',
    `const own = ${JSON.stringify(testTag)};`,
    `const derived = ${JSON.stringify(ownTag)};`,
    '',
    DEEP_QUERY,
    '',
    'const mount = () => {',
    `  if (customElements.get(derived) === ${producedClass}) {`,
    "    return fixture('<' + derived + '></' + derived + '>');",
    '  }',
    '  if (!customElements.get(own)) {',
    '    try {',
    `      customElements.define(own, ${producedClass});`,
    '    } catch (error) {',
    "      throw new Error('the produced file registered the class under an unknown tag: ' + error);",
    '    }',
    '  }',
    "  return fixture('<' + own + '></' + own + '>');",
    '};',
    '',
    'const setup = async () => {',
    '  const el = await mount();',
    '  await el.updateComplete;',
    '  const root = el.shadowRoot ?? el;',
    '  const all = selector => deepQueryAll(root, selector);',
    // Found by CLASS, never by tag: a component may register its subclass under its own scoped tag.
    `  const documentedAll = [...(el instanceof ${documentedClass} ? [el] : []), ...all('*').filter(node => node instanceof ${documentedClass})];`,
    '  const documented = documentedAll[0];',
    '  const settle = async () => {',
    '    await el.updateComplete;',
    '    if (documented) await documented.updateComplete;',
    '    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)));',
    '  };',
    '  return { el, all, documented, documentedAll, settle, expect };',
    '};',
    '',
    `const check = ${entry.check.toString()};`,
    '',
    `describe(${JSON.stringify(name)}, () => {`,
    `  it(${JSON.stringify(`renders a ${documentedClass} from the produced component`)}, async () => {`,
    '    const { documented } = await setup();',
    `    expect(documented, 'the produced component renders a ${documentedClass}').to.not.equal(undefined);`,
    `    expect(documented, 'the scoped registry upgraded it').to.be.instanceOf(${documentedClass});`,
    '  });',
    `  it(${JSON.stringify(`${heading}: ${entry.documented}`)}, async () => {`,
    '    await check(await setup());',
    '  });',
    '});',
    '',
  ];

  return {
    description: entry.documented,
    testSource: lines.join('\n'),
  };
}
