/**
 * QA gate: a consumer must be able to compile the *published* declarations of `@lion/ui` with
 * `skipLibCheck: false`.
 *
 * The flag is where declaration defects hide: with `skipLibCheck: true` (the default in most
 * setups) the compiler never reads our `.d.ts` files, so a member that lost its `private` /
 * `protected` modifier, a missing export or a class type that cannot be named only shows up for
 * the consumer. This script compiles every entry point of the `exports` map as a consumer would:
 *
 *  - the package under test is *copied* into a temp fixture (not symlinked: symlinking makes the
 *    consumer see the source-tree module identity and hides resolution problems),
 *  - the fixture's other dependencies are linked from the repo's `node_modules`,
 *  - the fixture is type-checked with `skipLibCheck: false` and `moduleResolution: nodenext`.
 *
 * It runs as the last step of the `types` wireit task (`packages/ui/package.json`), so
 * `npm run lint` -> `lint:types` -> `npm run types` covers it in CI. Run it directly with
 * `npm run types-check-consumer --workspace @lion/ui` after a build. The extension fixture also
 * runs on TypeScript 4.7.4: importing declarations alone does not exercise subclass overrides.
 */
import fs from 'fs';
import os from 'os';
import path from 'path';
import childProcess from 'child_process';
import util from 'util';
import module from 'module';
import { fileURLToPath } from 'url';

const pkgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(pkgDir, '..', '..');
const rootModules = path.join(repoRoot, 'node_modules');
const exportsDir = path.join(pkgDir, 'exports');
const distTypesDir = path.join(pkgDir, 'dist-types');
const pkgJson = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8'));
const execFile = util.promisify(childProcess.execFile);
const legacyTsc = module
  .createRequire(path.join(repoRoot, 'test/typescript-legacy/package.json'))
  .resolve('typescript/bin/tsc');

if (!fs.existsSync(distTypesDir)) {
  console.error(
    `[consumer-types] no ${path.relative(repoRoot, distTypesDir)} yet - build the declarations first (npm run types)`,
  );
  process.exit(1);
}

/** Every `*.js` under `exports/` is reachable through the `"./*"` exports pattern. */
function walk(dir, base = dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(abs, base);
    return [path.relative(base, abs)];
  });
}

const specifiers = walk(exportsDir)
  .filter(file => file.endsWith('.js'))
  .map(file => `@lion/ui/${file.split(path.sep).join('/')}`)
  .sort();

/** module shape of the exports map still has to be a wildcard we understand */
const wildcard = pkgJson.exports?.['./*'];
if (!wildcard || !/^\.\/dist-types\/exports\/\*$/.test(wildcard.types || '')) {
  console.error(
    `[consumer-types] unexpected exports map - this gate assumes "./*" -> "./dist-types/exports/*"`,
  );
  process.exit(1);
}

/**
 * Verify per-entrypoint `HTMLElementTagNameMap` reachability in isolated TypeScript Programs
 * (sharing one Program merges `declare global` across files and masks gaps).
 * @param {{ fixture: string, tsc: string }} opts
 */
async function checkIsolatedTagMaps({ fixture, tsc }) {
  const defineDir = path.join(exportsDir, 'define');
  /** @type {Map<string, Array<{ tag: string, className: string }>>} */
  const componentTags = new Map();
  /** @type {Array<{ id: string, code: string }>} */
  const isolatedChecks = [];

  const typeHelpers = [
    'type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;',
    'type Assert<T extends true> = T;',
  ].join('\n');

  for (const file of fs
    .readdirSync(defineDir)
    .filter(f => f.endsWith('.js'))
    .sort()) {
    const source = fs.readFileSync(path.join(defineDir, file), 'utf8');
    const match = source.match(
      /import\s+\{\s*(\w+)\s*\}\s+from\s+'\.\.\/([^']+)';\s+customElements\.define\('([^']+)',\s*(\w+)\)/,
    );
    if (!match || match[1] !== match[4]) {
      throw new Error(`[consumer-types] unexpected define entrypoint shape: define/${file}`);
    }
    const [, className, pkgRelPath, tag] = match;
    const pkgSpec = `@lion/ui/${pkgRelPath}`;
    if (!componentTags.has(pkgSpec)) componentTags.set(pkgSpec, []);
    componentTags.get(pkgSpec).push({ tag, className });

    isolatedChecks.push({
      id: `define/${file}`,
      code: [
        `import '@lion/ui/define/${file}';`,
        typeHelpers,
        `type HasTag = Assert<'${tag}' extends keyof HTMLElementTagNameMap ? true : false>;`,
        `const queried = document.querySelector('${tag}');`,
        `const created = document.createElement('${tag}');`,
        `type QueriedIsSubclass = Assert<null extends typeof queried ? NonNullable<typeof queried> extends HTMLElement ? (HTMLElement extends NonNullable<typeof queried> ? false : true) : false : false>;`,
        `type CreatedIsSubclass = Assert<typeof created extends HTMLElement ? (HTMLElement extends typeof created ? false : true) : false>;`,
        `void queried; void created;`,
      ].join('\n'),
    });
  }

  for (const [pkgSpec, entries] of [...componentTags.entries()].sort((a, b) =>
    a[0].localeCompare(b[0]),
  )) {
    const imports = entries.map(e => e.className).join(', ');
    const assertions = entries.flatMap(({ tag, className }, index) => [
      `const q${index} = document.querySelector('${tag}');`,
      `const c${index} = document.createElement('${tag}');`,
      `type CheckQ${index} = Assert<Equal<typeof q${index}, ${className} | null>>;`,
      `type CheckC${index} = Assert<Equal<typeof c${index}, ${className}>>;`,
      `void q${index}; void c${index};`,
    ]);
    isolatedChecks.push({
      id: pkgSpec,
      code: [`import { ${imports} } from '${pkgSpec}';`, typeHelpers, ...assertions].join('\n'),
    });
  }

  const typeExportImports = fs
    .readdirSync(path.join(exportsDir, 'types'))
    .filter(f => f.endsWith('.ts') && f !== 'custom-elements.ts')
    .sort()
    .map(
      (f, idx) =>
        `import type * as T${idx} from '@lion/ui/types/${f.replace(/\.ts$/, '.js')}';\ntype _CheckT${idx} = keyof typeof T${idx};`,
    );
  isolatedChecks.push({
    id: '@lion/ui/types/*',
    code: [
      `import type * as CustomElements from '@lion/ui/types/custom-elements.js';`,
      `type _CheckCustomElements = keyof typeof CustomElements;`,
      ...typeExportImports,
      typeHelpers,
      `type HasMenu = Assert<'lion-menu' extends keyof HTMLElementTagNameMap ? true : false>;`,
      `type HasRadio = Assert<'lion-radio' extends keyof HTMLElementTagNameMap ? true : false>;`,
      `type HasIcon = Assert<'lion-icon' extends keyof HTMLElementTagNameMap ? true : false>;`,
    ].join('\n'),
  });

  const isolatedDir = path.join(fixture, 'isolated');
  fs.mkdirSync(isolatedDir, { recursive: true });
  const runIsolated = async (check, compilerBin) => {
    const safeName = check.id.replace(/[^a-zA-Z0-9_-]/g, '_');
    const entryFile = path.join(isolatedDir, `${safeName}.ts`);
    const tsconfigFile = path.join(isolatedDir, `tsconfig.${safeName}.json`);
    fs.writeFileSync(entryFile, `${check.code}\n`);
    fs.writeFileSync(
      tsconfigFile,
      `${JSON.stringify({
        extends: '../tsconfig.json',
        include: [`${safeName}.ts`],
      })}\n`,
    );
    try {
      await execFile(process.execPath, [compilerBin, '-p', tsconfigFile]);
    } catch (err) {
      throw Object.assign(
        new Error(
          `[consumer-types] isolated tag-map check failed for ${check.id}:\n${err.stdout || err.stderr || err.message}`,
        ),
        { code: err.code },
      );
    }
  };

  console.log(
    `[consumer-types] checking ${isolatedChecks.length} isolated entry points for HTMLElementTagNameMap propagation`,
  );
  const concurrency = 8;
  for (let i = 0; i < isolatedChecks.length; i += concurrency) {
    // eslint-disable-next-line no-await-in-loop
    await Promise.all(isolatedChecks.slice(i, i + concurrency).map(c => runIsolated(c, tsc)));
  }

  // Also verify representative define/ and component entry points under TypeScript 4.7.4
  const legacySampleIds = new Set([
    'define/lion-radio.js',
    '@lion/ui/radio-group.js',
    '@lion/ui/menu.js',
  ]);
  await Promise.all(
    isolatedChecks
      .filter(c => legacySampleIds.has(c.id))
      .map(c => runIsolated({ ...c, id: `${c.id}-ts4` }, legacyTsc)),
  );
}

const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'lion-consumer-types-'));
try {
  const fixtureModules = path.join(fixture, 'node_modules');
  fs.mkdirSync(path.join(fixtureModules, '@lion'), { recursive: true });

  // copy the package under test: package.json + the emitted declarations + the entry points
  const copyRecursive = (from, to) => {
    fs.mkdirSync(to, { recursive: true });
    for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
      if (entry.name !== 'node_modules' && entry.name !== '.wireit') {
        const src = path.join(from, entry.name);
        const dst = path.join(to, entry.name);
        if (entry.isDirectory()) copyRecursive(src, dst);
        else fs.copyFileSync(src, dst);
      }
    }
  };
  copyRecursive(pkgDir, path.join(fixtureModules, '@lion', 'ui'));

  // every dependency the declarations import, resolved the way the consumer resolves it
  const link = (name, target) => {
    const dst = path.join(fixtureModules, name);
    if (fs.existsSync(dst)) return;
    fs.symlinkSync(target, dst, 'dir');
  };
  for (const entry of fs.readdirSync(rootModules, { withFileTypes: true })) {
    const abs = path.join(rootModules, entry.name);
    if (entry.name === '.bin' || entry.name === '@lion') {
      // nothing to link: the bin shims and the package under test
    } else if (entry.name.startsWith('@')) {
      fs.mkdirSync(path.join(fixtureModules, entry.name), { recursive: true });
      for (const scoped of fs.readdirSync(abs)) {
        link(`${entry.name}/${scoped}`, path.join(abs, scoped));
      }
    } else if (entry.isDirectory() || entry.isSymbolicLink()) {
      link(entry.name, abs);
    }
  }

  fs.writeFileSync(
    path.join(fixture, 'index.ts'),
    `${specifiers.map(spec => `import '${spec}';`).join('\n')}\n`,
  );
  for (const name of ['consumer-extensions.ts', 'consumer-mixins.js', 'consumer-mixins-types.ts']) {
    fs.copyFileSync(path.join(pkgDir, 'scripts/fixtures', name), path.join(fixture, name));
  }
  fs.writeFileSync(path.join(fixture, 'package.json'), '{"type":"module"}\n');
  fs.writeFileSync(
    path.join(fixture, 'tsconfig.json'),
    `${JSON.stringify(
      {
        compilerOptions: {
          target: 'ESNext',
          module: 'NodeNext',
          moduleResolution: 'NodeNext',
          lib: ['es2022', 'dom'],
          strict: true,
          noEmit: true,
          skipLibCheck: false,
          allowJs: true,
          checkJs: true,
          types: [],
        },
        include: ['index.ts', 'consumer-extensions.ts'],
      },
      null,
      2,
    )}\n`,
  );

  const tsc = path.join(rootModules, 'typescript', 'bin', 'tsc');
  console.log(
    `[consumer-types] compiling ${specifiers.length} entry points with skipLibCheck: false`,
  );
  const modern = await execFile(process.execPath, [tsc, '-p', fixture]);
  if (modern.stdout) process.stdout.write(modern.stdout);
  fs.writeFileSync(
    path.join(fixture, 'tsconfig-extensions.json'),
    `${JSON.stringify({
      extends: './tsconfig.json',
      include: ['consumer-extensions.ts'],
    })}\n`,
  );
  console.log('[consumer-types] checking subclass extensions with TypeScript 4.7.4');
  const legacy = await execFile(process.execPath, [
    legacyTsc,
    '-p',
    path.join(fixture, 'tsconfig-extensions.json'),
  ]);
  if (legacy.stdout) process.stdout.write(legacy.stdout);

  await checkIsolatedTagMaps({ fixture, tsc });

  console.log(
    '[consumer-types] 0 errors - entry points, subclass extensions, and tag maps are consumer-clean',
  );
} catch (error) {
  if (error.stdout) process.stderr.write(error.stdout);
  if (error.stderr) process.stderr.write(error.stderr);
  if (!error.stdout && !error.stderr && error.message) process.stderr.write(`${error.message}\n`);
  console.error(
    `[consumer-types] a consumer with \`skipLibCheck: false\` cannot compile these declarations (${error.code ?? 1})`,
  );
  process.exitCode = 1;
} finally {
  fs.rmSync(fixture, { recursive: true, force: true });
}
