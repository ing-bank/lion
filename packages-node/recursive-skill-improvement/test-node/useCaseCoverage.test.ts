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
/**
 * Documented use-case sections reachable from a scenario, measured 2026-11-23 (was 167 before the derived use cases).
 * Lowered 170 -> 169 on 2026-12-02: the `## Suffix or prefix` section moved from use-cases.md to extensions.md, so
 * it is no longer a consumer use case. A removed section, not a lost one: every remaining section is still reachable.
 */
const MIN_REACHABLE_SECTIONS = 169;
/**
 * `use-case/*` scenarios, derived or hand-authored, that carry a behaviour test (a real browser mount of the
 * produced class). Every one has a registry entry, so the count is the number of use cases; a use case with a
 * MINIMUM counts too, and is reported separately below. Measured 2026-12-02, when the rescue was integrated.
 * Lowered 184 -> 183 on 2026-12-02 for the same reason as MIN_REACHABLE_SECTIONS: the moved section is no longer a use case.
 * Lowered 183 -> 177 on 2026-12-04: six use cases whose claim is interaction, not initial configuration, are listed in
 * `INTERACTION_ONLY_USE_CASES` and no longer carry a behaviour test. They are still use cases and still scenarios.
 * Lowered 177 -> 174 on 2026-12-05: the three overlay sections that moved out of use-cases.md (controller, intercepting,
 * OverlayMixin) were behaviour-tested use cases and are no longer use cases. Their 0/3 behaviour cells leave the tier;
 * every remaining use case keeps its behaviour test.
 * Lowered 174 -> 172 on 2026-12-06: `tooltip--placements` and `tooltip--override-popper-configuration` are listed in
 * `INTERACTION_ONLY_USE_CASES` (Popper places the content after the tooltip opens, not initial configuration). They are
 * still use cases and still scenarios; they carry no behaviour test.
 */
const MIN_USE_CASES_WITH_BEHAVIOUR = 172;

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
