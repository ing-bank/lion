/**
 * The per-use-case behaviour entry: what a documented use-case section says the produced component does at
 * runtime, written as a check that runs in the behaviour tier (`behaviour/runner.ts`, a real browser).
 *
 * Every derived use case needs exactly one entry (`useCaseBehaviourFor` throws without one), so the
 * behaviour axis cannot silently skip a use case. Two kinds, never mixed:
 *
 *   - `behaviour`: a real runtime assertion, derived from the section's text and checked against the
 *     component's real API (its source, its custom elements manifest entry and lion's own tests for it).
 *     `check` must call `expect(...)` at least once; a check that asserts nothing is a defect.
 *   - `minimum`: the section documents NO runtime behaviour that could be asserted (pure configuration
 *     prose, an empty heading, a singleton the check cannot reach). The test then only mounts, upgrades and
 *     renders the produced component without throwing. It is labelled `MINIMUM` in the generated test and
 *     in the report, so a minimum is never mistaken for a behaviour assertion.
 *
 * `check` is serialised with `Function.prototype.toString()` into the generated test file, so it must be
 * self-contained: it may use only the context it is given and the globals of the browser test page, never
 * a module-level binding of this file.
 */
import type { ScenarioCheck } from '../types.ts';

/** What a `check` receives. Every field is for the produced component, mounted in a fixture. */
export type BehaviourContext = {
  /** The produced element, mounted and awaited. */
  el: any;
  /** Where the produced element renders: its shadow root, or the element itself when it has none. */
  root: any;
  /** Every match of a CSS selector under `root`, looking through shadow roots. */
  all: (selector: string) => any[];
  /** Every match of a CSS selector inside `node` (an element of the produced component), through shadow roots. */
  within: (node: any, selector: string) => any[];
  /**
   * The documented element: the produced element itself when it IS the documented class (the section's
   * subclass route), otherwise the first one the produced component renders. Found by CLASS, never by tag,
   * because a component may register its subclass under its own scoped tag. `undefined` when the section
   * documents no single element.
   */
  documented: any;
  /** Every documented element the produced component renders (the same rule as `documented`). */
  documentedAll: any[];
  /**
   * A fresh documented element, for checking the documented defaults. Built the way a consumer builds one: by
   * a host whose OWN scoped registry declares the documented class and renders it in its template. Not
   * `document.createElement(documented.localName)`: that reads the GLOBAL registry, where the documented class is
   * not defined, so the element is never upgraded and its properties are `undefined`. `undefined` when the section
   * documents no single element.
   */
  freshDocumented: () => Promise<any>;
  /** Waits until the produced element and the documented element have updated, then one frame. */
  settle: () => Promise<void>;
  /** The chai `expect` of the browser test page. */
  expect: any;
};

export type UseCaseBehaviour =
  | {
      kind: 'behaviour';
      /** The documented behaviour, in one sentence, as the section states it. Becomes the test title. */
      documented: string;
      /** The runtime assertion. It must call `expect` at least once. */
      check: (ctx: BehaviourContext) => Promise<void> | void;
      /**
       * Static checks this entry adds to the scenario. The behaviour proves the rendering; a static check can
       * only prove the documented API is written down, so it is added only where the prompt names that API.
       */
      checks?: (target: string) => ScenarioCheck[];
    }
  | {
      kind: 'minimum';
      /** The documented behaviour (or the fact that there is none), in one sentence. */
      documented: string;
      /** Why no runtime assertion is possible for this section. */
      reason: string;
    };
