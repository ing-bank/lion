/**
 * Derives one scenario per documented use case, from the docs themselves.
 *
 * The task has exactly two inputs:
 *
 *   - `docs`:     globs of the docs files to read (repo-relative);
 *   - `headings`: a regular expression; a line that matches it starts a use case, and the rest of
 *                 that line (with the match removed) is the use case's name.
 *
 * Each use case is one scenario, named `use-case/<unit>--<slug>` (the convention of the hand-authored
 * `use-case/combobox--suggest-while-you-type`). `<unit>` is the folder that holds the docs file and
 * `<slug>` is the heading, slugified. The scenario kind says what the unit is:
 *
 *   - `docs/components/<unit>/…`          -> kind `component`, the unit's entrypoint is `@lion/ui/<unit>.js`;
 *   - `docs/fundamentals/systems/<unit>/…` -> kind `system`, and the system's documented consumer
 *                                             entrypoints (e.g. `dialog` for `overlays`) are accepted too.
 *
 * Everything in a scenario is derived, never invented. The prompt goal names the unit and the use case:
 *
 *   Goal: build the documented <unit> use case (<heading>) - <first sentence of the prose>
 *
 * (or `Goal: build the documented <unit> use case (<heading>).` when the prose is absent or names a tag).
 * The file and class come from the neutral helpers in `lionUi.ts` (`targetFileFor`, `classNameFor`); the
 * checks are the shared entrypoint checks. The prompt must never name a component tag (`lion-<name>`) or
 * class (`Lion<Name>`), so a use case whose prose does is reduced to its heading, and a heading that leaks
 * is a hard error.
 *
 * Two scenario families, two questions (the same docs feed both, and they must not be confused):
 *
 *   - `component/<unit>` (lionUi.ts) tests ROUTING: does the model know which component the user means?
 *     Its prompt never names the unit, so it is the answer the model has to find.
 *   - `use-case/<unit>--<slug>` (this file) tests IMPLEMENTATION: can the model build the documented use
 *     case with the named component? Naming the unit here is correct, and it makes the attribution of a
 *     failed check unambiguous: a failure is the build, not a guess at which component was meant.
 *
 * A glob that matches no file, or a heading pattern that matches no line, is an error. Zero scenarios is
 * never reported as success.
 */
import fs from 'node:fs';
import path from 'node:path';
import { lintScenarios, type LintFinding } from './lint.ts';
import {
  classNameFor,
  entrypointChecks,
  SYSTEM_CONSUMER_ENTRYPOINTS,
  targetFileFor,
} from './lionUi.ts';
import { useCaseBehaviourFor } from './behaviours/index.ts';
import type { UseCaseBehaviour } from './behaviours/types.ts';
import { documentedClassFor, useCaseBehaviourTest } from './useCaseBehaviour.ts';
import {
  discoverComponentNames,
  discoverKnownTags,
  discoverSystemNames,
  discoverTagClasses,
} from './discover.ts';
import type { ScenarioCheck, TestScenario } from './types.ts';

/** The docs the use cases live in. Systems live under `docs/fundamentals/systems`, not `docs/systems`. */
export const DEFAULT_USE_CASE_DOCS = [
  'docs/components/*/use-cases.md',
  'docs/fundamentals/systems/*/use-cases.md',
];

/** `## ` headings, the same inventory `scripts/report-use-case-coverage.mjs` counts. */
export const DEFAULT_USE_CASE_HEADINGS = '^## ';

export type UseCaseSource = {
  /** Repo-relative path of the docs file. */
  file: string;
  /** 1-indexed line of the heading. */
  line: number;
  /** The use case's name, as written in the heading. */
  heading: string;
  /** The folder that holds the docs file: the component or system the use case documents. */
  unit: string;
  kind: 'component' | 'system';
};

export type DerivedUseCase = { scenario: TestScenario; source: UseCaseSource };

export type DeriveUseCasesOptions = {
  repoRoot: string;
  docs?: string[];
  headings?: string;
  /** Scenario names already taken elsewhere (the hand-authored registry); a clash is an error. */
  reserved?: string[];
  /**
   * The behaviour entry of a derived use case. Defaults to the registry (`behaviours/index.ts`), which throws
   * for a section without an entry. Only a test that derives fixture components overrides it.
   */
  behaviourFor?: (name: string) => UseCaseBehaviour;
};

type ScannedLine = { text: string; line: number; fenced: boolean };

/** Every line with its number, and whether it sits inside a fenced code block (fence lines included). */
function scanLines(markdown: string): ScannedLine[] {
  let inFence = false;
  return markdown.split('\n').map((text, index) => {
    if (/^\s*(```|~~~)/.test(text)) {
      inFence = !inFence;
      return { text, line: index + 1, fenced: true };
    }
    return { text, line: index + 1, fenced: inFence };
  });
}

/** Markdown to plain prose: links keep their text, code spans and emphasis markers go, quotes go. */
function plain(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`/g, '')
    .replace(/\*\*|__/g, '')
    .replace(/"/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The name fragment of a scenario: `Suggest while you type` -> `suggest-while-you-type`. */
export function slugify(heading: string): string {
  return plain(heading)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * The first sentence of the use case's first prose paragraph. Code, tables, lists, quotes, html and
 * images are skipped; a paragraph ends at a blank line, a code fence or any other block.
 */
function firstProseSentence(body: ScannedLine[]): string {
  const paragraph: string[] = [];
  for (const { text, fenced } of body) {
    const trimmed = text.trim();
    const blockStart = /^(>|\||<|!|[-*+]\s|\d+\.\s|\[)/.test(trimmed);
    if (fenced || !trimmed || blockStart) {
      if (paragraph.length > 0) break;
      continue;
    }
    paragraph.push(trimmed);
  }
  const text = plain(paragraph.join(' '));
  if (!text) return '';
  return text.split(/(?<=[.!?])\s+(?=[A-Z])/)[0].trim();
}

/**
 * The Lion classes this section's own example extends (`class X extends LionY`), in its code blocks only.
 *
 * A section whose example subclasses a Lion class documents the extension as a route to the behaviour (the
 * switch's info validation, the dropdown's `_dropdownSlot`). That is the one place a use case may subclass,
 * so the subclass check (`subclassCheck`) allows exactly these classes and no other.
 */
function documentedExtensions(body: ScannedLine[]): string[] {
  const code = body
    .filter(entry => entry.fenced)
    .map(entry => entry.text)
    .join('\n');
  const names = new Set<string>();
  for (const match of code.matchAll(/\bextends\s+(Lion[A-Za-z]*)\b/g)) names.add(match[1]);
  return [...names].sort();
}

/**
 * The subclass rule for a use case. Consumers compose Lion components (the lion-ui skill teaches
 * ScopedElementsMixin), so a use case may not subclass one, with one exception: the Lion classes its own
 * section's example extends, because that section documents the extension as the route. With no such class
 * the pattern is the original blanket rule, byte-for-byte, so the ~180 use cases whose sections do not
 * subclass keep exactly the check they always had. The description avoids the docs-gap keywords
 * (cli.ts `CHECK_DOCS_GAP_KEYWORDS`), so a subclass failure stays a model-behaviour attribution.
 */
export function subclassCheck(file: string, documented: string[]): ScenarioCheck {
  if (documented.length === 0) {
    return {
      type: 'notMatches',
      file,
      pattern: 'extends\\s+Lion[A-Za-z]*',
      description: 'consumes lion rather than subclassing it',
    };
  }
  return {
    type: 'notMatches',
    file,
    pattern: `extends\\s+(?!(?:${documented.join('|')})\\b)Lion[A-Za-z]*`,
    description: `consumes lion rather than subclassing it, except ${documented.join(', ')}, which this section's example extends`,
  };
}

/** Token patterns a prompt must never contain: a component's tag or class is the answer. */
function forbiddenPatterns(
  knownTags: string[],
  tagClasses: Record<string, string>,
  units: string[],
): RegExp[] {
  const pascal = (name: string) =>
    name
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');
  const tokens = new Set<string>([
    ...knownTags,
    ...Object.values(tagClasses),
    ...units.flatMap(unit => [`lion-${unit}`, `Lion${pascal(unit)}`]),
  ]);
  const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return [...tokens].map(token => new RegExp(`(?<![\\w-])${escape(token)}(?![\\w-])`));
}

const leaks = (text: string, patterns: RegExp[]) => patterns.some(pattern => pattern.test(text));

/** The `kind` of a docs file, from the folder above its unit: `components/` or `systems/`. */
function kindOf(file: string): { unit: string; kind: 'component' | 'system' } {
  const unitDir = path.posix.dirname(file.split(path.sep).join('/'));
  const unit = path.posix.basename(unitDir);
  const parent = path.posix.basename(path.posix.dirname(unitDir));
  if (parent === 'components') return { unit, kind: 'component' };
  if (parent === 'systems') return { unit, kind: 'system' };
  throw new Error(
    `cannot tell whether "${file}" documents a component or a system: its folder must be ` +
      `.../components/<name>/ or .../systems/<name>/`,
  );
}

/**
 * Derive one scenario per use case. Throws (never returns an empty list silently) when a glob matches no
 * file, a heading pattern matches no line, a heading is empty or unslugifiable, two use cases claim one
 * name, or a heading itself names a tag or class.
 */
export type DerivedUseCases = {
  derived: DerivedUseCase[];
  files: string[];
  /** Use cases whose prose named a tag or class, so their goal is the heading alone. */
  headingOnlyGoals: string[];
};

/**
 * Async entry point for the `scenarios` task and the tests. The work is synchronous (see
 * `deriveUseCaseScenariosSync`), so this wrapper only makes a failure a rejection, as before.
 */
export async function deriveUseCaseScenarios(options: DeriveUseCasesOptions): Promise<DerivedUseCases> {
  return deriveUseCaseScenariosSync(options);
}

/**
 * Use cases whose docs lay the example out over several modules, so a single-file run cannot follow them. Every
 * other use case is one file, and its prompt says "create that file only". For these, the prompt allows the modules
 * the deliverable imports, and `noExtraFiles` accepts a file only when the deliverable imports it (see
 * `allowImportedModules`): a stray file nothing imports is still extra.
 *
 * Measured: icon--icon-sets and localize--usage-for-component-developers failed 2 of 3 samples each because the
 * sample followed the docs and imported a module the run did not let it create, while the sample that inlined the
 * data passed. The check could not be satisfied by the documented layout.
 *
 * Data, like `INTERACTION_ONLY_USE_CASES`: adding an entry is a deliberate act with its reason, and
 * `test-node/multiFileUseCases.test.ts` requires every entry to name a derived scenario.
 */
export const MULTI_FILE_USE_CASES: Record<string, string> = {
  'use-case/icon--icon-sets':
    'the docs register an icon resolver that lazily imports one module per icon set (docs/components/icon/overview.md)',
  'use-case/localize--usage-for-component-developers':
    'the docs store translations in one module per locale, "by convention" (localize use-cases, "Storing data")',
};

/**
 * The derivation itself. Synchronous, because the scenario registry (`loadLionUiScenarios`) is synchronous
 * and must include these scenarios: `eval:list` reaches the documented use cases only because it does.
 */
export function deriveUseCaseScenariosSync(options: DeriveUseCasesOptions): DerivedUseCases {
  const { repoRoot } = options;
  const docs = options.docs ?? DEFAULT_USE_CASE_DOCS;
  const headings = options.headings ?? DEFAULT_USE_CASE_HEADINGS;

  if (docs.length === 0) throw new Error('--docs needs at least one glob');
  let pattern: RegExp;
  try {
    pattern = new RegExp(headings);
  } catch (error) {
    throw new Error(
      `--headings "${headings}" is not a valid regular expression: ${error instanceof Error ? error.message : error}`,
    );
  }

  const files = new Set<string>();
  for (const glob of docs) {
    const matched = fs
      .globSync(glob, { cwd: repoRoot })
      .filter(relative => fs.statSync(path.join(repoRoot, relative)).isFile());
    if (matched.length === 0) {
      throw new Error(`--docs "${glob}" matched no files under ${repoRoot}`);
    }
    for (const file of matched) files.add(file);
  }
  const sortedFiles = [...files].sort();

  const knownTags = discoverKnownTags(repoRoot);
  const tagClasses = discoverTagClasses(repoRoot);
  const units = [...new Set(sortedFiles.map(file => kindOf(file).unit))];
  const patterns = forbiddenPatterns(knownTags, tagClasses, units);

  const derived: DerivedUseCase[] = [];
  const headingOnlyGoals: string[] = [];
  const seen = new Map<string, string>(); // name -> where it came from
  const reserved = new Set(options.reserved ?? []);

  for (const file of sortedFiles) {
    const { unit, kind } = kindOf(file);
    const lines = scanLines(fs.readFileSync(path.join(repoRoot, file), 'utf8'));
    const isBoundary = (entry: ScannedLine) =>
      !entry.fenced && (pattern.test(entry.text) || /^#{1,6}\s/.test(entry.text));

    for (let index = 0; index < lines.length; index++) {
      const entry = lines[index];
      if (entry.fenced || !pattern.test(entry.text)) continue;

      const rawHeading = entry.text.replace(pattern, '').trim();
      const where = `${file}:${entry.line}`;
      if (!rawHeading) throw new Error(`${where}: the heading matches --headings but has no name`);
      const slug = slugify(rawHeading);
      if (!slug)
        throw new Error(
          `${where}: the heading "${rawHeading}" has no letters or digits to name a scenario`,
        );

      const name = `use-case/${unit}--${slug}`;
      const previous = seen.get(name);
      if (previous)
        throw new Error(`scenario "${name}" is produced twice: ${previous} and ${where}`);
      if (reserved.has(name))
        throw new Error(`scenario "${name}" (${where}) clashes with a hand-authored scenario`);
      seen.set(name, where);

      let end = index + 1;
      while (end < lines.length && !isBoundary(lines[end])) end++;
      const body = lines.slice(index + 1, end);

      // IMPLEMENTATION, not routing: the goal names the unit, so the model knows which component to
      // build. The unit is the docs folder (`docs/components/accordion/` -> `accordion`), never invented.
      // The routing scenarios (`component/<unit>`, see lionUi.ts `goalPrompt`) keep the unit out of the
      // prompt on purpose; this scenario is the other half of the loop and must name it.
      const heading = plain(rawHeading);
      if (leaks(heading, patterns)) {
        throw new Error(
          `${where}: the heading "${rawHeading}" names a tag or class, so the prompt would leak the answer`,
        );
      }
      // Parentheses, not quotes: a quoted string in a prompt is a value the prompt DEMANDS (lint L4), and
      // a use case's name is not a value the model has to produce.
      const useCaseGoal = `build the documented ${unit} use case (${heading})`;
      const sentence = firstProseSentence(body);
      let goal = sentence
        ? `${useCaseGoal} - ${/[.!?]$/.test(sentence) ? sentence : `${sentence}.`}`
        : `${useCaseGoal}.`;
      if (leaks(goal, patterns)) {
        // The prose named a tag or class: keep the unit and the heading, drop the prose.
        goal = `${useCaseGoal}.`;
        headingOnlyGoals.push(name);
      }

      const target = targetFileFor(unit);
      const producedClass = classNameFor(unit);
      const multiFile = Object.hasOwn(MULTI_FILE_USE_CASES, name);
      const checks: ScenarioCheck[] = [
        { type: 'exists', file: target },
        {
          type: 'matches',
          file: target,
          pattern: `export class ${producedClass}`,
          description: `exports the class \`${producedClass}\``,
        },
        ...entrypointChecks(target, unit, {
          acceptedEntrypoints: kind === 'system' ? SYSTEM_CONSUMER_ENTRYPOINTS[unit] : undefined,
        }),
        { type: 'noUnusedImports', file: target, description: 'imports nothing it does not use' },
        {
          type: 'notMatches',
          file: target,
          pattern: '@lion/ui/define/',
          description: 'does not use a global define entrypoint',
        },
        subclassCheck(target, documentedExtensions(body)),
        multiFile
          ? {
              type: 'noExtraFiles',
              file: target,
              allowImportedModules: true,
              description: `creates no files other than the deliverable and the modules it imports`,
            }
          : {
              type: 'noExtraFiles',
              file: target,
              description: `creates no files other than the deliverable`,
            },
      ];

      // The behaviour axis: every use case has an entry in behaviours/ (see useCaseBehaviour.ts). It throws
      // here when one is missing, so a documented section can never be derived without its behaviour.
      const behaviourEntry = (options.behaviourFor ?? useCaseBehaviourFor)(name);
      if (behaviourEntry.kind === 'behaviour') {
        checks.push(...(behaviourEntry.checks?.(target) ?? []));
      }

      derived.push({
        source: { file, line: entry.line, heading: rawHeading, unit, kind },
        scenario: {
          name,
          kind,
          description: `Documented use case "${rawHeading}" (${where}).`,
          behaviour: useCaseBehaviourTest({
            name,
            unit,
            where,
            heading: rawHeading,
            documentedClass: documentedClassFor({ repoRoot, unit, tagClasses }),
            entry: behaviourEntry,
          }),
          prompt: [
            multiFile
              ? `Create \`${target}\`, and the modules it imports if it needs any — nothing else.`
              : `Create \`${target}\`. Create that file only — nothing else.`,
            `It must export a class named \`${producedClass}\`.`,
            `Goal: ${goal}`,
          ].join(' '),
          targetFile: target,
          files: {
            [target]: `// TODO: implement the use case in this file.\n`,
          },
          checks,
        },
      });
    }
  }

  if (derived.length === 0) {
    throw new Error(
      `--headings "${headings}" matched no line in ${sortedFiles.length} docs file(s): ${sortedFiles.join(', ')}`,
    );
  }

  return { derived, files: sortedFiles, headingOnlyGoals };
}

/** The lint of the derived scenarios, with the same repository context `eval:list` lints with. */
export function lintDerivedUseCases(derived: DerivedUseCase[], repoRoot: string): LintFinding[] {
  const context = {
    components: discoverComponentNames(repoRoot),
    systems: discoverSystemNames(repoRoot),
  };
  return lintScenarios(
    derived.map(entry => entry.scenario),
    context,
  );
}
