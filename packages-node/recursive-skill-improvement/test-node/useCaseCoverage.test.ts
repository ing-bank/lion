/**
 * Ratchet on documented use-case coverage, the same idiom as `MIN_OWN_SLOTS` in `scripts/check-cem.mjs`:
 * a measured baseline, and a failure when the measure drops below it. The baseline only moves up.
 *
 * Raising coverage is the point, so when a number rises, raise its baseline in the same change. Lowering
 * one is a regression that needs a reason in the commit message, not a quiet edit here.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultRepoRoot } from '../src/behaviour/runner.ts';
import { measureUseCaseCoverage } from '../scripts/report-use-case-coverage.mjs';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';

/** Components with a scenario (`component/<name>` or `system/<name>`), measured 2026-11-23. */
const MIN_COMPONENTS_WITH_SCENARIO = 34;
/** Documented use-case sections reachable from a scenario, measured 2026-11-23 (was 167 before the derived use cases). */
const MIN_REACHABLE_SECTIONS = 170;
/**
 * `use-case/*` scenarios, derived or hand-authored, that carry a behaviour test (a real browser mount of the
 * produced class). Every one has a registry entry, so the count is the number of use cases; a use case with a
 * MINIMUM counts too, and is reported separately below. Measured 2026-12-02, when the rescue was integrated.
 */
const MIN_USE_CASES_WITH_BEHAVIOUR = 184;

const report = (await measureUseCaseCoverage(defaultRepoRoot())) as {
  totals: {
    components: number;
    sections: number;
    withScenario: number;
    withBehaviour: number;
    reachableSections: number;
  };
};

const useCases = loadLionUiScenarios({ repoRoot: defaultRepoRoot() }).filter(scenario =>
  scenario.name.startsWith('use-case/'),
);
const useCasesWithBehaviour = useCases.filter(scenario => scenario.behaviour);
const useCaseMinimums = useCasesWithBehaviour.filter(scenario => scenario.behaviour?.minimum);

test('use-case coverage has not dropped below its baseline (ratchet)', t => {
  const { totals } = report;
  const scenarioGap = totals.components - totals.withScenario;
  const reachableGap = totals.sections - totals.reachableSections;

  t.diagnostic(
    `components with a scenario: ${totals.withScenario} of ${totals.components} ` +
      `(baseline ${MIN_COMPONENTS_WITH_SCENARIO}, gap ${scenarioGap} without a scenario)`,
  );
  t.diagnostic(
    `documented use cases reachable from a scenario: ${totals.reachableSections} of ${totals.sections} ` +
      `(baseline ${MIN_REACHABLE_SECTIONS}, gap ${reachableGap} not reachable)`,
  );
  t.diagnostic(
    `informational, no baseline yet: ${totals.withBehaviour} components with a behaviour test of ` +
      `${totals.withScenario} with a scenario`,
  );

  t.diagnostic(
    `use-case scenarios with a behaviour test: ${useCasesWithBehaviour.length} of ${useCases.length} ` +
      `(baseline ${MIN_USE_CASES_WITH_BEHAVIOUR}; ${useCaseMinimums.length} of them a MINIMUM, not an assertion)`,
  );

  assert.ok(
    useCasesWithBehaviour.length >= MIN_USE_CASES_WITH_BEHAVIOUR,
    `use-case scenarios with a behaviour test dropped to ${useCasesWithBehaviour.length} (baseline ${MIN_USE_CASES_WITH_BEHAVIOUR})`,
  );
  assert.ok(
    totals.withScenario >= MIN_COMPONENTS_WITH_SCENARIO,
    `components with a scenario dropped to ${totals.withScenario} (baseline ${MIN_COMPONENTS_WITH_SCENARIO})`,
  );
  assert.ok(
    totals.reachableSections >= MIN_REACHABLE_SECTIONS,
    `documented use cases reachable from a scenario dropped to ${totals.reachableSections} ` +
      `(baseline ${MIN_REACHABLE_SECTIONS})`,
  );
});
