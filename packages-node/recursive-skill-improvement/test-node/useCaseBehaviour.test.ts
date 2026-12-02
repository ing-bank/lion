/**
 * The behaviour tier for the two use cases that have a runtime contract: the switch's info validation and the
 * amount dropdown's placement. Each runs the PRODUCED class in a real browser, and each is proven able to FAIL:
 * a documented variant must pass, and a variant that lacks the feature must fail for the feature, not for an
 * import (which would make the negative control hollow).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { defaultRepoRoot, runBehaviourSuite } from '../src/behaviour/runner.ts';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';
import { stripComments } from '../src/scoring/gates.ts';
import { USE_CASE_BEHAVIOURS } from '../src/scenarios/behaviours/index.ts';
import type { TestScenario } from '../src/scenarios/types.ts';

const repoRoot = defaultRepoRoot();
const harnessAvailable = fs.existsSync(path.join(repoRoot, 'node_modules/.bin/web-test-runner'));
const skip = harnessAvailable ? false : 'web-test-runner is not installed';

/** Does the check's pattern MATCH this source? Comment-stripped, as the scorer runs it. */
const patternMatches = (check: { pattern?: string }, source: string) =>
  new RegExp(check.pattern ?? '').test(stripComments(source));

const scenarios = loadLionUiScenarios({ repoRoot });
const byName =(name: string): TestScenario => {
  const found = scenarios.find(scenario => scenario.name === name);
  assert.ok(found, `scenario ${name} is derived`);
  return found;
};

test('every use-case scenario, derived or hand-authored, carries a behaviour test built from its own registry entry', () => {
  const useCases = scenarios.filter(scenario => scenario.name.startsWith('use-case/'));
  const names = useCases.map(scenario => scenario.name).sort();
  const withBehaviour = useCases.filter(scenario => scenario.behaviour).map(scenario => scenario.name).sort();
  assert.deepEqual(withBehaviour, names, 'a use case has no behaviour test');
  assert.deepEqual(Object.keys(USE_CASE_BEHAVIOURS).sort(), names, 'the registry and the scenarios disagree');
  for (const name of names) {
    assert.ok(byName(name).behaviour?.testSource.includes(`./${byName(name).targetFile}`), `${name} imports its file`);
  }
});

test('a minimum is labelled MINIMUM in its generated test and never reported as a behaviour assertion', () => {
  const minimums = scenarios.filter(scenario => scenario.name.startsWith('use-case/') && scenario.behaviour?.minimum);
  assert.ok(minimums.length > 0, 'the registry has at least one minimum, so the labelling is exercised');
  for (const scenario of minimums) {
    assert.match(scenario.behaviour!.testSource, /MINIMUM/, `${scenario.name} is labelled MINIMUM`);
    assert.equal(Object.keys(USE_CASE_BEHAVIOURS[scenario.name]).includes('check'), false, `${scenario.name} asserts nothing`);
  }
});

test('every behaviour entry is a real assertion or a marked minimum, and every assertion calls expect', () => {
  for (const [name, entry] of Object.entries(USE_CASE_BEHAVIOURS)) {
    if (entry.kind === 'minimum') continue;
    assert.match(entry.check.toString(), /expect\(/, `${name}: a check that never calls expect asserts nothing`);
  }
});

test('the suffix placement is checked statically too: a file that never sets _dropdownSlot fails', () => {
  const scenario = byName('use-case/input-amount-dropdown--suffix-or-prefix');
  const placement = (scenario.checks ?? []).find(check => /_dropdownSlot/.test(check.pattern ?? ''));
  assert.ok(placement, 'the placement check exists');
  assert.equal(patternMatches(placement, "class A extends LionInputAmountDropdown { constructor() { super(); this._dropdownSlot = 'suffix'; } }"), true);
  assert.equal(patternMatches(placement, "class A extends LionInputAmountDropdown { constructor() { super(); } }"), false);
  // A comment that names the call is not the call (the check runs on comment-stripped source).
  assert.equal(patternMatches(placement, "// this._dropdownSlot = 'suffix'\nclass A extends LionInputAmountDropdown {}"), false);
});

// ---- The browser: the behaviour tests must pass the documented variant and fail the missing feature. ----

const VALIDATOR = `import { Validator } from '@lion/ui/form-core.js';
class IsTrue extends Validator {
  static get validatorName() { return 'IsTrue'; }
  execute(value) { return !value.checked; }
  static async getMessage() { return "You won't get the latest news!"; }
}
`;

const variants: Record<string, { useCase: string; source: string; pass: boolean }> = {
  // The section's own example, as a produced class: the documented route.
  'switch-documented-route': {
    useCase: 'use-case/switch--validation',
    pass: true,
    source: `${VALIDATOR}import { LionSwitch } from '@lion/ui/switch.js';
export class MyElem extends LionSwitch {
  static get validationTypes() { return [...super.validationTypes, 'info']; }
  _showFeedbackConditionFor(type, meta) { if (type === 'info') return true; return super._showFeedbackConditionFor(type, meta); }
  constructor() { super(); this.validators = [new IsTrue(null, { type: 'info' })]; }
}
`,
  },
  // Composes the switch with an info validator and nothing else: the info message never renders.
  'switch-composed-without-info': {
    useCase: 'use-case/switch--validation',
    pass: false,
    source: `${VALIDATOR}import { LitElement, html } from 'lit';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { LionSwitch } from '@lion/ui/switch.js';
export class MyElem extends ScopedElementsMixin(LitElement) {
  static get scopedElements() { return { 'lion-switch': LionSwitch }; }
  render() { return html\`<lion-switch name="news" label="Subscribe" .validators=\${[new IsTrue(null, { type: 'info' })]}></lion-switch>\`; }
}
`,
  },
  // The documented placement, as a produced subclass: the dropdown renders in the slot it names.
  'dropdown-documented-route': {
    useCase: 'use-case/input-amount-dropdown--suffix-or-prefix',
    pass: true,
    source: `import { LionInputAmountDropdown } from '@lion/ui/input-amount-dropdown.js';
export class MyElem extends LionInputAmountDropdown {
  constructor() { super(); this._dropdownSlot = 'suffix'; }
}
`,
  },
  // The subclass registered under the produced component's own scoped tag: the documented class still renders,
  // so the check must find it by class, not by the global tag name.
  'switch-scoped-subclass': {
    useCase: 'use-case/switch--validation',
    pass: true,
    source: `${VALIDATOR}import { LitElement, html } from 'lit';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { LionSwitch } from '@lion/ui/switch.js';
class CustomSwitch extends LionSwitch {
  static get validationTypes() { return [...super.validationTypes, 'info']; }
  _showFeedbackConditionFor(type, meta) { if (type === 'info') return true; return super._showFeedbackConditionFor(type, meta); }
}
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'custom-switch': CustomSwitch };
  render() { return html\`<custom-switch name="newsletterCheck" label="Subscribe" .validators=\${[new IsTrue(null, { type: 'info' })]}></custom-switch>\`; }
}
`,
  },
  'dropdown-scoped-subclass': {
    useCase: 'use-case/input-amount-dropdown--suffix-or-prefix',
    pass: true,
    source: `import { LitElement, html } from 'lit';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { LionInputAmountDropdown } from '@lion/ui/input-amount-dropdown.js';
class AmountDropdownSuffix extends LionInputAmountDropdown {
  constructor() { super(); this._dropdownSlot = 'suffix'; }
}
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'my-amount-dropdown-suffix': AmountDropdownSuffix };
  render() { return html\`<my-amount-dropdown-suffix name="amount"></my-amount-dropdown-suffix>\`; }
}
`,
  },
  // Assigns the placement after the element is connected: the slot mixin does not move it, so it fails.
  'dropdown-placement-after-connect': {
    useCase: 'use-case/input-amount-dropdown--suffix-or-prefix',
    pass: false,
    source: `import { LionInputAmountDropdown } from '@lion/ui/input-amount-dropdown.js';
export class MyElem extends LionInputAmountDropdown {
  connectedCallback() { super.connectedCallback(); this._dropdownSlot = 'suffix'; }
}
`,
  },
};

test('each behaviour variant gets the verdict the feature predicts, in a real browser', { skip, timeout: 300_000 }, () => {
  const base = path.join(repoRoot, 'packages-node/recursive-skill-improvement/.tmp/use-case-behaviour-test');
  fs.rmSync(base, { recursive: true, force: true });
  const cases = Object.entries(variants).map(([id, variant]) => {
    const sandboxRoot = path.join(base, id);
    fs.mkdirSync(path.join(sandboxRoot, 'src'), { recursive: true });
    fs.writeFileSync(path.join(sandboxRoot, 'src/my-elem.js'), variant.source);
    return { id, sandboxRoot, testSource: byName(variant.useCase).behaviour!.testSource };
  });
  const suite = runBehaviourSuite({ cases, repoRoot });
  assert.equal(suite.ran, true, suite.summary);
  for (const [id, variant] of Object.entries(variants)) {
    const result = suite.results[id];
    assert.equal(result.passed, variant.pass, `${id}: ${result.summary}`);
    if (!variant.pass) {
      // A failure must be the feature's, not a broken import (which would make the negative control hollow).
      assert.doesNotMatch(result.summary, /Could not import|SyntaxError|does not provide an export/, `${id}: ${result.summary}`);
    }
  }
});

test('the behaviour test does not prove the placement alone: a file that never sets it still passes the tier', { skip, timeout: 300_000 }, () => {
  // Documented limit, pinned so it is never mistaken for coverage: the rendered slot equals the default
  // (prefix), so only the static placement check above refuses a file that writes no placement at all.
  const base = path.join(repoRoot, 'packages-node/recursive-skill-improvement/.tmp/use-case-behaviour-test');
  const sandboxRoot = path.join(base, 'dropdown-composed-nothing');
  fs.mkdirSync(path.join(sandboxRoot, 'src'), { recursive: true });
  fs.writeFileSync(
    path.join(sandboxRoot, 'src/my-elem.js'),
    `import { LitElement, html } from 'lit';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { LionInputAmountDropdown } from '@lion/ui/input-amount-dropdown.js';
export class MyElem extends ScopedElementsMixin(LitElement) {
  static get scopedElements() { return { 'lion-input-amount-dropdown': LionInputAmountDropdown }; }
  render() { return html\`<lion-input-amount-dropdown name="amount"></lion-input-amount-dropdown>\`; }
}
`,
  );
  const suite = runBehaviourSuite({
    cases: [{ id: 'nothing', sandboxRoot, testSource: byName('use-case/input-amount-dropdown--suffix-or-prefix').behaviour!.testSource }],
    repoRoot,
  });
  assert.equal(suite.results.nothing.passed, true, suite.results.nothing.summary);
  const placement = byName('use-case/input-amount-dropdown--suffix-or-prefix').checks!.find(check =>
    /_dropdownSlot/.test(check.pattern ?? ''),
  )!;
  assert.equal(patternMatches(placement, fs.readFileSync(path.join(sandboxRoot, 'src/my-elem.js'), 'utf8')), false);
});
