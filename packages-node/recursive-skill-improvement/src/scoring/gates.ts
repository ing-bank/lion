/**
 * Deterministic gates.
 *
 * A gate is a pass/fail prerequisite checked *before* a sandbox is scored, not a scored
 * dimension: if a produced file does not even parse, textual similarity to a golden file is
 * meaningless (an unparseable file can otherwise score 100%, because the convention checks are
 * substring assertions). A failed gate zeroes the scenario and the reason is recorded as evidence.
 *
 * Both gates are derived from a single oxc parse per file:
 *
 *   - `syntax`        — does every produced source file parse at all?
 *   - `import-policy` — does it import only through the entrypoints the skill documents?
 *                       (no deep imports into `@lion/ui/components/**` or `@lion/ui/src/**`;
 *                        no `@lion/*` other than `@lion/ui/*`; bare `lit` is allowed, see below)
 *
 * The parser is `oxc-parser` — already a dependency of this repo (pinned by
 * `packages-node/providence-analytics`). It is used rather than `node --check` because the latter
 * ACCEPTS an unterminated template literal when the sandbox declares no module type. The sandbox
 * does declare `"type": "module"` (see `createProjectSandbox`), but the gate must not depend on it.
 *
 * The import policy is enforced here rather than with ESLint because ESLint 8.57 cannot express it:
 * `patterns[].regex` is rejected as invalid config, and `!@lion/ui/*` negation flags the valid
 * import as a violation (both measured). oxc already gives us the specifiers, exactly and for free.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseSync } from 'oxc-parser';

export type GateName = 'syntax' | 'import-policy' | 'modified';

export type GateFailure = {
  file: string;
  message: string;
  line: number;
  column: number;
};

export type GateResult = {
  name: GateName;
  passed: boolean;
  /** How many files the gate inspected. */
  checked: number;
  failures: GateFailure[];
  summary: string;
};

/** Extensions the gates attempt to parse. */
const PARSEABLE_EXTENSIONS = new Set([
  '.js',
  '.mjs',
  '.cjs',
  '.jsx',
  '.ts',
  '.tsx',
  '.mts',
  '.cts',
]);

/** Directories that are never produced by the model under test. */
const IGNORED_DIRS = new Set(['node_modules', '.git', '.skill', '.tmp']);

type ParsedFile = {
  relative: string;
  source: string;
  errors: { message: string; start: number }[];
  specifiers: { value: string; start: number }[];
};

/** Convert a byte offset into 1-based line/column for a readable failure message. */
function offsetToLineColumn(source: string, offset: number): { line: number; column: number } {
  const before = source.slice(0, offset);
  return { line: before.split('\n').length, column: offset - before.lastIndexOf('\n') };
}

/** The module specifier of an import; dynamic imports expose only a span, not a value. */
function specifierOf(moduleRequest: unknown, source: string): string | undefined {
  const request = moduleRequest as { value?: unknown; start?: number; end?: number } | undefined;
  if (!request) return undefined;
  if (typeof request.value === 'string') return request.value;
  if (typeof request.start === 'number' && typeof request.end === 'number') {
    return source.slice(request.start, request.end).replace(/^['"]|['"]$/g, '');
  }
  return undefined;
}

type ModuleSpecifier = { value: string; start: number };

type OxcParseResult = {
  module?: {
    staticImports?: { moduleRequest?: unknown }[];
    dynamicImports?: { moduleRequest?: unknown }[];
  };
  errors?: { message?: string; labels?: { start?: number }[] }[];
};

/** Parse every produced source file once, collecting syntax errors and import specifiers. */
function parseSandbox(sandboxRoot: string): ParsedFile[] {
  const files: ParsedFile[] = [];

  const walk = (dir: string): void => {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!IGNORED_DIRS.has(entry.name)) walk(full);
        continue;
      }
      if (!entry.isFile() || !PARSEABLE_EXTENSIONS.has(path.extname(entry.name))) continue;

      const source = fs.readFileSync(full, 'utf-8');
      const result = parseSync(full, source) as OxcParseResult;

      const specifiers: ModuleSpecifier[] = [];
      for (const node of [
        ...(result.module?.staticImports ?? []),
        ...(result.module?.dynamicImports ?? []),
      ]) {
        const value = specifierOf(node.moduleRequest, source);
        if (!value) continue;
        const request = node.moduleRequest as { start?: number } | undefined;
        specifiers.push({ value, start: request?.start ?? 0 });
      }

      files.push({
        relative: path.relative(sandboxRoot, full).split(path.sep).join('/'),
        source,
        errors: (result.errors ?? []).map(error => ({
          message: error.message ?? 'syntax error',
          start: error.labels?.[0]?.start ?? 0,
        })),
        specifiers,
      });
    }
  };

  walk(sandboxRoot);
  return files;
}

/**
 * Local binding names the file imports and never refers to again.
 *
 * oxc gives the local name of every import entry and the span of the statement, so a name is reported
 * only when it appears nowhere outside the import statements — a mention anywhere else, including in
 * a comment, counts as a use. That direction matters: a wrongly-flagged import would fail a correct
 * answer, which is the defect class this harness spent a session removing. A missed unused import
 * costs nothing.
 */
export function unusedImportNames(source: string): string[] {
  const result = parseSync('unused-imports.js', source) as OxcParseResult;
  const statements = (result.module?.staticImports ?? []) as {
    start?: number;
    end?: number;
    entries?: { localName?: { value?: string } }[];
  }[];

  const spansByName = new Map<string, { start: number; end: number }[]>();
  for (const statement of statements) {
    const span = { start: statement.start ?? 0, end: statement.end ?? 0 };
    for (const entry of statement.entries ?? []) {
      const name = entry.localName?.value;
      if (!name) continue;
      spansByName.set(name, [...(spansByName.get(name) ?? []), span]);
    }
  }

  const unused: string[] = [];
  for (const [name, spans] of spansByName) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(`\\b${escaped}\\b`, 'g');
    let outsideImport = 0;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(source)) !== null) {
      const at = match.index;
      if (!spans.some(span => at >= span.start && at < span.end)) outsideImport++;
    }
    if (outsideImport === 0) unused.push(name);
  }
  return unused;
}

/** A module specifier that points inside the sandbox rather than at a package. */
export function isRelativeSpecifier(value: string): boolean {
  return value.startsWith('./') || value.startsWith('../');
}

/**
 * The source with its comment spans blanked out (replaced by spaces, newlines preserved).
 *
 * The convention checks are regex assertions over the produced file, and a comment is not code: a run
 * that merely *documents* a rule — "never a global `@lion/ui/define/*` entrypoint", the exact phrasing
 * the skill's own examples carry — must not be read as violating it. Measured: a correct run that
 * imported `LionForm` from `@lion/ui/form.js` and passed every gate was zeroed because a doc comment
 * quoted the forbidden specifier. Spans come from the same oxc parse the other checks use, so a `//`
 * inside a string or a template literal is left untouched (a naive strip would mangle `https://…`).
 */
export function stripComments(source: string): string {
  const result = parseSync('strip-comments.js', source) as {
    comments?: { start?: number; end?: number }[];
  };
  const comments = result.comments ?? [];
  if (comments.length === 0) return source;
  const chars = source.split('');
  for (const comment of comments) {
    const end = Math.min(comment.end ?? 0, chars.length);
    for (let index = comment.start ?? 0; index < end; index++) {
      if (chars[index] !== '\n') chars[index] = ' ';
    }
  }
  return chars.join('');
}

/**
 * Relative module specifiers of a file, each with the line/column of its import statement.
 *
 * Reuses the same oxc parse as `unusedImportNames` — no second parser. Only relative specifiers are
 * returned: `@lion/ui/**` and bare packages are owned by the entrypoint checks and are resolved
 * against the real repository, so they are not this check's business.
 */
export function relativeImports(source: string): { value: string; line: number; column: number }[] {
  const result = parseSync('relative-imports.js', source) as OxcParseResult;
  const found: { value: string; line: number; column: number }[] = [];
  for (const node of [
    ...(result.module?.staticImports ?? []),
    ...(result.module?.dynamicImports ?? []),
  ]) {
    const value = specifierOf(node.moduleRequest, source);
    if (!value || !isRelativeSpecifier(value)) continue;
    const start = (node.moduleRequest as { start?: number } | undefined)?.start ?? 0;
    found.push({ value, ...offsetToLineColumn(source, start) });
  }
  return found;
}

/**
 * The sandbox files `relativeFile` imports, transitively, out of `candidates` (sandbox-relative paths).
 *
 * Followed: relative static imports, dynamic imports of a string literal, and dynamic imports of a template
 * literal whose fixed parts are a relative path (`import(`./translations/${locale}.js`)`): each `${...}` matches
 * one path segment's worth of characters. That last form is how the localize docs load a namespace per locale,
 * so a file it can load counts as imported. Bare and `@lion/ui` specifiers are never sandbox files.
 */
export function importedSandboxFiles(sandboxRoot: string, relativeFile: string, candidates: string[]): string[] {
  const imported = new Set<string>();
  const queue = [relativeFile];
  const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  while (queue.length > 0) {
    const current = queue.shift() as string;
    const file = path.join(sandboxRoot, current);
    if (!fs.existsSync(file)) continue;
    const source = fs.readFileSync(file, 'utf-8');
    let result: OxcParseResult;
    try {
      result = parseSync('imported-files.js', source) as OxcParseResult;
    } catch {
      continue;
    }
    const dir = path.posix.dirname(current);
    const matches: string[] = [];
    const reExports = ((result.module as { staticExports?: { entries?: { moduleRequest?: unknown }[] }[] })
      ?.staticExports ?? []).flatMap(node => node.entries ?? []);
    for (const node of [
      ...(result.module?.staticImports ?? []),
      ...(result.module?.dynamicImports ?? []),
      ...reExports,
    ]) {
      const request = node.moduleRequest as { start?: number; end?: number } | undefined;
      if (typeof request?.start !== 'number' || typeof request.end !== 'number') continue;
      const raw = source.slice(request.start, request.end).trim();
      if (raw.startsWith('`') && raw.endsWith('`')) {
        const body = raw.slice(1, -1);
        if (!isRelativeSpecifier(body)) continue;
        const parts = body.split(/\$\{[^}]*\}/);
        const resolvedParts = path.posix.normalize(`${dir}/${parts.join('\u0000')}`).split('\u0000');
        const pattern = new RegExp(`^${resolvedParts.map(escape).join('[^/]+')}$`);
        matches.push(...candidates.filter(candidate => pattern.test(candidate)));
        continue;
      }
      const value = raw.replace(/^['"]|['"]$/g, '');
      if (!isRelativeSpecifier(value)) continue;
      const target = path.posix.normalize(`${dir}/${value}`);
      matches.push(
        ...[target, `${target}.js`, `${target}.mjs`, `${target}/index.js`].filter(name => candidates.includes(name)),
      );
    }
    for (const match of matches) {
      if (match === relativeFile || imported.has(match)) continue;
      imported.add(match);
      queue.push(match);
    }
  }
  return [...imported];
}

/**
 * Relative imports of `relativeFile` that resolve to no file in the same sandbox.
 *
 * A relative import is the one specifier class the entrypoint checks cannot see: `@lion/ui/*` is
 * resolved against the real repository (a workspace symlink), but `./x.js` must be a file this very
 * run wrote. When it is not, the browser refuses the module and the run dies with the opaque
 * "Could not import your test module" instead of naming the file and specifier. This names it.
 *
 * Resolution errs toward passing — the literal path plus the common extensionless forms are all
 * accepted — because a wrongly-flagged correct answer is the defect class this harness removes.
 */
export function unresolvedRelativeImports(
  sandboxRoot: string,
  relativeFile: string,
  source: string,
): { value: string; line: number; column: number }[] {
  const fileDir = path.dirname(path.join(sandboxRoot, relativeFile));
  const resolves = (specifier: string): boolean => {
    const target = path.resolve(fileDir, specifier);
    const candidates = [
      target,
      `${target}.js`,
      `${target}.mjs`,
      `${target}.ts`,
      path.join(target, 'index.js'),
    ];
    return candidates.some(candidate => fs.existsSync(candidate));
  };
  return relativeImports(source).filter(spec => !resolves(spec.value));
}

/**
 * The named exports an `@lion/ui` entrypoint declares, read from its own source under
 * `packages/ui/exports` — the tree that ships in git and is exactly what the browser resolves.
 *
 * Returns `undefined` when the entrypoint is unknown (no such file) or re-exports with a
 * `export *` star (names cannot be enumerated statically). Both mean "not this check's business":
 * a wrongly-flagged correct answer is the defect class this harness removes, so the check errs
 * toward passing.
 */
export function lionUiEntrypointExports(repoRoot: string, specifier: string): string[] | undefined {
  if (!specifier.startsWith('@lion/ui/')) return undefined;
  const file = path.join(repoRoot, 'packages/ui/exports', specifier.slice('@lion/ui/'.length));
  if (!fs.existsSync(file)) return undefined;
  const source = fs.readFileSync(file, 'utf-8');
  if (/export\s*\*/.test(source)) return undefined;

  const names = new Set<string>();
  const pattern = /export\s*\{([^}]*)\}(\s*from\s*['"][^'"]*['"])?/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source)) !== null) {
    for (const part of match[1].split(',')) {
      const name = part.trim();
      if (!name) continue;
      // `export { X as Y }` exposes Y; anything else exposes the name itself.
      const alias = name.match(/\bas\s+([A-Za-z_$][\w$]*)$/);
      names.add(alias ? alias[1] : name);
    }
  }
  return [...names];
}

/** A named binding a file imports from `@lion/ui/*` that its entrypoint does not export. */
export type MissingNamedImport = {
  specifier: string;
  imported: string;
  line: number;
  column: number;
  /** Names the entrypoint does export, so the failure can point at a real alternative. */
  available: string[];
};

type OxcImportEntry = {
  importName?: { kind?: string; name?: string | null; start?: number };
  localName?: { value?: string };
};

type OxcStaticImport = { moduleRequest?: unknown; entries?: OxcImportEntry[] };

/**
 * Named bindings a file imports from an `@lion/ui/*` entrypoint that the entrypoint does not export.
 *
 * Measured: a run imported `LionMenuItem` from `@lion/ui/menu.js`; the entrypoint exports
 * `LionMenu`, `LionItem` and `LionMenuitem` (small `i`). The browser refuses the module —
 * "does not provide an export named 'LionMenuItem'" — and the behaviour tier surfaced it only as
 * the opaque "Could not import your test module". This names the file, the line, the binding and
 * what the entrypoint does export.
 *
 * Scope: only named imports from `@lion/ui/*`. Relative imports are `importsResolve`'s business;
 * bare packages (`lit`) are the import-policy gate's. Default and namespace imports are a
 * different class and are left alone. An unknown entrypoint or a `export *` re-export is skipped.
 */
export function missingNamedLionUiImports(source: string, repoRoot: string): MissingNamedImport[] {
  const result = parseSync('named-lion-imports.js', source) as {
    module?: { staticImports?: OxcStaticImport[] };
  };
  const missing: MissingNamedImport[] = [];

  for (const statement of result.module?.staticImports ?? []) {
    const specifier = specifierOf(statement.moduleRequest, source);
    if (!specifier || !specifier.startsWith('@lion/ui/')) continue;
    const available = lionUiEntrypointExports(repoRoot, specifier);
    if (available === undefined) continue; // unknown entrypoint: not this check's business
    const exported = new Set(available);

    for (const entry of statement.entries ?? []) {
      // Only named bindings; default/namespace imports cannot be verified from a name list.
      if (entry.importName?.kind !== 'Name') continue;
      const imported = entry.importName.name;
      if (!imported || exported.has(imported)) continue;
      missing.push({
        specifier,
        imported,
        ...offsetToLineColumn(source, entry.importName.start ?? 0),
        available,
      });
    }
  }
  return missing;
}

/** Export names per bare specifier, per repository: loading a package costs a Node process, so once is enough. */
const packageExportsCache = new Map<string, string[] | undefined>();

/**
 * The named exports of a bare package specifier (`lit`, `@open-wc/dedupe-mixin`), as Node resolves it from the
 * repository root: the package is imported in a child process and its module namespace keys are read.
 *
 * `undefined` when the package cannot be loaded under Node (not installed, or it touches the DOM at import), so
 * the caller cannot judge it and stays silent: a wrongly-flagged correct answer is the defect class this harness
 * removes. `@lion/ui/*` is not resolved here; `lionUiEntrypointExports` reads it from the exports tree.
 */
export function packageExports(repoRoot: string, specifier: string): string[] | undefined {
  const key = `${repoRoot}\u0000${specifier}`;
  if (packageExportsCache.has(key)) return packageExportsCache.get(key);
  const script =
    'const m = await import(process.argv[1]); process.stdout.write(JSON.stringify(Object.keys(m)));';
  const run = spawnSync(process.execPath, ['--input-type=module', '-e', script, specifier], {
    cwd: repoRoot,
    encoding: 'utf-8',
    timeout: 20_000,
  });
  let names: string[] | undefined;
  if (run.status === 0) {
    try {
      const parsed: unknown = JSON.parse(run.stdout);
      names = Array.isArray(parsed) ? parsed.filter((name): name is string => typeof name === 'string') : undefined;
    } catch {
      names = undefined;
    }
  }
  packageExportsCache.set(key, names);
  return names;
}

/**
 * Named bindings a file imports from a bare package (anything that is neither relative nor `@lion/ui/*`) that
 * the package does not export.
 *
 * Measured: system/core sample 3 copied the docs' `import { dedupeMixin, LitElement } from 'lit'`. lit exports
 * no dedupeMixin, so the browser refused the module, yet the convention checks passed it: they validated
 * `@lion/ui` bindings only. A package that cannot be loaded under Node is skipped (see `packageExports`).
 */
export function missingNamedPackageImports(source: string, repoRoot: string): MissingNamedImport[] {
  const result = parseSync('named-package-imports.js', source) as {
    module?: { staticImports?: OxcStaticImport[] };
  };
  const missing: MissingNamedImport[] = [];
  for (const statement of result.module?.staticImports ?? []) {
    const specifier = specifierOf(statement.moduleRequest, source);
    if (!specifier || isRelativeSpecifier(specifier) || specifier.startsWith('@lion/ui/')) continue;
    if (specifier.startsWith('/') || /^[a-z]+:/i.test(specifier)) continue;
    const named = (statement.entries ?? []).filter(entry => entry.importName?.kind === 'Name');
    if (named.length === 0) continue;
    const available = packageExports(repoRoot, specifier);
    if (available === undefined) continue;
    const exported = new Set(available);
    for (const entry of named) {
      const imported = entry.importName?.name;
      if (!imported || exported.has(imported)) continue;
      missing.push({ specifier, imported, ...offsetToLineColumn(source, entry.importName?.start ?? 0), available });
    }
  }
  return missing;
}

/**
 * Walk up from a directory to the repository root, identified by the presence of the
 * `@lion/ui` exports tree. Returns `undefined` when no ancestor has it.
 */
export function findRepoRoot(startDir: string): string | undefined {
  let dir = path.resolve(startDir);
  for (;;) {
    if (fs.existsSync(path.join(dir, 'packages/ui/exports'))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return undefined;
    dir = parent;
  }
}

function syntaxGateFor(files: ParsedFile[]): GateResult {
  const failures: GateFailure[] = [];
  for (const file of files) {
    const first = file.errors[0];
    if (!first) continue;
    failures.push({
      file: file.relative,
      message: first.message,
      ...offsetToLineColumn(file.source, first.start),
    });
  }
  const passed = failures.length === 0;
  return {
    name: 'syntax',
    passed,
    checked: files.length,
    failures,
    summary: passed
      ? `${files.length} file(s) parsed`
      : `${failures.length} of ${files.length} file(s) do not parse: ` +
        failures.map(f => `${f.file}:${f.line}:${f.column} ${f.message}`).join('; '),
  };
}

/**
 * Deep imports into `@lion/ui` internals.
 *
 * The skill's Rules say "Never deep-import from `@lion/ui/components/<x>/src/*`", so that — not
 * bare `lit` — is what this gate enforces.
 *
 * Bare `lit` is deliberately ALLOWED. `@lion/ui/core.js` exports only mixins and utilities
 * (DisabledMixin, SlotMixin, uuid, ...) and does NOT export `LitElement`, `html` or `css`; the
 * skill's own canonical example is `import { html } from 'lit';`. Requiring core.js here made the
 * gate zero the skill's documented output while "fixing" it produced code that throws in the
 * browser (`does not provide an export named 'LitElement'`). Measured in headless Chromium, not
 * assumed.
 */
const DEEP_LION_IMPORT = /^@lion\/ui\/(components|src)\//;

/**
 * The `@lion/ui` specifiers that actually exist, derived from the package's own export map.
 *
 * One allowlist replaces four denylists: `#` subpath imports, `@lion/*` other than `@lion/ui/*`,
 * deep paths, and any subpath the export map does not declare all fail the same test — and the
 * list stays true when the export map changes, because it is read from the map itself.
 */
export function allowedLionUiSpecifiers(repoRoot: string): string[] {
  const packageJsonPath = path.join(repoRoot, 'packages/ui/package.json');
  if (!fs.existsSync(packageJsonPath)) return [];
  const { exports } = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8')) as {
    exports?: Record<string, unknown>;
  };
  return Object.keys(exports ?? {})
    .filter(key => key.startsWith('./'))
    .map(key => `@lion/ui/${key.slice(2)}`);
}

/**
 * Export-map keys use a single `*` wildcard. Matched by prefix/suffix rather than by building a
 * RegExp, so this needs no escaping and cannot mis-escape a specifier.
 */
function matchesExportPattern(specifier: string, patterns: string[]): boolean {
  return patterns.some(pattern => {
    const [prefix, suffix] = pattern.split('*');
    if (suffix === undefined) return specifier === prefix;
    return (
      specifier.startsWith(prefix) &&
      specifier.endsWith(suffix) &&
      specifier.length >= prefix.length + suffix.length
    );
  });
}

/**
 * The `@lion/ui` specifiers that exist as files, e.g. `@lion/ui/checkbox-group.js`.
 *
 * The export map carries a blanket `./*` key, so an allowlist derived from it validates the *shape*
 * of a specifier and cannot tell whether it resolves to anything. Measured: a run wrote
 * `import { LionCheckbox } from '@lion/ui/checkbox.js'` — there is no such entrypoint (LionCheckbox
 * lives in `checkbox-group`) — and the convention tier scored it 100% while the browser refused the
 * import. This set is read from the filesystem, so that gap is closed without a browser.
 */
export function resolvableLionUiSpecifiers(repoRoot: string): string[] {
  const exportsDir = path.join(repoRoot, 'packages/ui/exports');
  const specifiers = new Set<string>();
  if (!fs.existsSync(exportsDir)) return [];

  const walk = (dir: string, prefix = '') => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), `${prefix}${entry.name}/`);
        continue;
      }
      specifiers.add(`@lion/ui/${prefix}${entry.name}`);
    }
  };
  walk(exportsDir);
  return [...specifiers];
}

/** Files the behaviour harness writes into a sandbox; they are not the model's output. */
const HARNESS_FILES = new Set(['behaviour.test.js', 'wtr.config.mjs']);

/**
 * The skill documents exactly one scoped-elements entrypoint.
 *
 * Measured: the bare package root (`@open-wc/scoped-elements`) and unrelated subpaths do not provide
 * the mixin, and the produced file then dies at import in the browser — "Could not import your test
 * module" — after scoring 100% on the convention tier. This bans them before the browser runs.
 */
function openWcViolation(specifier: string): string | undefined {
  if (
    specifier.startsWith('@open-wc/scoped-elements') &&
    specifier !== '@open-wc/scoped-elements/lit-element.js'
  ) {
    return `imports '${specifier}': use '@open-wc/scoped-elements/lit-element.js'`;
  }
  return undefined;
}

function policyViolation(
  specifier: string,
  allowed: string[] = [],
  resolvable: string[] = [],
): string | undefined {
  // A specifier of the right shape that resolves to nothing is the same defect as a deep import:
  // the code cannot run. Only checked when the caller supplies the filesystem-derived set.
  if (
    resolvable.length > 0 &&
    specifier.startsWith('@lion/ui/') &&
    !resolvable.includes(specifier)
  ) {
    return `imports '${specifier}': no such '@lion/ui' entrypoint (it does not exist under packages/ui/exports)`;
  }
  if (specifier.startsWith('#')) {
    return `imports '${specifier}': internal '#' subpath imports are not public API, use the '@lion/ui/*' entrypoints`;
  }
  if (DEEP_LION_IMPORT.test(specifier)) {
    return `imports '${specifier}': deep imports are not documented, use the '@lion/ui/*' entrypoints`;
  }
  const openWc = openWcViolation(specifier);
  if (openWc) return openWc;
  if (
    specifier === '@lion' ||
    (specifier.startsWith('@lion/') && !specifier.startsWith('@lion/ui'))
  ) {
    return `imports '${specifier}': use the '@lion/ui/*' entrypoints ('@lion/*' is not a dependency)`;
  }
  if (
    allowed.length > 0 &&
    specifier.startsWith('@lion/ui/') &&
    !matchesExportPattern(specifier, allowed)
  ) {
    return `imports '${specifier}': not covered by the '@lion/ui' export map`;
  }
  return undefined;
}

function importPolicyGateFor(
  files: ParsedFile[],
  allowed: string[] = [],
  resolvable: string[] = [],
): GateResult {
  const failures: GateFailure[] = [];
  let checked = 0;

  for (const file of files) {
    // A file that does not parse cannot yield reliable imports; the syntax gate owns that failure.
    if (file.errors.length > 0) continue;
    // Harness-written files are not the model's output.
    if (HARNESS_FILES.has(file.relative)) continue;
    checked++;
    for (const { value, start } of file.specifiers) {
      const message = policyViolation(value, allowed, resolvable);
      if (!message) continue;
      failures.push({ file: file.relative, message, ...offsetToLineColumn(file.source, start) });
    }
  }

  const passed = failures.length === 0;
  return {
    name: 'import-policy',
    passed,
    checked,
    failures,
    summary: passed
      ? `${checked} file(s) import through allowed entrypoints`
      : `${failures.length} import violation(s): ` +
        failures.map(f => `${f.file}:${f.line} ${f.message}`).join('; '),
  };
}

/**
 * Did the model change anything at all?
 *
 * A no-op must not collect partial credit. Measured: an untouched starter file scored 42.9% because
 * it satisfies `exists` (the file is there — it ships in the sandbox) and every `notMatches`
 * (an empty file contains none of the forbidden things). So doing nothing collected 3 of 7 checks.
 *
 * The deliverable always ships in the sandbox, so "this is still exactly the starter" is a
 * deterministic prerequisite like "does it parse" — not a scored dimension.
 */
function modifiedGateFor(sandboxRoot: string, starter: Record<string, string>): GateResult {
  const declared = Object.entries(starter);
  const untouched: string[] = [];
  let changed = false;

  for (const [relative, starterContent] of declared) {
    let actual: string | undefined;
    try {
      actual = fs.readFileSync(path.join(sandboxRoot, relative), 'utf-8');
    } catch {
      actual = undefined; // deleting the file is a change (the `exists` check catches it separately)
    }
    if (actual === undefined || actual !== starterContent) changed = true;
    else untouched.push(relative);
  }

  const passed = changed || declared.length === 0;
  return {
    name: 'modified',
    passed,
    checked: declared.length,
    failures: passed
      ? []
      : declared.map(([relative]) => ({
          file: relative,
          line: 1,
          column: 1,
          message: 'still byte-identical to the starter file: the scenario was not attempted',
        })),
    summary: passed
      ? `${declared.length - untouched.length} of ${declared.length} starter file(s) changed`
      : `no starter file was modified (${untouched.join(', ')})`,
  };
}

/** Run every gate over a sandbox, parsing each file exactly once. */
export function runGates(
  sandboxRoot: string,
  options: {
    allowedLionUiSpecifiers?: string[];
    resolvableLionUiSpecifiers?: string[];
    starter?: Record<string, string>;
  } = {},
): GateResult[] {
  const files = parseSandbox(sandboxRoot);
  return [
    syntaxGateFor(files),
    importPolicyGateFor(
      files,
      options.allowedLionUiSpecifiers ?? [],
      options.resolvableLionUiSpecifiers ?? [],
    ),
    // Only when the caller supplies the starter: without it there is nothing to compare against.
    ...(options.starter ? [modifiedGateFor(sandboxRoot, options.starter)] : []),
  ];
}

/** The syntax gate on its own. */
export function syntaxGate(sandboxRoot: string): GateResult {
  return syntaxGateFor(parseSandbox(sandboxRoot));
}

/** The import-policy gate on its own. */
export function importPolicyGate(sandboxRoot: string): GateResult {
  return importPolicyGateFor(parseSandbox(sandboxRoot));
}
