/**
 * Scenario model for recursive-skill-improvement.
 *
 * A scenario is one small, isolated task: a starting project (virtual file system), a prompt,
 * and a way to judge the result — either golden `expectedTransformedFiles` (scored by
 * exact/normalized/similarity) or objective `checks` (contains / notContains / matches / ...).
 * Keeping each scenario tiny means a failing run points at one component or system, not at a
 * whole application.
 */

import type { ProjectMock } from '../createProjectSandbox.ts';

export type ScenarioCheck = {
  type:
    | 'exists'
    | 'contains'
    | 'notContains'
    | 'matches'
    | 'notMatches'
    | 'noExtraFiles'
    /**
     * Every imported binding is used. A *check*, never a gate: a stray import does not stop the code
     * from working, so zeroing a run over it would fail correct answers.
     */
    | 'noUnusedImports'
    /**
     * Every *relative* import (`./x.js`, `../x.js`) resolves to a file the same run wrote. The one
     * specifier class the entrypoint checks cannot see; without it a missing relative import dies
     * opaquely in the browser as "Could not import your test module".
     */
    | 'importsResolve'
    /**
     * Every named binding imported from an `@lion/ui/*` entrypoint is actually exported by it. The
     * browser refuses a module importing a name that does not exist ("does not provide an export
     * named 'X'"), which the behaviour tier surfaces only as "Could not import your test module".
     * Only named imports from `@lion/ui/*`: relative imports are `importsResolve`, bare packages the
     * import-policy gate.
     */
    | 'namedExportsExist';
  /** File the check applies to, relative to the project root. */
  file: string;
  /** Needle for `contains` / `notContains`. */
  value?: string;
  /** Regular expression source for `matches` / `notMatches`. */
  pattern?: string;
  /** Flags for `matches` / `notMatches`. */
  flags?: string;
  /** Human-readable description shown in reports (auto-generated when omitted). */
  description?: string;
  /** Relative importance in the aggregate score (default 1). */
  weight?: number;
  /**
   * `noExtraFiles` only: also accept a file the deliverable imports, directly or through another accepted file
   * (a relative static import, a dynamic import of a literal, or a dynamic import of a template literal such as
   * `./translations/${locale}.js`, which accepts the files its fixed parts match). A file nothing imports is still
   * extra. Set only for a use case whose docs lay the example out over several modules (`MULTI_FILE_USE_CASES`).
   */
  allowImportedModules?: boolean;
  /**
   * `namedExportsExist` only: also check named imports from bare packages (`lit`, `@open-wc/...`), not just
   * `@lion/ui/*`. A package Node cannot load is skipped, never failed.
   */
  includePackages?: boolean;
};

export type TestScenario = {
  /** Unique id, e.g. `component/button` or `repair/iban-field`. */
  name: string;
  kind: 'component' | 'system' | 'integration' | 'repair';
  description: string;
  /** The task given to the model under test. */
  prompt: string;
  /** Starting virtual file system for the sandbox. */
  files: ProjectMock;
  /** Optional golden output, scored by normalized-match / similarity. Must be derived or executed. */
  expectedTransformedFiles?: ProjectMock;
  /**
   * How the golden was verified. A golden that nobody executed is the authoritative way to make a
   * benchmark measure fiction, so the provenance is recorded with it.
   */
  goldenProvenance?: string;
  /** Objective assertions, used when a golden file would be over-specific. */
  checks?: ScenarioCheck[];
  /**
   * Behaviour axis: source of a test file that exercises the *produced* code in a real browser
   * (see `behaviour/runner.ts`). Opt-in per run; assertions should be borrowed from the repo's own
   * component tests rather than invented.
   */
  behaviour?: {
    /** Generated test file content, placed in the sandbox beside the produced code. */
    testSource: string;
    description?: string;
    /**
     * True when the test is the documented MINIMUM (mounts, upgrades, renders without throwing) because the
     * section documents no runtime behaviour that could be asserted. Such a test is reported as a minimum,
     * never as a behaviour assertion.
     */
    minimum?: boolean;
  };
  /** The file the task is expected to edit (informational; also the default check target). */
  targetFile: string;
};
