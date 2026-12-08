/**
 * Behaviour is mandatory for every registered scenario, with one listed exception: the interaction-only use cases
 * (`INTERACTION_ONLY_USE_CASES`), whose documented claim is what emerges from user interaction, which the
 * behaviour tier does not verify. A convention-only scenario lets a sample score 100% without implementing the
 * feature, which is what the diagnosis showed, so the behaviour tier must run for all of the others. This is the
 * ratchet: the same idiom as `MIN_COMPONENTS_WITH_SCENARIO` in `useCaseCoverage.test.ts`, a measured baseline
 * that only moves up, except for a deliberate, listed exclusion.
 *
 * Raising coverage is the point. A scenario added without a `behaviour` spec fails here (unless it is listed as
 * interaction-only with its reason), and so does a scenario whose spec is a bare convention with no `expect` and
 * no labelled MINIMUM.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultRepoRoot } from '../src/behaviour/runner.ts';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';
import { INTERACTION_ONLY_USE_CASES } from '../src/scenarios/useCaseBehaviour.ts';

/**
 * Registered scenarios (every family) that carry a `behaviour` spec: the registry total minus the interaction-only
 * use cases. Measured 2026-12-02, when the 8 scenarios without one were given theirs.
 * Lowered 228 -> 227 on 2026-12-02: the suffix-placement scenario left the registry with its section's move to
 * extensions.md. Its behaviour spec went with it; no other scenario lost one.
 * Lowered 227 -> 221 on 2026-12-04: six use cases whose claim is interaction, not initial configuration, were
 * listed in `INTERACTION_ONLY_USE_CASES` and lost their behaviour spec. Their scenarios and checks stay.
 * Lowered 221 -> 218 on 2026-12-05: the three overlay sections that moved out of use-cases.md left the registry (227 ->
 * 224 scenarios); their behaviour specs went with them. No remaining scenario lost one.
 * Lowered 218 -> 216 on 2026-12-06: `tooltip--placements` and `tooltip--override-popper-configuration` were listed in
 * `INTERACTION_ONLY_USE_CASES`. Popper places the content after the tooltip opens, which is not initial configuration.
 * Their scenarios and convention checks stay.
 */
const MIN_SCENARIOS_WITH_BEHAVIOUR = 216;

const scenarios = loadLionUiScenarios({ repoRoot: defaultRepoRoot() });
const withBehaviour = scenarios.filter(scenario => scenario.behaviour);
const withoutBehaviour = scenarios
  .filter(scenario => !scenario.behaviour)
  .map(scenario => scenario.name)
  .sort();
const minimums = withBehaviour.filter(scenario => scenario.behaviour?.minimum);

test('every registered scenario carries a behaviour spec, except the listed interaction-only ones', t => {
  t.diagnostic(
    `scenarios with a behaviour spec: ${withBehaviour.length} of ${scenarios.length} ` +
      `(baseline ${MIN_SCENARIOS_WITH_BEHAVIOUR}; ${minimums.length} of them a MINIMUM, not an assertion; ` +
      `${Object.keys(INTERACTION_ONLY_USE_CASES).length} interaction-only, listed with their reason)`,
  );
  assert.deepEqual(
    withoutBehaviour,
    Object.keys(INTERACTION_ONLY_USE_CASES).sort(),
    'these scenarios have no behaviour spec, and they are not exactly the interaction-only list',
  );
});

test('behaviour coverage has not dropped below its baseline (ratchet)', () => {
  assert.ok(
    withBehaviour.length >= MIN_SCENARIOS_WITH_BEHAVIOUR,
    `scenarios with a behaviour spec dropped to ${withBehaviour.length} (baseline ${MIN_SCENARIOS_WITH_BEHAVIOUR})`,
  );
});

test('every behaviour spec is a real assertion or a labelled MINIMUM', () => {
  for (const scenario of withBehaviour) {
    const source = scenario.behaviour!.testSource;
    if (scenario.behaviour!.minimum) {
      assert.match(source, /MINIMUM/, `${scenario.name} is a minimum but is not labelled MINIMUM`);
    } else {
      assert.match(source, /\bexpect\(/, `${scenario.name} asserts nothing: its behaviour test never calls expect`);
    }
  }
});
