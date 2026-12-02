/**
 * The use-case subclass rule. It keeps the original blanket rule for every use case whose section does not
 * subclass a Lion class (so the ~180 others are unchanged), and allows exactly the class its own section's
 * example extends.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';
import { subclassCheck } from '../src/scenarios/useCases.ts';
import { stripComments } from '../src/scoring/gates.ts';
import type { TestScenario } from '../src/scenarios/types.ts';
import { defaultRepoRoot } from '../src/behaviour/runner.ts';

const repoRoot = defaultRepoRoot();
const file = 'src/my-elem.js';

const ORIGINAL_PATTERN = 'extends\\s+Lion[A-Za-z]*';

/**
 * Does the check's pattern MATCH this source? The scorer runs patterns over comment-stripped source, so this does
 * too. A notMatches check passes when the pattern does not match.
 */
const patternMatches = (check: { pattern?: string }, source: string) =>
  new RegExp(check.pattern ?? '').test(stripComments(source));

/** The use cases derived from the docs. Hand-authored `use-case/*` scenarios are outside this derivation. */
const isDerived = (scenario: TestScenario) => (scenario.description ?? '').startsWith('Documented use case');

const scenarios = loadLionUiScenarios({ repoRoot });

const byName = (name: string): TestScenario => {
  const found = scenarios.find(scenario => scenario.name === name);
  assert.ok(found, `scenario ${name} is derived`);
  return found;
};

test('without a documented extension, the subclass check is the original blanket rule', () => {
  const check = subclassCheck(file, []);
  assert.equal(check.pattern, ORIGINAL_PATTERN);
  assert.equal(check.description, 'consumes lion rather than subclassing it');
  assert.equal(patternMatches(check, 'class A extends LionButton {}'), true);
  assert.equal(patternMatches(check, 'class A extends Base {}'), false);
});

test('a documented extension accepts that class and rejects every other Lion class', () => {
  const check = subclassCheck(file, ['LionSwitch']);
  assert.equal(patternMatches(check, 'class A extends LionSwitch {}'), false, 'the documented route passes');
  assert.equal(
    patternMatches(check, 'class A extends LionInputAmountDropdown {}'),
    true,
    'another Lion class is still gratuitous subclassing',
  );
  assert.equal(
    patternMatches(check, 'class A extends LionSwitchButton {}'),
    true,
    'a longer name that starts with the documented one is not the documented class',
  );
  assert.equal(patternMatches(check, 'class A extends Base {}'), false);
});

test('the allowance description names the class and avoids the docs-gap keywords', () => {
  const check = subclassCheck(file, ['LionSwitch']);
  assert.match(check.description ?? '', /except LionSwitch/);
  assert.doesNotMatch(check.description ?? '', /entrypoint|placeholder|export|import|documented/i);
});

test('only the use cases whose own section subclasses a Lion class get an allowance', () => {
  const allowed = scenarios
    .filter(isDerived)
    .filter(scenario => (scenario.checks ?? []).some(check => /\(\?!/.test(check.pattern ?? '')))
    .map(scenario => scenario.name)
    .sort();
  assert.deepEqual(allowed, [
    'use-case/combobox--complex-options',
    'use-case/input-amount-dropdown--suffix-or-prefix',
    'use-case/select-rich--custom-invoker',
    'use-case/switch--validation',
  ]);

  const useCases = scenarios.filter(isDerived);
  const unchanged = useCases.filter(scenario => !allowed.includes(scenario.name));
  for (const scenario of unchanged) {
    const subclass = (scenario.checks ?? []).filter(check => check.type === 'notMatches' && /extends/.test(check.pattern ?? ''));
    assert.deepEqual(
      subclass.map(check => check.pattern),
      [ORIGINAL_PATTERN],
      `${scenario.name} keeps the blanket subclass rule`,
    );
  }
});


