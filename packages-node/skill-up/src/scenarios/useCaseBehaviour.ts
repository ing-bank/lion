/**
 * The behaviour tier for documented use cases: the test template every derived `use-case/*` scenario gets.
 *
 * A use-case scenario's convention checks read the file. They cannot see whether the documented feature
 * works: a file can name the right API and still render nothing. A behaviour test runs the PRODUCED class in
 * a real browser (the behaviour tier, `behaviour/runner.ts`) and asserts what the section says happens.
 *
 * Every derived use case has exactly one entry in `behaviours/` (see `behaviours/index.ts`); the entry is
 * either a runtime `behaviour` check or a `minimum`, which only mounts the produced class. This module is
 * the boring plumbing shared by all of them. Each entry's `check` runs only on the produced element (`ctx.el`)
 * or the documented element it renders (`ctx.documented`). It must never exercise the library on its own: a
 * probe of `documented.constructor` would pass a file that implements nothing.
 *
 * `check` is serialised with `Function.prototype.toString()` into the generated test, so it must be
 * self-contained: it uses only the context it receives and the globals of the browser test page.
 */
import fs from 'node:fs';
import path from 'node:path';
import { classNameFor, entrypointFor, producedClassLines, targetFileFor, testTagFor } from './lionUi.ts';
import type { UseCaseBehaviour } from './behaviours/types.ts';
import type { TestScenario } from './types.ts';

/**
 * Use cases whose documented claim is what EMERGES FROM A SEQUENCE OF USER INTERACTIONS, not the component's
 * initial configuration. The behaviour tier verifies initial configuration (what the element is and does given
 * its documented properties, attributes, prefilled values, validators, slots and aria state). It does not
 * verify interaction, so these scenarios carry NO behaviour spec: `useCaseBehaviourTest` returns `undefined`
 * for a name here, and the scenario has no `behaviour`.
 *
 * What they keep: the scenario itself, its convention checks (static, and scored as before), and its entry in
 * `behaviours/`, which holds the check that would assert the interaction. That entry is the revisit path: an
 * interaction case that is later judged testable moves out of this list and gets its spec back.
 *
 * The list is data, the only place this decision is made. `test-node/interactionOnly.test.ts` keeps it honest:
 * every entry must name a scenario that exists, and the scenarios with no behaviour spec must be exactly these
 * names. Adding an entry is therefore a deliberate act, and so is removing one.
 *
 * The other interaction-flavoured specs (listbox navigation, dialog/drawer/collapsible methods and events,
 * combobox autocomplete/match-mode/options/invoker-button/server-interaction/complex-options)
 * are NOT listed here: they are accepted for now and keep their behaviour spec.
 */
export const INTERACTION_ONLY_USE_CASES: Record<string, string> = {
  // Typing narrows a list that is already open: the claim is about what the list shows AFTER keystrokes.
  'use-case/combobox--narrow-a-long-list-by-typing':
    'typing narrows an open list; the claim is the result of keystrokes, not initial configuration',
  // Typing completes the textbox from a suggestion: the claim is the result of typing, not initial configuration.
  'use-case/combobox--suggest-while-you-type':
    'typing completes the textbox; the claim is the result of typing, not initial configuration',
  // Opening the list and scrolling it: the claim is the result of an open-then-scroll sequence.
  'use-case/select-rich--many-options-with-scrolling':
    'opening the list and scrolling it; the claim is the result of an interaction sequence, not initial configuration',
  // A resize is observed only after the textarea is shown or hidden: the claim is about a change after mount.
  'use-case/textarea--intersection-observer':
    'a resize observed after the textarea is shown or hidden; the claim is about a change after mount, not initial configuration',
  // Hover or a 500ms long-press shows the tooltip: the claim is the result of an input gesture.
  'use-case/tooltip--mobile-longpress':
    'hover or a 500ms long-press shows the tooltip; the claim is the result of a gesture, not initial configuration',
  // Popper places the content after the tooltip is opened: where it lands is the result of an opening, not of
  // initial configuration. The scenario and its convention checks stay; only the behaviour spec is excluded.
  'use-case/tooltip--placements':
    'Popper places the content after the tooltip opens; where it lands is the result of an opening, not initial configuration',
  'use-case/tooltip--override-popper-configuration':
    'Popper places the content after the tooltip opens, so the popperConfig override is seen on opening, not initial configuration',
  // Paste is handled differently from typing: the claim is the result of a paste event, not initial configuration.
  'use-case/input-amount--paste-behavior':
    'paste differs from typing; the claim is the result of a paste event, not initial configuration',
};

/** How a report shows the absence of a behaviour spec for an interaction-only use case: an absence, never a 0 or a pass. */
export const NOT_INITIAL_CONFIGURATION = 'n/a - interaction, not initial configuration';

/** The reason a use case has no behaviour spec, or `undefined` when it is behaviour-tested. */
export function interactionOnlyReason(name: string): string | undefined {
  return Object.hasOwn(INTERACTION_ONLY_USE_CASES, name) ? INTERACTION_ONLY_USE_CASES[name] : undefined;
}

/**
 * The class a use case's documented element is: the one the custom elements manifest names for `lion-<unit>`,
 * or else the lion `Lion<Name>` class when the unit's entrypoint exports it (`lion-select-rich` is used
 * throughout its docs but has no manifest entry). `undefined` for a system, or a unit with neither, so the
 * generated test never imports a name the entrypoint does not export.
 */
export function documentedClassFor({
  repoRoot,
  unit,
  tagClasses,
}: {
  repoRoot: string;
  unit: string;
  tagClasses: Record<string, string>;
}): string | undefined {
  const fromManifest = tagClasses[`lion-${unit}`];
  if (fromManifest) return fromManifest;
  const entrypoint = path.join(repoRoot, 'packages/ui/exports', `${unit}.js`);
  if (!fs.existsSync(entrypoint)) return undefined;
  const exported = [...fs.readFileSync(entrypoint, 'utf8').matchAll(/export\s*\{([^}]*)\}/g)].flatMap(match =>
    match[1].split(',').map(name => name.trim().split(/\s+as\s+/).pop() ?? ''),
  );
  const pascal = `Lion${unit
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')}`;
  return exported.includes(pascal) ? pascal : undefined;
}

/** Helper the generated test uses to look through shadow roots: the node's own shadow root and every nested one. */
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
  '  if (node.shadowRoot) visit(node.shadowRoot);',
  '  return found;',
  '};',
].join('\n');

/**
 * The generated behaviour test for one use case, or `undefined` when the use case is interaction-only
 * (`INTERACTION_ONLY_USE_CASES`): such a scenario has no behaviour spec at all, and that is the one decision point.
 *
 * The produced class is mounted the way the component behaviour tests mount it (its own registration is
 * reused, never defined twice). A `behaviour` entry's check then runs on the produced element; a `minimum`
 * entry only mounts it and checks that it upgraded.
 *
 * @param options.name scenario name, e.g. `use-case/switch--validation`
 * @param options.unit the component folder the use case documents, e.g. `switch`
 * @param options.where `file:line` of the documented heading
 * @param options.heading the heading as written in the docs
 * @param options.documentedClass the class the component's custom elements manifest names for `lion-<unit>`,
 *   or `undefined` when the section documents no single element (a system, or a component without a class)
 * @param options.entry the entry from `behaviours/index.ts`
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
  entry: UseCaseBehaviour;
}): TestScenario['behaviour'] {
  // The decision point: an interaction-only use case gets no behaviour spec (see INTERACTION_ONLY_USE_CASES).
  if (interactionOnlyReason(name) !== undefined) return undefined;
  const targetFile = targetFileFor(unit);
  const producedClass = classNameFor(unit);
  const testTag = testTagFor(unit);

  const documentedImport = documentedClass
    ? [
        `import { ${documentedClass} } from '${entrypointFor(unit)}';`,
        "import { LitElement, html } from 'lit';",
        "import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';",
      ]
    : [];
  // The fresh-element harness: the documented element is rendered by a host whose own scoped registry declares
  // it, which is how a consumer gets one. The tag is lion's convention for the unit (`lion-<unit>`), the same tag
  // the manifest and the entrypoint use. Not the global registry: see `freshDocumented` in behaviours/types.ts.
  const documentedTag = `lion-${unit}`;
  const freshHarness = documentedClass
    ? [
        '// A host whose OWN scoped registry declares the documented class and renders it in its template.',
        'class FreshHost extends ScopedElementsMixin(LitElement) {',
        '  static get scopedElements() {',
        `    return { ${JSON.stringify(documentedTag)}: ${documentedClass} };`,
        '  }',
        '  render() {',
        `    return html\`<${documentedTag}></${documentedTag}>\`;`,
        '  }',
        '}',
        `const FRESH_HOST_TAG = ${JSON.stringify(`${documentedTag}-fresh-host`)};`,
        'if (!customElements.get(FRESH_HOST_TAG)) {',
        '  customElements.define(FRESH_HOST_TAG, FreshHost);',
        '}',
        'const freshDocumented = async () => {',
        "  const host = await fixture('<' + FRESH_HOST_TAG + '></' + FRESH_HOST_TAG + '>');",
        '  await host.updateComplete;',
        `  const element = host.shadowRoot.querySelector(${JSON.stringify(documentedTag)});`,
        '  await element.updateComplete;',
        '  return element;',
        '};',
        '',
      ]
    : ['const freshDocumented = async () => undefined;', ''];
  // Found by CLASS, never by tag: a component may register its subclass under its own scoped tag.
  const documentedAll = documentedClass
    ? `[...(el instanceof ${documentedClass} ? [el] : []), ...all('*').filter(node => node instanceof ${documentedClass})]`
    : '[]';

  const lines: string[] = [
    "import { expect, fixture } from '@open-wc/testing';",
    ...documentedImport,
    '',
    `// Generated for ${name} (${where}, "${heading}").`,
    entry.kind === 'minimum'
      ? '// MINIMUM, not a behaviour assertion: the section documents no runtime behaviour that can be asserted.'
      : '// Template: mount the produced class, await its update, then run the check on the produced element.',
    ...(entry.kind === 'minimum' ? [`// Why: ${entry.reason}`] : []),
    '',
    ...producedClassLines(producedClass, targetFile, testTag),
    '',
    ...freshHarness,
    DEEP_QUERY,
    '',
    'const setup = async () => {',
    '  const el = await mount();',
    '  await el.updateComplete;',
    '  const root = el.shadowRoot ?? el;',
    '  const all = selector => deepQueryAll(root, selector);',
    '  const within = (node, selector) => deepQueryAll(node, selector);',
    `  const documentedAll = ${documentedAll};`,
    '  const documented = documentedAll[0];',
    '  const settle = async () => {',
    '    await el.updateComplete;',
    '    if (documented) await documented.updateComplete;',
    '    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)));',
    '  };',
    '  return { el, root, all, within, documented, documentedAll, freshDocumented, settle, expect };',
    '};',
    '',
  ];

  const describeName = JSON.stringify(name);
  if (entry.kind === 'minimum') {
    lines.push(
      `describe(${describeName}, () => {`,
      `  it(${JSON.stringify(`MINIMUM - ${heading}: ${entry.documented}`)}, async () => {`,
      '    const { el } = await setup();',
      `    expect(el, 'the produced component mounts and upgrades').to.be.instanceOf(${producedClass});`,
      '  });',
      '});',
      '',
    );
    return { description: entry.documented, testSource: lines.join('\n'), minimum: true };
  }

  lines.push(`const check = ${entry.check.toString()};`, '', `describe(${describeName}, () => {`);
  if (documentedClass) {
    lines.push(
      `  it(${JSON.stringify(`renders a ${documentedClass} from the produced component`)}, async () => {`,
      '    const { documented } = await setup();',
      `    expect(documented, 'the produced component renders a ${documentedClass}').to.not.equal(undefined);`,
      `    expect(documented, 'the scoped registry upgraded it').to.be.instanceOf(${documentedClass});`,
      '  });',
    );
  }
  lines.push(
    `  it(${JSON.stringify(`${heading}: ${entry.documented}`)}, async () => {`,
    '    await check(await setup());',
    '  });',
    '});',
    '',
  );

  return { description: entry.documented, testSource: lines.join('\n') };
}
