/**
 * Generates one small, isolated scenario per `@lion/ui` component and per system.
 *
 * ## The component contract
 *
 * A component scenario asks for a **component file**: one file that exports a class, renders the
 * component's documented element in its own template, and carries its own scoped element registry.
 * This replaced an earlier contract where the file exported a render *function* and the harness
 * supplied a host element to mount it in.
 *
 * The old contract was not neutral: the assertion "the component ends up in a scoped registry" was
 * satisfied by the host the *harness* wrote, not by the produced code. A model that imported the
 * class and called it a day passed. With a component file the produced code owns its rendering, so
 * the behaviour test mounts what the model actually wrote.
 *
 * ## The convention checks
 *
 * `entrypointChecks` asserts the import rules the `lion-ui` skill exists to teach:
 *
 *   - import through the class entrypoint (`@lion/ui/<name>.js`) and register the element through the
 *     host's scoped registry — NEVER through a global `@lion/ui/define/*` entrypoint, which opts out of
 *     the scoped registry the skill exists to teach;
 *   - never import a component from `@lion/*` directly;
 *   - never deep-import into `@lion/ui` internals (`@lion/ui/components/**`, `@lion/ui/src/**`),
 *     which is the import rule the skill actually states. Bare `lit` is NOT a violation:
 *     `@lion/ui/core.js` exports only mixins and utilities (no `LitElement`/`html`/`css`), and the
 *     skill's own canonical example is `import { html } from 'lit';`.
 *
 * Beyond that, a component scenario asserts the declared class is exported, that the documented tag
 * is used (markup or `createElement`), and that nothing else was written. The tag assertion is only
 * added when the custom elements manifest confirms the tag exists.
 *
 * ## Behaviour
 *
 * When the manifest confirms both a tag and its class, a behaviour test is attached. It imports the
 * *produced file*, mounts the produced class, and asserts the documented element is rendered and
 * upgraded. Two consequences, both deliberate:
 *
 *   - the mount reuses the produced file's own registration when it registers itself, and defines
 *     its own tag otherwise — registering the same constructor twice throws `NotSupportedError`,
 *     which would fail the whole module with an unhelpful message;
 *   - the harness supplies no host, so the scoped registry in play is the one the produced code
 *     created. `customElements.get('<tag>')` must therefore not be used as a probe.
 *
 * System scenarios ask for an example module, not a component, so they carry a MINIMUM behaviour test
 * (`systemMinimumBehaviour`): the example loads and upgrades what it renders. Each system's documented
 * behaviour is asserted by its own use-case scenarios, which run it on a concrete example.
 *
 * The accepted entrypoints and the tag/class facts are derived from the repository
 * (`packages/ui/exports/*`, `custom-elements.json`), so the checks assert what this codebase
 * actually ships rather than a hand-maintained list.
 */

import {
  COMPONENT_SYNONYMS,
  SYSTEM_SYNONYMS,
} from '../../../../scripts/lib/component-synonyms.mjs';
import type { TestScenario, ScenarioCheck } from './types.ts';

/** Component folders under `packages/ui/components` that are not standalone visual components. */
export /**
 * User-facing descriptions + synonyms per component, used to build the goal of the generated
 * prompts. The prompt must describe what the user wants and let the model resolve it to the right
 * @lion/ui component - it must NOT name the component or its tag, otherwise it leaks the answer and
 * stops testing whether the skill teaches the mapping.
 */
const COMPONENT_PROMPTS: Record<string, { description: string; synonyms: string[] }> = {
  accordion: {
    description:
      'a vertically stacked set of interactive headings, each revealing a section of content',
    synonyms: ['accordion', 'expandable headings', 'disclosure sections'],
  },
  button: { description: 'a clickable button', synonyms: ['button', 'action button'] },
  calendar: {
    description: 'a calendar widget to pick a date',
    synonyms: ['calendar', 'date grid'],
  },
  'checkbox-group': {
    description: 'a group of checkboxes',
    synonyms: ['checkbox group', 'multiple choices'],
  },
  collapsible: {
    description: 'a section that expands and collapses',
    synonyms: ['collapsible', 'expandable section'],
  },
  combobox: {
    description: 'a text input with a dropdown list of suggestions',
    synonyms: ['combobox', 'autocomplete', 'dropdown input'],
  },
  dialog: {
    description: 'a modal window on top of the page',
    synonyms: ['dialog', 'modal', 'popup'],
  },
  drawer: {
    description: 'a panel that slides in from the side',
    synonyms: ['drawer', 'side panel', 'off-canvas'],
  },
  fieldset: {
    description: 'a labelled group of related fields',
    synonyms: ['fieldset', 'field group'],
  },
  form: { description: 'a form that manages its fields', synonyms: ['form', 'form wrapper'] },
  input: { description: 'a single-line text input', synonyms: ['input', 'text field'] },
  'input-amount': {
    description: 'a field for entering a monetary amount',
    synonyms: ['amount input', 'money field'],
  },
  'input-amount-dropdown': {
    description: 'an amount field with a currency selector',
    synonyms: ['amount with currency', 'currency amount input'],
  },
  'input-date': { description: 'a date input', synonyms: ['date input', 'date field'] },
  'input-datepicker': {
    description: 'a date input that opens a calendar picker',
    synonyms: ['datepicker', 'date picker field'],
  },
  'input-email': {
    description: 'an email address input',
    synonyms: ['email input', 'email field'],
  },
  'input-file': {
    description: 'a file upload control',
    synonyms: ['file input', 'file picker', 'upload'],
  },
  'input-iban': {
    description: 'an IBAN account number input',
    synonyms: ['IBAN field', 'bank account number input'],
  },
  'input-range': {
    description: 'a slider to pick a value in a range',
    synonyms: ['range slider', 'slider'],
  },
  'input-stepper': {
    description: 'a number input with increment and decrement buttons',
    synonyms: ['stepper', 'number stepper'],
  },
  'input-tel': { description: 'a telephone number input', synonyms: ['phone input', 'tel field'] },
  'input-tel-dropdown': {
    description: 'a phone input with a country-code selector',
    synonyms: ['phone with country code', 'tel dropdown'],
  },
  listbox: {
    description: 'a list of options with a single selection',
    synonyms: ['listbox', 'option list'],
  },
  menu: {
    description: 'a menu of items with keyboard navigation',
    synonyms: ['menu', 'dropdown menu'],
  },
  pagination: {
    description: 'page navigation controls',
    synonyms: ['pagination', 'pager', 'page numbers'],
  },
  'progress-indicator': {
    description: 'a progress indicator',
    synonyms: ['progress bar', 'spinner', 'loading indicator'],
  },
  'radio-group': {
    description: 'a group of radio buttons',
    synonyms: ['radio group', 'single choice'],
  },
  select: { description: 'a dropdown select', synonyms: ['select', 'dropdown'] },
  'select-rich': {
    description: 'a select with fully custom options',
    synonyms: ['rich select', 'custom dropdown'],
  },
  steps: {
    description: 'a multi-step progress indicator',
    synonyms: ['steps', 'step indicator', 'wizard steps'],
  },
  switch: { description: 'an on/off switch', synonyms: ['switch', 'toggle'] },
  tabs: { description: 'a set of tabs with panels', synonyms: ['tabs', 'tab panel'] },
  textarea: { description: 'a multi-line text input', synonyms: ['textarea', 'multi-line input'] },
  tooltip: {
    description: 'a small popup with extra information',
    synonyms: ['tooltip', 'hint popup'],
  },
};

// ROUTING scenario (`component/<unit>`): the goal must NOT name the unit, because the question is whether
// the model knows which component the user means. The IMPLEMENTATION twin (`use-case/<unit>--<slug>`,
// useCases.ts) names the unit on purpose. Do not add the unit here.
function goalPrompt(componentName: string): string {
  const entry = COMPONENT_SYNONYMS[componentName];
  if (!entry)
    return `Goal: a component that renders the documented lion component for ${componentName}.`;
  return `Goal: ${entry.description}.`;
}

/** The goal of a system scenario: the system's description, never its name. */
function systemDescription(systemName: string): string {
  const entry = SYSTEM_SYNONYMS[systemName];
  if (!entry) return `an example that uses the "${systemName}" system of @lion/ui`;
  return entry.description;
}

export const NON_VISUAL_COMPONENT_DIRS = [
  'core',
  'localize',
  'overlays',
  'icon',
  'form-core',
  'form-integrations',
  'helpers',
  'validate-messages',
];

/** Systems documented under `docs/fundamentals/systems`. */
export const SYSTEM_NAMES = ['core', 'form', 'icon', 'localize', 'overlays'];

/**
 * Systems whose documentation puts a *consumer* module first and the system module second, so the
 * scenario must accept what the docs put first rather than pinning the system API.
 *
 * `overlays` is the measured case. Its reference states "Usually you will use `lion-dialog` (or
 * `lion-tooltip` if this makes more sense)" and its very first example imports `LionDialog` from
 * `@lion/ui/dialog.js`; `@lion/ui/overlays.js` carries the OverlayController/OverlayMixin API the
 * docs present *second*. Six of six samples over two n=3 sweeps produced the working dialog example
 * and were failed by a contract that only accepted `overlays.js` — the docs were right, the contract
 * was wrong. All three routes ship (`packages/ui/exports/{overlays,dialog,tooltip}.js`).
 */
export const SYSTEM_CONSUMER_ENTRYPOINTS: Record<string, string[]> = {
  overlays: ['overlays', 'dialog', 'tooltip'],
};

/** The file system scenarios still write; their contract is unchanged. */
const SYSTEM_TARGET_FILE = 'src/example.js';

/** The produced component file: `my-accordion` -> `src/my-accordion.js`. */
export function targetFileFor(componentName: string): string {
  // Neutral boilerplate so the filename never leaks the component: identical for every scenario.
  return 'src/my-elem.js';
}

/** The class the produced file must export. Neutral, so the class name never reveals the component. */
export function classNameFor(componentName: string): string {
  return 'MyElem';
}

/** The tag the behaviour test defines when the produced file does not register itself. */
export function testTagFor(componentName: string): string {
  return `test-my-${componentName}`;
}

/**
 * The mount every generated behaviour test shares: the source that gives the produced class a tag and
 * renders it in a fixture. Used by component, use-case and hand-authored behaviour tests alike.
 *
 * The produced file owns its registration. A consumer's own component is usually registered under a tag
 * of its choosing (`customElements.define('my-elem', MyElem)`), and a consumer that composes lion
 * components through `static scopedElements` may register nothing at all. Neither is asked of the model,
 * and neither is required:
 *
 *   - the class is registered somewhere: the tag it was registered under is mounted;
 *   - the class is not registered: the harness defines its own test-only tag once, and mounts that.
 *
 * How the tag is known: the produced module is imported AFTER `customElements.define` is wrapped, so each
 * registration it makes is recorded against its constructor. `customElements.getName` would answer the same
 * question, but the browser the behaviour tier runs (Playwright Chromium, as the harness launches it) does
 * not provide it, so it cannot be the mechanism. A class is therefore never defined twice, which is the
 * only way to get `NotSupportedError`.
 *
 * Why there is NO expectation of a particular tag: an earlier version required the produced file to
 * register the class as `my-<unit>` (`customElements.get(derived) === MyElem`), and otherwise defined a
 * test tag with the same constructor. A consumer that registers its component under any other name then
 * failed with "registered the class under an unknown tag", and a consumer that registers nothing hit the
 * same error. That demanded the subclasser's act and punished the documented consumer path. Do not
 * re-add a tag expectation here, and do not probe the registry by tag name.
 *
 * @param producedClass the class the produced file exports (`MyElem`)
 * @param targetFile the produced file, relative to the sandbox (`src/my-elem.js`)
 * @param testTag the tag the harness defines when the produced file registers nothing (`test-my-drawer`)
 */
export function producedClassLines(producedClass: string, targetFile: string, testTag: string): string[] {
  return [
    '// The produced module is imported after the registry is wrapped, so every tag it registers a class',
    '// under is recorded. The wrapper is removed straight after the import.',
    'const registrations = new Map();',
    'const nativeDefine = customElements.define;',
    'customElements.define = function (name, ctor, options) {',
    '  registrations.set(ctor, name);',
    '  return nativeDefine.call(this, name, ctor, options);',
    '};',
    `const { ${producedClass} } = await import('./${targetFile}');`,
    'delete customElements.define;',
    '',
    '// Mount the class under the tag it is registered with, or under the test tag when it is registered with',
    '// none. The test tag is defined once for the whole module: every test in it mounts, and a second',
    '// definition of the same class would throw NotSupportedError.',
    `const TEST_TAG = ${JSON.stringify(testTag)};`,
    `const registeredAs = registrations.get(${producedClass}) ?? null;`,
    'if (registeredAs === null) {',
    '  if (customElements.get(TEST_TAG)) {',
    "    throw new Error('the test tag ' + TEST_TAG + ' is already taken by another class');",
    '  }',
    `  customElements.define(TEST_TAG, ${producedClass});`,
    '}',
    'const mount = () => {',
    '  const tag = registeredAs ?? TEST_TAG;',
    "  return fixture('<' + tag + '></' + tag + '>');",
    '};',
  ];
}

/** Repository facts the generated checks depend on. */
export type LionUiScenarioContext = {
  /** Custom-element tag names confirmed by `packages/ui/custom-elements.json`. */
  knownTags?: string[];
  /** Names that ship a `@lion/ui/define/lion-<name>.js` entrypoint. */
  defineEntrypoints?: string[];
  /** Custom-element tag -> class name, from the custom elements manifest (e.g. `lion-button`). */
  tagClasses?: Record<string, string>;
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** The `@lion/ui` class entrypoint, e.g. `input-amount` -> `@lion/ui/input-amount.js`. */
export function entrypointFor(name: string): string {
  return `@lion/ui/${name}.js`;
}

/**
 * The import-policy checks, which every scenario shares. The caller adds `exists` and
 * `noExtraFiles` around them, plus whatever else its own contract demands.
 *
 * One way only: importing the class from `@lion/ui/x.js`. A global
 * `@lion/ui/define/lion-x.js` entrypoint is never accepted - it opts out of the host's scoped registry,
 * which is the exact rule this skill teaches (and which the check below fails on).
 */
export function entrypointChecks(
  file: string,
  name: string,
  options: { acceptedEntrypoints?: string[] } = {},
): ScenarioCheck[] {
  // The primary entrypoint, plus any documented consumer alternative. A single accepted entrypoint
  // keeps the plain specifier, so the pattern and its description read exactly as before.
  const accepted = options.acceptedEntrypoints ?? [name];
  const alternation = accepted.map(escapeRegExp).join('|');
  const specifierPart = accepted.length === 1 ? escapeRegExp(name) : `(?:${alternation})`;
  const classImport = `from\\s+['"]@lion/ui/${specifierPart}\\.js['"]`;

  return [
    {
      type: 'matches',
      file,
      pattern: classImport,
      description:
        accepted.length === 1
          ? `imports '${entrypointFor(name)}' and never a global define entrypoint`
          : `imports one of ${accepted
              .map(entry => `'${entrypointFor(entry)}'`)
              .join(', ')} and never a global define entrypoint`,
    },
    {
      type: 'notMatches',
      file,
      pattern: `from\\s+['"]@lion/${specifierPart}['"]`,
      description:
        accepted.length === 1
          ? `does not import from '@lion/${name}' directly`
          : `does not import from ${accepted
              .map(entry => `'@lion/${entry}'`)
              .join(', ')} directly`,
    },
    {
      type: 'notMatches',
      file,
      pattern: '@lion/ui/(components|src)/',
      description: 'does not deep-import from @lion/ui internals',
    },
    {
      // A placeholder specifier is a placeholder the model copied verbatim instead of resolving it
      // to a real module. Measured: the skill's own validator example shipped
      // `import { Required, MinLength } from '<lion-validate>';` and every model that followed it
      // wrote the literal `<lion-validate>` into its file — which neither `namedExportsExist` nor
      // `importsResolve` catches, because both skip bare/unknown specifiers. `from '<...>'` is never
      // a valid specifier, so this fails the run rather than passing a file that cannot load.
      type: 'notMatches',
      file,
      pattern: `from\\s+['"]<[^'"<>]+>['"]`,
      description: 'imports nothing from a placeholder specifier',
    },
    {
      // Every relative import must resolve to a file this run wrote. `@lion/ui/*` and bare packages
      // are resolved against the real repo, so they are out of scope here.
      type: 'importsResolve',
      file,
      description: 'imports only relative modules that exist in the run',
    },
    {
      // Every named binding imported from `@lion/ui/*` must be one the entrypoint actually exports.
      // Measured: `LionMenuItem` from `@lion/ui/menu.js` — the class is `LionMenuitem`, small `i` —
      // is refused by the browser ("does not provide an export named 'LionMenuItem'") and the
      // behaviour tier surfaces it only as "Could not import your test module".
      // Bare packages too (`includePackages`): system/core sample 3 imported `dedupeMixin` from 'lit', as the
      // docs show, and passed every convention check although lit does not export it.
      type: 'namedExportsExist',
      file,
      includePackages: true,
      description: 'imports only bindings its @lion/ui entrypoints and packages export',
    },
  ];
}

function declarationChecks(file: string): ScenarioCheck[] {
  return [
    { type: 'exists', file },
    {
      type: 'noExtraFiles',
      file,
      description: 'creates no files other than the deliverable',
    },
  ];
}

function starterFile(description: string): string {
  // Deliberately EMPTY apart from the TODO: a stub that imports something, or states a convention,
  // pre-answers the checks that assert that convention and makes them self-fulfilling. The
  // scenario linter (L6) enforces this.
  return [`// TODO: ${description}`, ''].join('\n');
}

/**
 * A behaviour test for a component, written against the **produced file**.
 *
 * It mounts the produced class directly. When the produced file registers that class itself, its
 * tag is reused; otherwise the test defines one of its own. No host is supplied, so the scoped
 * registry in play belongs to the produced code.
 */
function componentBehaviour(
  componentName: string,
  tagName: string,
  className: string,
): NonNullable<TestScenario['behaviour']> {
  const targetFile = targetFileFor(componentName);
  const producedClass = classNameFor(componentName);
  const testTag = testTagFor(componentName);

  return {
    description: `the produced component renders <${tagName}> and declares it in its scoped registry`,
    testSource: [
      "import { expect, fixture } from '@open-wc/testing';",
      `import { ${className} } from '${entrypointFor(componentName)}';`,
      '',
      ...producedClassLines(producedClass, targetFile, testTag),
      '',
      `describe('component/${componentName}', () => {`,
      `  it('renders <${tagName}> from the produced component', async () => {`,
      '    const el = await mount();',
      '    const root = el.shadowRoot ?? el;',
      `    const rendered = root.querySelector('${tagName}');`,
      `    expect(rendered, 'the component renders <${tagName}>').to.not.equal(null);`,
      `    expect(rendered, 'the scoped registry upgraded it').to.be.instanceOf(${className});`,
      '    // Composing a lion component in an app component is declaring it in static scopedElements: the',
      '    // consumer\'s own registry resolves the tag, so the lion class is never registered globally.',
      `    expect(${producedClass}.scopedElements?.['${tagName}'], 'the component declares <${tagName}> in its static scopedElements').to.equal(${className});`,
      '  });',
      '});',
      '',
    ].join('\n'),
  };
}

/**
 * @param componentName folder name under `packages/ui/components`, e.g. `button`
 * @param context repository facts (known tags, available define entrypoints, tag -> class)
 */
export function createComponentScenario(
  componentName: string,
  context: LionUiScenarioContext = {},
): TestScenario {
  const { knownTags = [], defineEntrypoints = [], tagClasses = {} } = context;
  const tagName = `lion-${componentName}`;
  const targetFile = targetFileFor(componentName);
  const producedClass = classNameFor(componentName);
  const [exists, noExtraFiles] = declarationChecks(targetFile);

  const checks: ScenarioCheck[] = [
    exists,
    {
      type: 'matches',
      file: targetFile,
      pattern: `export class ${producedClass}`,
      description: `exports the class \`${producedClass}\``,
    },
    ...entrypointChecks(targetFile, componentName),
  ];

  const tagConfirmed = knownTags.includes(tagName);
  if (tagConfirmed) {
    // Accept the tag in markup or created programmatically: both name the documented element.
    // Asserting only literal markup penalises an otherwise correct example (observed in a real run).
    const escapedTag = escapeRegExp(tagName);
    checks.push({
      type: 'matches',
      file: targetFile,
      pattern: `<${escapedTag}(?:[\\s>/]|$)|createElement\\(\\s*['"]${escapedTag}['"]`,
      description: `uses the <${tagName}> element (markup or createElement)`,
    });
  }

  checks.push({
    type: 'noUnusedImports',
    file: targetFile,
    description: 'imports nothing it does not use',
  });
  // Consumption is measured, not prompted: the slimmer prompt no longer says how to consume, so the
  // harness must still pin it. A subclass is a supported path but out of scope here, and a global
  // define entrypoint opts out of the host's scoped registry.
  checks.push({
    type: 'notMatches',
    file: targetFile,
    pattern: '@lion/ui/define/',
    description: 'does not use a global define entrypoint',
  });
  checks.push({
    type: 'notMatches',
    file: targetFile,
    pattern: 'extends\\s+Lion[A-Za-z]*',
    description: 'consumes lion rather than subclassing it',
  });
  checks.push(noExtraFiles);

  const scenario: TestScenario = {
    name: `component/${componentName}`,
    kind: 'component',
    description: `Minimal component file for the "${componentName}" component.`,
    prompt: [
      `Create \`${targetFile}\`. Create that file only — nothing else.`,
      `It must export a class named \`${producedClass}\`.`,
      goalPrompt(componentName),
    ].join(' '),
    targetFile,
    files: {
      [targetFile]: starterFile(`create the "${componentName}" component in this file.`),
    },
    checks,
  };

  // The behaviour test needs the class the produced file composes, to check it was upgraded.
  const className = tagClasses[tagName];
  if (tagConfirmed && className) {
    scenario.behaviour = componentBehaviour(componentName, tagName, className);
  }

  return scenario;
}

/**
 * The behaviour test of a system scenario: a MINIMUM, labelled as such in the source and the report.
 *
 * The produced file is an example module, and its shape (what it exports, what it renders) is the
 * model's choice, so the system's documented behaviour cannot be asserted from the outside. What can be:
 * the example loads in a real browser without throwing, and every `lion-*` element it leaves in the page
 * is upgraded, so it does not render a component that was never registered.
 */
function systemMinimumBehaviour(systemName: string): NonNullable<TestScenario['behaviour']> {
  return {
    description: 'MINIMUM: the example loads and every lion element it renders is upgraded',
    minimum: true,
    testSource: [
      "import { expect } from '@open-wc/testing';",
      `import * as example from './${SYSTEM_TARGET_FILE}';`,
      '',
      '// MINIMUM: the example is a module whose shape is the model\'s choice, so only the documented',
      '// minimum is asserted here (it loads, and what it renders is upgraded), not the system\'s behaviour.',
      `describe('system/${systemName}', () => {`,
      "  it('MINIMUM: loads the example without throwing and upgrades every lion element it renders', async () => {",
      // `typeof`, not chai's `an('object')`: chai reads a module namespace as type "Module" and hangs the browser.
      "    expect(typeof example, 'the example module loads').to.equal('object');",
      '    await new Promise(resolve => setTimeout(resolve, 0));',
      "    const pending = [...document.querySelectorAll(':not(:defined)')]",
      "      .filter(node => node.localName.startsWith('lion-'))",
      '      .map(node => node.localName);',
      "    expect(pending, 'every lion element on the page is defined and upgraded').to.deep.equal([]);",
      '  });',
      '});',
      '',
    ].join('\n'),
  };
}

/**
 * @param systemName one of `SYSTEM_NAMES`, e.g. `form`
 * @param context repository facts (available define entrypoints)
 */
export function createSystemScenario(
  systemName: string,
  context: LionUiScenarioContext = {},
): TestScenario {
  const [exists, noExtraFiles] = declarationChecks(SYSTEM_TARGET_FILE);

  return {
    name: `system/${systemName}`,
    kind: 'system',
    description: `Minimal example exercising the "${systemName}" system.`,
    prompt: [
      `Add a minimal example to \`${SYSTEM_TARGET_FILE}\` that shows ${systemDescription(systemName)}.`,
      'Create that file only — nothing else.',
    ].join(' '),
    targetFile: SYSTEM_TARGET_FILE,
    files: {
      [SYSTEM_TARGET_FILE]: starterFile(`add an example that uses the "${systemName}" system.`),
    },
    behaviour: systemMinimumBehaviour(systemName),
    checks: [
      exists,
      ...entrypointChecks(SYSTEM_TARGET_FILE, systemName, {
        acceptedEntrypoints: SYSTEM_CONSUMER_ENTRYPOINTS[systemName],
      }),
      {
        type: 'noUnusedImports',
        file: SYSTEM_TARGET_FILE,
        description: 'imports nothing it does not use',
      },
      {
        type: 'notMatches',
        file: SYSTEM_TARGET_FILE,
        pattern: '@lion/ui/define/',
        description: 'does not use a global define entrypoint',
      },
      noExtraFiles,
    ],
  };
}

/**
 * Build the full component + system scenario set.
 * @param options.components component folder names to cover
 * @param options.systems system names to cover (defaults to `SYSTEM_NAMES`)
 * @param options.knownTags custom-element tags confirmed by the CEM (enables tag assertions)
 * @param options.defineEntrypoints names shipping a `define/lion-<name>.js` entrypoint
 * @param options.tagClasses tag -> class name from the CEM (enables behaviour tests)
 */
export function createLionUiScenarios({
  components,
  systems = SYSTEM_NAMES,
  knownTags = [],
  defineEntrypoints = [],
  tagClasses = {},
}: {
  components: string[];
  systems?: string[];
  knownTags?: string[];
  defineEntrypoints?: string[];
  tagClasses?: Record<string, string>;
}): TestScenario[] {
  const context: LionUiScenarioContext = { knownTags, defineEntrypoints, tagClasses };

  const componentScenarios = components
    .filter(name => !NON_VISUAL_COMPONENT_DIRS.includes(name))
    .map(name => createComponentScenario(name, context));

  const systemScenarios = systems
    .filter(name => name !== 'index')
    .map(name => createSystemScenario(name, context));

  return [...componentScenarios, ...systemScenarios];
}
