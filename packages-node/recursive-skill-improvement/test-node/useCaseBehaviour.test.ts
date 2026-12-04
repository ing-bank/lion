/**
 * The behaviour tier for the use case that has a runtime contract the consumer tests can reach: the switch's
 * info validation. (The dropdown's placement is subclass material, documented on its extensions page, so it is
 * no longer a use case and has no entry here.) It runs the PRODUCED class in a real browser, and is proven able to FAIL:
 * a documented variant must pass, and a variant that lacks the feature must fail for the feature, not for an
 * import (which would make the negative control hollow).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { defaultRepoRoot, runBehaviourSuite } from '../src/behaviour/runner.ts';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';
import { USE_CASE_BEHAVIOURS } from '../src/scenarios/behaviours/index.ts';
import { interactionOnlyReason } from '../src/scenarios/useCaseBehaviour.ts';
import type { TestScenario } from '../src/scenarios/types.ts';

const repoRoot = defaultRepoRoot();
const harnessAvailable = fs.existsSync(path.join(repoRoot, 'node_modules/.bin/web-test-runner'));
const skip = harnessAvailable ? false : 'web-test-runner is not installed';

const scenarios = loadLionUiScenarios({ repoRoot });
const byName =(name: string): TestScenario => {
  const found = scenarios.find(scenario => scenario.name === name);
  assert.ok(found, `scenario ${name} is derived`);
  return found;
};

test('every use-case scenario, derived or hand-authored, carries a behaviour test built from its own registry entry, unless it is interaction-only', () => {
  const useCases = scenarios.filter(scenario => scenario.name.startsWith('use-case/'));
  const names = useCases.map(scenario => scenario.name).sort();
  const tested = names.filter(name => interactionOnlyReason(name) === undefined);
  const withBehaviour = useCases.filter(scenario => scenario.behaviour).map(scenario => scenario.name).sort();
  assert.deepEqual(withBehaviour, tested, 'a behaviour-tested use case has no behaviour test');
  assert.deepEqual(Object.keys(USE_CASE_BEHAVIOURS).sort(), names, 'the registry and the scenarios disagree');
  for (const name of tested) {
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
  // The consumer registers its own component under a tag of its choosing: the name the prompt invites
  // (`MyElem` -> `my-elem`), not the harness's `my-switch`. The mount must use that registration. Defining the
  // class again under the test tag, as the mount once did, throws NotSupportedError.
  'switch-self-registered-as-consumer': {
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
customElements.define('my-elem', MyElem);
`,
  },
  // The same consumer, registered under the unit's own tag. Still a registration of the produced class, so
  // the mount must find it rather than define the test tag as well.
  'switch-self-registered-as-unit-tag': {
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
customElements.define('my-switch', MyElem);
`,
  },
};

test('each behaviour variant gets the verdict the feature predicts, in a real browser',{ skip, timeout: 300_000 }, () => {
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
