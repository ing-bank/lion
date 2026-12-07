/**
 * Proofs for the behaviour specs repaired after the 2026-12-06 failure diagnosis.
 *
 * Every repaired spec gets at least two variants, run in a real browser:
 *   - a variant written the way the docs show it, which the repaired spec must PASS (the defect was that it failed);
 *   - a mutant that lacks the documented behaviour, which the spec must FAIL, on the assertion named in `failsOn`.
 * The second is the mutation proof: a repair that only made the spec easier to pass would let the mutant through.
 * A mutant that fails for another reason (a broken import, a different assertion) does not count, so the failure
 * message is matched, not just the verdict.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { defaultRepoRoot, runBehaviourSuite } from '../src/behaviour/runner.ts';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';
import { USE_CASE_BEHAVIOURS } from '../src/scenarios/behaviours/index.ts';
import type { TestScenario } from '../src/scenarios/types.ts';

const repoRoot = defaultRepoRoot();
const harnessAvailable = fs.existsSync(path.join(repoRoot, 'node_modules/.bin/web-test-runner'));
const skip = harnessAvailable ? false : 'web-test-runner is not installed';

const scenarios = loadLionUiScenarios({ repoRoot });
const byName = (name: string): TestScenario => {
  const found = scenarios.find(scenario => scenario.name === name);
  assert.ok(found, `scenario ${name} is registered`);
  return found;
};

type Variant = {
  scenario: string;
  /** The produced files, relative to the sandbox root. */
  files: Record<string, string>;
  pass: boolean;
  /** For a mutant: the assertion it must fail on. */
  failsOn?: RegExp;
};

const SCOPED = `import { LitElement, html } from 'lit';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
`;

// ---- form--sub-forms: the always-failing DIAG probe is gone, so the nested-fieldset assertions run. ----
const SUB_FORMS = `${SCOPED}import { LionForm } from '@lion/ui/form.js';
import { LionFieldset } from '@lion/ui/fieldset.js';
import { LionInput } from '@lion/ui/input.js';
export class MyElem extends ScopedElementsMixin(LitElement) {
  static scopedElements = { 'lion-form': LionForm, 'lion-fieldset': FIELDSET, 'lion-input': LionInput };
  render() {
    return html\`<lion-form><form>
      <lion-fieldset name="fullName"><lion-input name="firstName"></lion-input><lion-input name="lastName"></lion-input></lion-fieldset>
      OPEN<lion-input name="street"></lion-input><lion-input name="number"></lion-input>CLOSE
    </form></lion-form>\`;
  }
}
`;
const subForms = (fieldset: string, open: string, close: string) =>
  SUB_FORMS.replace('FIELDSET', fieldset).replace('OPEN', open).replace('CLOSE', close);

export const variants: Record<string, Variant> = {
  'sub-forms-documented': {
    scenario: 'use-case/form--sub-forms',
    pass: true,
    files: {
      'src/my-elem.js': subForms('LionFieldset', '<lion-fieldset name="address">', '</lion-fieldset>'),
    },
  },
  // One named fieldset: the second group is a plain div, so the form does not nest it.
  'sub-forms-one-fieldset': {
    scenario: 'use-case/form--sub-forms',
    pass: false,
    failsOn: /the form has named fieldsets/,
    files: { 'src/my-elem.js': subForms('LionFieldset', '<div name="address">', '</div>') },
  },
  // The fieldset tag is not a LionFieldset: the fields register on the form directly, so nothing is nested.
  'sub-forms-fieldset-not-a-form-group': {
    scenario: 'use-case/form--sub-forms',
    pass: false,
    failsOn: /is nested in the serializedValue/,
    files: {
      'src/my-elem.js': subForms(
        "class extends HTMLElement { get name() { return this.getAttribute('name'); } }",
        '<lion-fieldset name="address">',
        '</lion-fieldset>',
      ).replace("import { LionFieldset } from '@lion/ui/fieldset.js';\n", ''),
    },
  },
};

test('no behaviour check carries a diagnostic probe', () => {
  // A probe written while debugging (`expect(<dump>, 'DIAG').to.equal('x')`) can never pass, and every assertion
  // after it never runs: form--sub-forms reported 0/3 for weeks without its real assertions being evaluated.
  for (const [name, entry] of Object.entries(USE_CASE_BEHAVIOURS)) {
    if (entry.kind === 'minimum') continue;
    const source = entry.check.toString();
    assert.doesNotMatch(source, /DIAG/, `${name}: a diagnostic probe was left in the check`);
    assert.doesNotMatch(source, /\.to\.equal\(\s*'x'\s*\)/, `${name}: an assertion against a placeholder value`);
  }
});

test('each repaired spec passes the documented variant and fails its mutant on the named assertion', { skip, timeout: 600_000 }, () => {
  const base = path.join(repoRoot, 'packages-node/recursive-skill-improvement/.tmp/harness-defect-variants');
  fs.rmSync(base, { recursive: true, force: true });
  const cases = Object.entries(variants).map(([id, variant]) => {
    const sandboxRoot = path.join(base, id);
    for (const [file, source] of Object.entries(variant.files)) {
      fs.mkdirSync(path.dirname(path.join(sandboxRoot, file)), { recursive: true });
      fs.writeFileSync(path.join(sandboxRoot, file), source);
    }
    const behaviour = byName(variant.scenario).behaviour;
    assert.ok(behaviour, `${variant.scenario} has a behaviour spec`);
    return { id, sandboxRoot, testSource: behaviour.testSource };
  });
  const suite = runBehaviourSuite({ cases, repoRoot });
  assert.equal(suite.ran, true, suite.summary);
  for (const [id, variant] of Object.entries(variants)) {
    const result = suite.results[id];
    const messages = result.failures.map(failure => failure.message).join('\n');
    assert.equal(result.passed, variant.pass, `${id}: ${result.summary}\n${messages}`);
    if (!variant.pass) {
      assert.doesNotMatch(messages, /Could not import|SyntaxError|does not provide an export/, `${id}: a hollow failure`);
      assert.match(messages, variant.failsOn!, `${id} failed, but not on the mutated feature:\n${messages}`);
    }
  }
});
