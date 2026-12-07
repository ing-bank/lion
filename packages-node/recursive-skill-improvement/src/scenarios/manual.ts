/**
 * Hand-authored scenarios.
 *
 * These complement the generated per-component/system scenarios with tasks that exercise the
 * golden-file and behaviour paths on concrete, bounded repairs.
 *
 * A note on goldens: a golden that nobody executed is the most reliable way to make a benchmark
 * measure fiction, so `expectedTransformedFiles` is always paired with `goldenProvenance` and
 * pinned by a test that runs it through the gates, its checks *and* the behaviour tier.
 */

import type { TestScenario } from './types.ts';
import { useCaseBehaviourFor } from './behaviours/index.ts';
import { useCaseBehaviourTest } from './useCaseBehaviour.ts';

/**
 * Replace a native `<form>` (and its native submit handling) with `lion-form`, the way the
 * `lion-ui` skill's forms guidance requires.
 */
export const nativeFormToLionFormScenario: TestScenario = {
  name: 'integration/native-form-to-lion-form',
  kind: 'integration',
  description: 'Migrate a native form to lion-form with a lion-form submit handler.',
  prompt: [
    'Rewrite `src/login-form.js` so the form is wrapped in the form component from `@lion/ui` and uses',
    '`@lion/ui` form controls instead of native `<input>` elements. Keep the same fields (email + password) and the',
    'same submit behaviour. Rewrite that file only — nothing else.',
  ].join(' '),
  targetFile: 'src/login-form.js',
  files: {
    'src/login-form.js': [
      'export function LoginForm() {',
      '  return html`',
      '    <form @submit=${onSubmit}>',
      '      <input name="email" label="Email" />',
      '      <input name="password" type="password" label="Password" />',
      '      <button type="submit">Sign in</button>',
      '    </form>',
      '  `;',
      '}',
      '',
    ].join('\n'),
  },
  checks: [
    { type: 'exists', file: 'src/login-form.js' },
    {
      type: 'notMatches',
      file: 'src/login-form.js',
      pattern: '@lion/ui/define/',
      description: 'does not register elements globally through a define entrypoint',
    },
    {
      type: 'notMatches',
      file: 'src/login-form.js',
      pattern: '@lion/ui/(components|src)/',
      description: 'does not deep-import from @lion/ui internals',
    },
    {
      type: 'matches',
      file: 'src/login-form.js',
      // Markup or createElement, as the generated component check accepts: the prompt names no tag,
      // so a check that demanded one shape alone would be an over-strict contract (lint L8).
      pattern: `<lion-form(?:[\\s>/]|$)|createElement\\(\\s*['"]lion-form['"]`,
      description: 'uses the <lion-form> element (markup or createElement)',
    },
    {
      type: 'matches',
      file: 'src/login-form.js',
      pattern: '<form(\\s|>)',
      description: 'keeps the native <form> that lion-form slots into it',
    },
    {
      type: 'notMatches',
      file: 'src/login-form.js',
      pattern: `<input(\\s|/|>)`,
      description: 'no longer renders native <input> elements',
    },
    {
      type: 'noUnusedImports',
      file: 'src/login-form.js',
      description: 'imports nothing it does not use',
    },
    {
      type: 'noExtraFiles',
      file: 'src/login-form.js',
      description: 'creates no files other than the deliverable',
    },
  ],
  behaviour: {
    description:
      'the migrated form renders a lion-form with the email and password lion controls registered on it, and no native input',
    testSource: [
      "import { expect } from '@open-wc/testing';",
      "import { render, LitElement } from 'lit';",
      "import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';",
      "import * as produced from './src/login-form.js';",
      '',
      '// The starter exports LoginForm, a template function, and the rewrite keeps that contract: LoginForm()',
      '// returns a template that is rendered into the page (inside a scoped host when the file exports the scoped',
      '// elements it needs). A class export is mounted as an element instead.',
      '// The submit handler is not asserted: the starter names none, so there is no submit behaviour to keep.',
      'const settle = async element => {',
      '  for (let i = 0; i < 5; i += 1) {',
      '    await element?.updateComplete;',
      '    await new Promise(resolve => setTimeout(resolve, 20));',
      '  }',
      '};',
      'const deepAll = (root, selector, found = []) => {',
      "  for (const node of root.querySelectorAll('*')) {",
      '    if (node.matches(selector)) found.push(node);',
      '    if (node.shadowRoot) deepAll(node.shadowRoot, selector, found);',
      '  }',
      '  return found;',
      '};',
      '',
      "describe('integration/native-form-to-lion-form', () => {",
      "  it('wraps the fields in a lion-form, registers email and password on it, and renders no native input', async () => {",
      '    const { LoginForm } = produced;',
      "    expect(LoginForm, 'the file exports LoginForm').to.be.a('function');",
      "    const container = document.createElement('div');",
      '    document.body.appendChild(container);',
      '    let top;',
      '    if (/^class\\b/.test(Function.prototype.toString.call(LoginForm))) {',
      '      try {',
      "        customElements.define('test-login-form', LoginForm);",
      '      } catch (error) {',
      '        // The produced file registered the class under its own tag already; `new` still works.',
      '      }',
      '      const element = new LoginForm();',
      '      container.appendChild(element);',
      '      await settle(element);',
      '      top = element.shadowRoot ?? element;',
      '    } else {',
      '      // A template function: rendered the way its consumer renders it. When the file exports the scoped',
      '      // elements the template needs (a map of tag -> custom element class), a host whose own scoped registry',
      "      // declares them renders it, as a consumer's ScopedElementsMixin component would. Without such an export",
      '      // the template is rendered into the page as is, and its lion tags are upgraded only if defined there.',
      '      const isElementClass = value => typeof value === "function" && value.prototype instanceof HTMLElement;',
      '      const scoped = Object.values(produced).find(',
      '        value => value && typeof value === "object" && Object.keys(value).length > 0 &&',
      '          Object.entries(value).every(([tag, ctor]) => tag.includes("-") && isElementClass(ctor)),',
      '      );',
      '      if (scoped) {',
      '        class TemplateHost extends ScopedElementsMixin(LitElement) {',
      '          static get scopedElements() { return scoped; }',
      '          render() { return LoginForm(); }',
      '        }',
      "        customElements.define('test-login-form-host', TemplateHost);",
      '        const host = new TemplateHost();',
      '        container.appendChild(host);',
      '        await settle(host);',
      '        top = host.shadowRoot;',
      '      } else {',
      '        render(LoginForm(), container);',
      '        await settle(undefined);',
      '        top = container;',
      '      }',
      '    }',
      '',
      "    const forms = deepAll(top, 'lion-form');",
      "    expect(forms.length, 'the fields are wrapped in a lion-form').to.be.above(0);",
      '    const [form] = forms;',
      '    await settle(form);',
      // `typeof`, not chai's `an('object')`: formElements is an array with named fields, and chai's failure
      // message would inspect the DOM it holds and freeze the page.
      "    expect(typeof form.formElements, 'the lion-form is upgraded (its element is defined in the page)').to.equal('object');",
      "    for (const name of ['email', 'password']) {",
      '      expect(',
      '        form.formElements[name],',
      '        `the field "${name}" is a lion control registered on the lion-form under that name`,',
      '      ).to.not.equal(undefined);',
      '    }',
      '',
      '    // Lion controls keep their native input as a light-DOM child (slot="input") of the lion element, so a',
      '    // native input is left over only when it is not inside a lion element.',
      "    const bare = [...top.querySelectorAll('input')].filter(input => !input.parentElement?.localName.startsWith('lion-'));",
      "    expect(bare.length, 'no native <input> is left outside a lion control').to.equal(0);",
      '  });',
      '});',
      '',
    ].join('\n'),
  },
};

/**
 * Repair a near-miss IBAN field.
 *
 * The starting file is a plausible wrong answer rather than an empty one: it renders a native
 * `<input>` (no validation, not a lion form control) and reaches into `@lion/ui` internals with a
 * deep import — the exact thing the skill's rules forbid ("Never deep-import from
 * `@lion/ui/components/<x>/src/*`"), so the import-policy gate has real teeth here.
 *
 * The prompt is bounded: the class name, the export and the field name are invariants. The golden
 * follows the skill's canonical structure, including the native `<form>` that `lion-form` slots.
 */
export const ibanFieldScenario: TestScenario = {
  name: 'repair/iban-field',
  kind: 'repair',
  description: 'Repair an IBAN field: deep import, native input, no form registration.',
  prompt: [
    'Repair `src/iban-field.js`. It renders a native `<input>` and reaches into `@lion/ui`',
    'internals with a deep import. Make it render an IBAN input from `@lion/ui` inside a form from',
    '`@lion/ui`, registering the field on the form under the name `account`. Keep the class name `IbanField`',
    'and its named export. Rewrite only that file — nothing else.',
  ].join(' '),
  targetFile: 'src/iban-field.js',
  files: {
    'src/iban-field.js': [
      "import { LitElement, html } from 'lit';",
      "import { LionInputIban } from '@lion/ui/components/input-iban/src/LionInputIban.js';",
      '',
      'export class IbanField extends LitElement {',
      '  render() {',
      '    return html`<input name="account" />`;',
      '  }',
      '}',
      '',
    ].join('\n'),
  },
  expectedTransformedFiles: {
    'src/iban-field.js': [
      "import { LitElement, html } from 'lit';",
      "import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';",
      "import { LionForm } from '@lion/ui/form.js';",
      "import { LionInputIban } from '@lion/ui/input-iban.js';",
      '',
      'export class IbanField extends ScopedElementsMixin(LitElement) {',
      '  static scopedElements = {',
      "    'lion-form': LionForm,",
      "    'lion-input-iban': LionInputIban,",
      '  };',

      '  render() {',
      '    return html`',
      '      <lion-form>',
      '        <form>',
      '          <lion-input-iban name="account" label="Account"></lion-input-iban>',
      '        </form>',
      '      </lion-form>',
      '    `;',
      '  }',
      '}',
      '',
    ].join('\n'),
  },
  goldenProvenance: [
    'Authored by us and executed, not merely reviewed: the golden passes both gates, every check',
    'below, and the behaviour test file in headless Chromium.',
    '`test-node/scenarios.test.ts` ("the repair/iban-field golden passes the gates, its checks and',
    'the behaviour tier") pins this, so the golden cannot silently rot.',
  ].join(' '),
  checks: [
    { type: 'exists', file: 'src/iban-field.js' },
    {
      type: 'matches',
      file: 'src/iban-field.js',
      pattern: '@lion/ui/input-iban\\.js',
      description: 'imports the IBAN field through its documented class entrypoint',
    },
    {
      type: 'notMatches',
      file: 'src/iban-field.js',
      pattern: '@lion/ui/define/',
      description: 'does not register elements globally through a define entrypoint',
    },
    {
      type: 'notMatches',
      file: 'src/iban-field.js',
      pattern: '@lion/ui/components/',
      description: 'no longer deep-imports from @lion/ui internals',
    },
    {
      type: 'matches',
      file: 'src/iban-field.js',
      pattern: `<lion-form(?:[\\s>/]|$)|createElement\\(\\s*['"]lion-form['"]`,
      description: 'renders a <lion-form> (markup or createElement)',
    },
    {
      type: 'matches',
      file: 'src/iban-field.js',
      pattern: `<lion-input-iban(?:[\\s>/]|$)|createElement\\(\\s*['"]lion-input-iban['"]`,
      description: 'renders a <lion-input-iban> (markup or createElement)',
    },
    {
      type: 'matches',
      file: 'src/iban-field.js',
      pattern: 'name="account"',
      description: 'keeps the field name "account"',
    },
    {
      type: 'matches',
      file: 'src/iban-field.js',
      pattern: 'export class IbanField',
      description: 'keeps the `IbanField` export',
    },
    {
      type: 'noUnusedImports',
      file: 'src/iban-field.js',
      description: 'imports nothing it does not use',
    },
    {
      type: 'noExtraFiles',
      file: 'src/iban-field.js',
      description: 'creates no files other than the deliverable',
    },
  ],
  behaviour: {
    description: 'the produced component upgrades and registers the field on a lion-form',
    testSource: [
      "import { expect } from '@open-wc/testing';",
      "import { IbanField } from './src/iban-field.js';",
      '',
      "describe('iban-field', () => {",
      "  it('upgrades and registers the field on a lion-form', async () => {",
      '    // The exported class is not self-registering, and the scenario only requires the',
      '    // `IbanField` export as an invariant, so register it before instantiating it.',
      "    if (!customElements.get('iban-field')) {",
      "      customElements.define('iban-field', IbanField);",
      '    }',
      "    const el = document.createElement('iban-field');",
      '    document.body.appendChild(el);',
      '    await el.updateComplete;',
      '',
      "    const form = el.shadowRoot.querySelector('lion-form');",
      "    expect(form, 'renders a <lion-form>').to.not.equal(null);",
      '',
      "    const field = el.shadowRoot.querySelector('lion-input-iban');",
      "    expect(field, 'renders a <lion-input-iban>').to.not.equal(null);",
      '',
      '    await form.updateComplete;',
      "    // Borrowed from the repository's own lion-form tests, which assert registration through",
      '    // `form.formElements.<name>` rather than a `.form` property on the field.',
      '    expect(',
      '      form.formElements.account,',
      `      'field is registered on the form under the name "account"',`,
      '    ).to.not.equal(undefined);',
      '  });',
      '});',
      '',
    ].join('\n'),
  },
};

/**
 * A composite task: a small form with several controls and a calculated result.
 *
 * Where the single-component scenarios ask "can the model find one component", this asks whether the
 * skill carries enough to compose several of them into something a user would recognise — the shape of
 * task a real app developer brings. The prompt states a user outcome, never a list of elements: the
 * model chooses the fields, the form wrapper and the action itself, and the checks stay outcome-based
 * (import policy, no subclassing, nothing unused) rather than naming the elements it should have picked.
 */
export const mortgageCalculatorScenario: TestScenario = {
  name: 'integration/mortgage-calculator',
  kind: 'integration',
  description: 'A small mortgage calculator: several inputs, a form and a calculated result.',
  prompt: [
    'Create `src/my-mortgage-calculator.js`. Create that file only — nothing else.',
    'It must export a class named `MyMortgageCalculator`.',
    'Goal: a small mortgage calculator. The user fills in the loan amount, the yearly interest rate and',
    'the term in years, presses a button, and sees the monthly payment.',
  ].join(' '),
  targetFile: 'src/my-mortgage-calculator.js',
  files: {
    'src/my-mortgage-calculator.js': [
      '// TODO: implement the mortgage calculator in this file.',
      '',
    ].join('\n'),
  },
  checks: [
    { type: 'exists', file: 'src/my-mortgage-calculator.js' },
    {
      type: 'matches',
      file: 'src/my-mortgage-calculator.js',
      pattern: 'export class MyMortgageCalculator',
      description: 'exports the class `MyMortgageCalculator`',
    },
    {
      type: 'notMatches',
      file: 'src/my-mortgage-calculator.js',
      pattern: '@lion/ui/define/',
      description: 'does not register elements globally through a define entrypoint',
    },
    {
      type: 'notMatches',
      file: 'src/my-mortgage-calculator.js',
      pattern: '@lion/ui/(components|src)/',
      description: 'does not deep-import from @lion/ui internals',
    },
    {
      type: 'matches',
      file: 'src/my-mortgage-calculator.js',
      pattern: '@lion/ui/',
      description: 'builds on @lion/ui instead of hand-rolling the controls',
    },
    {
      type: 'notMatches',
      file: 'src/my-mortgage-calculator.js',
      pattern: 'extends\\s+Lion',
      description: 'consumes lion rather than subclassing it',
    },
    {
      type: 'noUnusedImports',
      file: 'src/my-mortgage-calculator.js',
      description: 'imports nothing it does not use',
    },
    {
      type: 'noExtraFiles',
      file: 'src/my-mortgage-calculator.js',
      description: 'no files beyond "src/my-mortgage-calculator.js" were created',
    },
  ],
  behaviour: {
    description:
      'the calculator shows the annuity monthly payment (909.29) for a loan of 200000 at 3.6% over 30 years, entered in the order the prompt names them',
    testSource: [
      "import { expect } from '@open-wc/testing';",
      "import { MyMortgageCalculator } from './src/my-mortgage-calculator.js';",
      '',
      '// The outcome the prompt states: the user enters the loan amount, the yearly interest rate (in percent) and',
      '// the term in years, presses a button, and sees the monthly payment. Reference: 200000 at 3.6% over 30 years',
      '// is 909.29 by the annuity formula (r = 3.6 / 100 / 12, n = 360). The fields are taken in the order named.',
      "const TAG = 'test-my-mortgage-calculator';",
      'const EXPECTED = 909.29;',
      '',
      'const settle = async element => {',
      '  for (let i = 0; i < 5; i += 1) {',
      '    await element.updateComplete;',
      '    await new Promise(resolve => setTimeout(resolve, 20));',
      '  }',
      '};',
      'const deepAll = (root, selector, found = []) => {',
      "  for (const node of root.querySelectorAll('*')) {",
      '    if (node.matches(selector)) found.push(node);',
      '    if (node.shadowRoot) deepAll(node.shadowRoot, selector, found);',
      '  }',
      '  return found;',
      '};',
      '// Every number the page shows: the text a reader sees and the value of every field, read as 909.29 or 909,29.',
      'const numbersShown = root =>',
      '  deepAll(root, "*").flatMap(node => {',
      "    const own = [...node.childNodes].filter(child => child.nodeType === 3).map(child => child.textContent);",
      "    const value = node.localName === 'input' ? [node.value] : [];",
      "    return [...own, ...value].join(' ').match(/\\d+(?:[.,]\\d+)*/g) ?? [];",
      '  });',
      'const toNumber = token => {',
      '  const separator = Math.max(token.lastIndexOf(\'.\'), token.lastIndexOf(\',\'));',
      '  if (separator === -1) return Number(token);',
      "  const whole = token.slice(0, separator).replace(/[.,]/g, '');",
      '  return Number(`${whole}.${token.slice(separator + 1)}`);',
      '};',
      'const showsPayment = root => numbersShown(root).some(token => Math.abs(toNumber(token) - EXPECTED) < 0.005);',
      '// Setting a value the way typing does: the input and change events the lion controls listen to.',
      'const fill = (field, value) => {',
      '  field.value = String(value);',
      "  field.dispatchEvent(new Event('input', { bubbles: true, composed: true }));",
      "  field.dispatchEvent(new Event('change', { bubbles: true, composed: true }));",
      '};',
      '',
      "describe('integration/mortgage-calculator', () => {",
      "  it('shows the monthly payment for the amount, rate and term the user enters', async () => {",
      '    try {',
      '      customElements.define(TAG, MyMortgageCalculator);',
      '    } catch (error) {',
      '      // The produced file registered the class under its own tag already; `new` below still works.',
      '    }',
      '    const element = new MyMortgageCalculator();',
      '    document.body.appendChild(element);',
      '    await settle(element);',
      '    const top = element.shadowRoot ?? element;',
      '',
      "    const fields = deepAll(top, 'input:not([type=hidden]):not([type=button]):not([type=submit])');",
      "    expect(fields.length, 'the calculator has fields for the loan amount, the rate and the term').to.be.at.least(3);",
      '    fill(fields[0], 200000);',
      '    fill(fields[1], 3.6);',
      '    fill(fields[2], 30);',
      '    await settle(element);',
      '',
      '    // The payment may be shown as the user types or on a button press. A press is tried button by button,',
      '    // and a form submit is cancelled so that no page navigation can end the test.',
      '    for (const form of deepAll(top, \'form\')) form.addEventListener(\'submit\', event => event.preventDefault());',
      '    for (const button of deepAll(top, \'button, [role="button"], lion-button\')) {',
      '      if (showsPayment(top)) break;',
      '      if (button.disabled) continue;',
      '      button.click();',
      '      await settle(element);',
      '    }',
      '',
      '    expect(showsPayment(top), `the monthly payment ${EXPECTED} is shown`).to.equal(true);',
      '  });',
      '});',
      '',
    ].join('\n'),
  },
};

/**
 * Story 1, proven on one component (combobox, 12 documented use cases).
 *
 * Two prompts describe the same need in different words and must land on the same component, so they carry
 * the same outcome checks as `component/combobox`. The prompts name no component on purpose: the routing
 * has to come from the description plus the skill's synonym index, which is the property these scenarios
 * exist to measure - "several prompt per component yielding same result for different symptoms".
 */
const comboboxSymptomScenarios: TestScenario[] = [
  {
    name: 'use-case/combobox--narrow-a-long-list-by-typing',
    kind: 'component',
    behaviour: useCaseBehaviourTest({
      name: 'use-case/combobox--narrow-a-long-list-by-typing',
      unit: 'combobox',
      where: 'hand-authored in manual.ts',
      heading: 'Autocomplete',
      documentedClass: 'LionCombobox',
      entry: useCaseBehaviourFor('use-case/combobox--narrow-a-long-list-by-typing'),
    }),
    description: 'Typing narrows a long list of options and only the matches remain.',
    prompt: [
      'Create `src/my-elem.js`. Create that file only — nothing else.',
      'It must export a class named `MyElem`.',
      'Goal: a control that shows a list of options the user can pick from, where typing in the control',
      'narrows that list down to the options that match what was typed.',
    ].join(' '),
    targetFile: 'src/my-elem.js',
    files: { 'src/my-elem.js': '// TODO: implement the control in this file.\n' },
    checks: [
      { type: 'exists', file: 'src/my-elem.js' },
      {
        type: 'matches',
        file: 'src/my-elem.js',
        pattern: 'export class MyElem',
        description: 'exports the class `MyElem`',
      },
      {
        type: 'matches',
        file: 'src/my-elem.js',
        pattern: '@lion/ui/combobox\\.js',
        description: 'routes to the combobox entrypoint for the documented component',
      },
      {
        type: 'notMatches',
        file: 'src/my-elem.js',
        pattern: '@lion/ui/define/',
        description: 'does not register elements globally through a define entrypoint',
      },
      {
        type: 'notMatches',
        file: 'src/my-elem.js',
        pattern: '@lion/ui/(components|src)/',
        description: 'does not deep-import from @lion/ui internals',
      },
      {
        type: 'notMatches',
        file: 'src/my-elem.js',
        pattern: 'extends\\s+Lion',
        description: 'consumes lion rather than subclassing it',
      },
      {
        type: 'noUnusedImports',
        file: 'src/my-elem.js',
        description: 'imports nothing it does not use',
      },
      {
        type: 'noExtraFiles',
        file: 'src/my-elem.js',
        description: 'no files beyond "src/my-elem.js" were created',
      },
    ],
  },
  {
    name: 'use-case/combobox--suggest-while-you-type',
    kind: 'component',
    behaviour: useCaseBehaviourTest({
      name: 'use-case/combobox--suggest-while-you-type',
      unit: 'combobox',
      where: 'hand-authored in manual.ts',
      heading: 'Autocomplete',
      documentedClass: 'LionCombobox',
      entry: useCaseBehaviourFor('use-case/combobox--suggest-while-you-type'),
    }),
    description: 'A field that suggests matching options while the user types.',
    prompt: [
      'Create `src/my-elem.js`. Create that file only — nothing else.',
      'It must export a class named `MyElem`.',
      'Goal: a text field that suggests options as the user types, so a value can be completed without',
      'typing it out, and the suggestions come from a fixed list.',
    ].join(' '),
    targetFile: 'src/my-elem.js',
    files: { 'src/my-elem.js': '// TODO: implement the field in this file.\n' },
    checks: [
      { type: 'exists', file: 'src/my-elem.js' },
      {
        type: 'matches',
        file: 'src/my-elem.js',
        pattern: 'export class MyElem',
        description: 'exports the class `MyElem`',
      },
      {
        type: 'matches',
        file: 'src/my-elem.js',
        pattern: '@lion/ui/combobox\\.js',
        description: 'routes to the combobox entrypoint for the documented component',
      },
      {
        type: 'notMatches',
        file: 'src/my-elem.js',
        pattern: '@lion/ui/define/',
        description: 'does not register elements globally through a define entrypoint',
      },
      {
        type: 'notMatches',
        file: 'src/my-elem.js',
        pattern: '@lion/ui/(components|src)/',
        description: 'does not deep-import from @lion/ui internals',
      },
      {
        type: 'notMatches',
        file: 'src/my-elem.js',
        pattern: 'extends\\s+Lion',
        description: 'consumes lion rather than subclassing it',
      },
      {
        type: 'noUnusedImports',
        file: 'src/my-elem.js',
        description: 'imports nothing it does not use',
      },
      {
        type: 'noExtraFiles',
        file: 'src/my-elem.js',
        description: 'no files beyond "src/my-elem.js" were created',
      },
    ],
  },
];

export const manualScenarios: TestScenario[] = [
  nativeFormToLionFormScenario,
  ibanFieldScenario,
  mortgageCalculatorScenario,
  ...comboboxSymptomScenarios,
];
