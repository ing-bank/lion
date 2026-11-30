#!/usr/bin/env node
/**
 * Collects `@useCase` annotations from unit tests into one machine file per component:
 * `packages/ui/components/<component>/use-cases.json`. It is the behaviour-spec analogue of the
 * custom-elements manifest: the tests are the source, the manifest is derived, and the use-cases page
 * in `docs/` is generated from the manifest (see `generate-use-cases-docs.mjs`).
 *
 * The tag is an opt-in contract, never "document every test". It sits in the JSDoc block directly
 * above a `describe`, `it` or `test` call, carrying the use-case TITLE in quotes:
 *
 *   Prose for the doc section (optional, becomes the section body).
 *
 *   @useCase "MatchesOption validation"
 *
 * - On a `describe` the tag applies to every test inside it, nested describes included, that has no
 *   tag of its own. On an `it`/`test` it applies to that test only.
 * - Several tests may carry the same title: they merge into ONE use case with several asserting tests.
 *   Tests without a tag stay invisible, and a component without annotated tests gets no machine file.
 * - A malformed tag (`@useCase` without a quoted title) or a tag that covers no test fails the run,
 *   so the contract cannot rot silently.
 *
 * Usage: node ./scripts/use-cases/collect-use-cases.mjs [--root <repoRoot>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/** Bumped when the shape of `use-cases.json` changes. */
export const SCHEMA_VERSION = 1;

/** The JSDoc tag that marks a test (or describe) as a documented use case. */
export const TAG = '@useCase';

const GENERATED_BY = 'packages/ui/scripts/use-cases/collect-use-cases.mjs';

/** The test file pattern a component is scanned for: `<component>/test/**\/*.test.js`. */
const TEST_FILE_RE = /\.test\.m?js$/;

/** `packages/ui` and the repository root, derived from this file's own location. */
const here = path.dirname(fileURLToPath(import.meta.url));
export const packageRoot = path.resolve(here, '../..');
export const defaultRepoRoot = path.resolve(here, '../../../..');

/**
 * Test hooks whose first quoted argument is a title, mapped to what the analyser should do with them.
 * `skip` keeps the subtree out of the manifest entirely (a skipped test documents nothing).
 */
const HOOKS = new Map([
  ['describe', 'describe'],
  ['context', 'describe'],
  ['it', 'test'],
  ['test', 'test'],
  ['xdescribe', 'skip'],
  ['xcontext', 'skip'],
  ['xit', 'skip'],
  ['xtest', 'skip'],
]);

const PUNCT = new Set(['{', '}', '(', ')', '.']);

/**
 * Splits JavaScript source into the tokens the analyser needs: comments, string literals, identifiers
 * and the punctuation that decides nesting. Numbers, operators and whitespace are dropped.
 *
 * A template literal is one opaque token. Its `${...}` holes may hold braces, quotes and comments, and
 * taking the literal in one go is what keeps brace counting in sync with the real code. The one case
 * this does not survive is a backtick nested inside `${...}`, which does not occur in the suites here.
 *
 * @param {string} source
 */
function tokenize(source) {
  const tokens = [];
  let i = 0;
  while (i < source.length) {
    const c = source[i];
    const two = source.slice(i, i + 2);
    const start = i;
    if (two === '//') {
      while (i < source.length && source[i] !== '\n') i += 1;
      tokens.push({ type: 'comment', start, end: i, value: source.slice(start, i) });
    } else if (two === '/*') {
      i += 2;
      while (i < source.length && source.slice(i, i + 2) !== '*/') i += 1;
      i = Math.min(i + 2, source.length);
      tokens.push({ type: 'comment', start, end: i, value: source.slice(start, i) });
    } else if (c === "'" || c === '"' || c === '`') {
      i += 1;
      while (i < source.length && source[i] !== c) {
        i += source[i] === '\\' ? 2 : 1;
      }
      const closed = source[i] === c;
      if (closed) i += 1;
      tokens.push({
        type: 'string',
        quote: c,
        start,
        end: i,
        value: source.slice(start + 1, closed ? i - 1 : i),
      });
    } else if (/[A-Za-z_$]/.test(c)) {
      while (i < source.length && /[\w$]/.test(source[i])) i += 1;
      tokens.push({ type: 'ident', start, end: i, value: source.slice(start, i) });
    } else if (PUNCT.has(c)) {
      i += 1;
      tokens.push({ type: 'punct', start, end: i, value: c });
    } else {
      i += 1;
    }
  }
  return tokens;
}

/**
 * @param {string} source
 * @param {number} offset
 */
function lineOf(source, offset) {
  let line = 1;
  for (let i = 0; i < offset && i < source.length; i += 1) {
    if (source[i] === '\n') line += 1;
  }
  return line;
}

/**
 * Reads a JSDoc block: the tag titles it declares and the prose that precedes them.
 *
 * @param {string} block the raw comment, `/**` to the closing star-slash
 * @param {string} sourcePath only used in error messages
 * @param {number} line the line the block starts on
 * @returns {{ titles: string[], description: string }}
 */
function parseJSDoc(block, sourcePath, line) {
  const body = block.replace(/^\/\*\*/, '').replace(/\*\/$/, '');
  const lines = body.split('\n').map(l => l.replace(/^\s*\*\s?/, '').trimEnd());
  const titles = [];
  const prose = [];
  lines.forEach((l, index) => {
    const trimmed = l.trim();
    if (!trimmed.startsWith(TAG)) {
      prose.push(l);
      return;
    }
    const value = trimmed.slice(TAG.length).trim();
    const quoted = value.match(/^"([^"]+)"\s*$/);
    if (!quoted) {
      throw new Error(
        `${sourcePath}:${line + index + 1}: ${TAG} needs a quoted title, e.g. ${TAG} "Some title", got: ${value}`,
      );
    }
    titles.push(quoted[1]);
  });
  return { titles, description: prose.join('\n').trim() };
}

/**
 * Matches a `describe`/`it`/`test` call at `tokens[index]` and finds the brace that opens its callback
 * body. Property chains (`describe.skip`, `it.only`) are followed and their name decides whether the
 * subtree is skipped.
 *
 * @param {ReturnType<typeof tokenize>} tokens
 * @param {number} index the hook identifier
 * @returns {{ kind: 'describe'|'test'|'skip', title: string, bodyIndex: number }|null}
 */
function parseHookCall(tokens, index) {
  const base = HOOKS.get(tokens[index].value);
  let j = index + 1;
  let skipped = base === 'skip';
  while (
    tokens[j]?.type === 'punct' &&
    tokens[j].value === '.' &&
    tokens[j + 1]?.type === 'ident'
  ) {
    if (tokens[j + 1].value === 'skip') skipped = true;
    j += 2;
  }
  if (!(tokens[j]?.type === 'punct' && tokens[j].value === '(')) return null;
  j += 1;
  const titleToken = tokens[j];
  if (!titleToken || titleToken.type !== 'string' || titleToken.value.includes('${')) return null;
  const title = titleToken.value;
  let parens = 0;
  j += 1;
  while (j < tokens.length) {
    const t = tokens[j];
    if (t.type === 'punct') {
      if (t.value === '(') parens += 1;
      else if (t.value === ')') {
        if (parens === 0) return null;
        parens -= 1;
      } else if (t.value === '{' && parens === 0) {
        return { kind: skipped ? 'skip' : base, title, bodyIndex: j };
      }
    }
    j += 1;
  }
  return null;
}

/**
 * The JSDoc block directly above `tokens[index]` - nothing but whitespace between them, which is what
 * makes the tag an explicit contract instead of "whatever comment happens to be nearby".
 *
 * @param {ReturnType<typeof tokenize>} tokens
 * @param {number} index
 */
function precedingJSDoc(tokens, index) {
  const before = tokens[index - 1];
  if (before && before.type === 'comment' && before.value.startsWith('/**')) return before;
  return null;
}

/**
 * Analyses one test file: every annotated test (or describe) becomes a use case.
 *
 * @param {string} source
 * @param {string} sourcePath repo-relative path, used in the manifest and in error messages
 * @returns {{ title: string, description: string, tests: Array<{source: string, describe: string, name: string, line: number}> }[]}
 */
export function analyzeSource(source, sourcePath) {
  const tokens = tokenize(source);
  /** Brace depth before each token, so a scope's matching brace is easy to find. */
  const depth = [];
  let braceDepth = 0;
  tokens.forEach((t, index) => {
    depth[index] = braceDepth;
    if (t.type === 'punct' && t.value === '{') braceDepth += 1;
    else if (t.type === 'punct' && t.value === '}') braceDepth -= 1;
  });

  /** @type {{kind: string, title: string, startIndex: number, endIndex: number, titles: string[], description: string, line: number, parent: number}[]} */
  const scopes = [];
  tokens.forEach((t, index) => {
    if (t.type !== 'ident') return;
    if (!HOOKS.has(t.value)) return;
    const prev = tokens[index - 1];
    if (prev && prev.type === 'punct' && prev.value === '.') return;
    const call = parseHookCall(tokens, index);
    if (!call) return;
    const body = call.bodyIndex;
    /** The matching `}` sits at one brace level deeper than the `{` that opens the body. */
    const bodyDepth = depth[body];
    let end = -1;
    for (let j = body + 1; j < tokens.length; j += 1) {
      if (tokens[j].type === 'punct' && tokens[j].value === '}' && depth[j] === bodyDepth + 1) {
        end = j;
        break;
      }
    }
    if (end === -1) return;
    const jsdoc = precedingJSDoc(tokens, index);
    const parsed = jsdoc
      ? parseJSDoc(jsdoc.value, sourcePath, lineOf(source, jsdoc.start))
      : { titles: [], description: '' };
    scopes.push({
      kind: call.kind,
      title: call.title,
      startIndex: body,
      endIndex: end,
      titles: parsed.titles,
      description: parsed.description,
      line: lineOf(source, t.start),
      parent: -1,
    });
  });

  // Nesting: a scope's parent is the innermost describe that contains it.
  for (let index = 0; index < scopes.length; index += 1) {
    let parent = -1;
    for (let candidateIndex = 0; candidateIndex < scopes.length; candidateIndex += 1) {
      const candidate = scopes[candidateIndex];
      if (candidateIndex !== index && candidate.kind === 'describe') {
        const contains =
          candidate.startIndex <= scopes[index].startIndex &&
          scopes[index].endIndex <= candidate.endIndex;
        if (contains && (parent === -1 || scopes[parent].startIndex < candidate.startIndex)) {
          parent = candidateIndex;
        }
      }
    }
    scopes[index].parent = parent;
  }

  /**
   * The tag that governs a scope: its own, else the nearest enclosing describe that has one.
   * @param {number} index
   */
  function governingTag(index) {
    for (let i = index; i !== -1; i = scopes[i].parent) {
      if (scopes[i].titles.length)
        return { titles: scopes[i].titles, description: scopes[i].description };
    }
    return null;
  }

  /** @param {number} index */
  function insideSkippedScope(index) {
    for (let i = index; i !== -1; i = scopes[i].parent) {
      if (scopes[i].kind === 'skip') return true;
    }
    return false;
  }

  /** @param {number} index the full describe chain, outermost first, as it would read in mocha output */
  function describeChain(index) {
    const chain = [];
    for (let i = scopes[index].parent; i !== -1; i = scopes[i].parent) {
      if (scopes[i].kind === 'describe') chain.unshift(scopes[i].title);
    }
    return chain.join(' > ');
  }

  /** @type {Map<string, {title: string, description: string, tests: object[]}>} */
  const byTitle = new Map();
  scopes.forEach((scope, index) => {
    if (scope.kind !== 'test') return;
    if (insideSkippedScope(index)) return;
    const tag = governingTag(index);
    if (!tag) return;
    const describe = describeChain(index);
    tag.titles.forEach(title => {
      if (!byTitle.has(title)) byTitle.set(title, { title, description: '', tests: [] });
      const useCase = byTitle.get(title);
      if (!useCase.description && tag.description) useCase.description = tag.description;
      useCase.tests.push({ source: sourcePath, describe, name: scope.title, line: scope.line });
    });
  });

  // A tag that covers no test documents nothing - report it instead of writing an empty section.
  scopes.forEach((scope, index) => {
    if (!scope.titles.length) return;
    if (insideSkippedScope(index)) return;
    scope.titles.forEach(title => {
      const useCase = byTitle.get(title);
      const covered =
        useCase && useCase.tests.some(t => t.source === sourcePath && t.line >= scope.line);
      if (!covered) {
        throw new Error(
          `${sourcePath}:${scope.line}: ${TAG} "${title}" is not carried by any test` +
            ` (a tag on a describe needs at least one test inside it)`,
        );
      }
    });
  });

  const tests = [...byTitle.values()].sort((a, b) => a.tests[0].line - b.tests[0].line);
  return tests.map(useCase => ({
    title: useCase.title,
    description: useCase.description,
    tests: useCase.tests.sort((a, b) => a.line - b.line),
  }));
}

/**
 * Walks `<componentDir>/test` for test files, in a stable order.
 * @param {string} componentDir
 */
export function listTestFiles(componentDir) {
  const testDir = path.join(componentDir, 'test');
  if (!fs.existsSync(testDir)) return [];
  return fs
    .readdirSync(testDir, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && TEST_FILE_RE.test(entry.name))
    .map(entry => path.relative(componentDir, path.join(entry.parentPath, entry.name)))
    .map(p => p.split(path.sep).join('/'))
    .sort();
}

/**
 * Collects one component: every `test/**\/*.test.js` is analysed and its annotated tests are merged
 * per title. Returns `null` when the component carries no annotations at all - opt-in means silence.
 *
 * @param {{ repoRoot: string, component: string, componentDir: string }} options
 */
export function collectComponent({ repoRoot, component, componentDir }) {
  const files = listTestFiles(componentDir);
  /** @type {Map<string, {title: string, description: string, tests: object[]}>} */
  const byTitle = new Map();
  const sources = [];
  files.forEach(file => {
    const absolute = path.join(componentDir, file);
    const sourcePath = path.relative(repoRoot, absolute).split(path.sep).join('/');
    const found = analyzeSource(fs.readFileSync(absolute, 'utf8'), sourcePath);
    if (!found.length) return;
    sources.push(sourcePath);
    found.forEach(useCase => {
      if (!byTitle.has(useCase.title)) {
        byTitle.set(useCase.title, { title: useCase.title, description: '', tests: [] });
      }
      const merged = byTitle.get(useCase.title);
      if (!merged.description && useCase.description) merged.description = useCase.description;
      merged.tests.push(...useCase.tests);
    });
  });
  if (!byTitle.size) return null;
  const useCases = [...byTitle.values()].map(useCase => {
    const entry = { title: useCase.title };
    if (useCase.description) entry.description = useCase.description;
    entry.tests = useCase.tests.sort((a, b) =>
      `${a.source}:${a.line}`.localeCompare(`${b.source}:${b.line}`),
    );
    return entry;
  });
  return {
    schemaVersion: SCHEMA_VERSION,
    component,
    generatedBy: GENERATED_BY,
    sources: sources.sort(),
    useCases: useCases.sort((a, b) =>
      `${a.tests[0].source}:${a.tests[0].line}`.localeCompare(
        `${b.tests[0].source}:${b.tests[0].line}`,
      ),
    ),
  };
}

/**
 * Collects every component that has annotated tests and writes (or removes) its machine file.
 *
 * @param {string} repoRoot
 * @returns {{ written: string[], removed: string[] }}
 */
export function collectAll(repoRoot = defaultRepoRoot) {
  const componentsDir = path.join(repoRoot, 'packages/ui/components');
  const components = fs
    .readdirSync(componentsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !entry.name.startsWith('_'))
    .map(entry => entry.name)
    .sort();

  const written = [];
  const removed = [];
  const fresh = new Set();
  components.forEach(component => {
    const componentDir = path.join(componentsDir, component);
    const manifest = collectComponent({ repoRoot, component, componentDir });
    const file = path.join(componentDir, 'use-cases.json');
    const relative = path.relative(repoRoot, file).split(path.sep).join('/');
    if (!manifest) {
      if (fs.existsSync(file)) {
        fs.rmSync(file);
        removed.push(relative);
      }
      return;
    }
    fresh.add(relative);
    fs.writeFileSync(file, `${JSON.stringify(manifest, null, 2)}\n`);
    written.push(relative);
  });
  return { written, removed };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const rootFlag = process.argv.indexOf('--root');
  const root = rootFlag === -1 ? defaultRepoRoot : path.resolve(process.argv[rootFlag + 1]);
  const { written, removed } = collectAll(root);
  written.forEach(file => console.log(`collected ${file}`));
  removed.forEach(file => console.log(`removed stale ${file}`));
  if (!written.length && !removed.length) console.log('collected nothing: no @useCase annotations');
}
