import assert from 'node:assert/strict';
import childProcess from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import url from 'node:url';
import util from 'node:util';

const execFile = util.promisify(childProcess.execFile);
const packageRoot = new URL('../', import.meta.url);

async function withTempFixture(prefix, fn) {
  const scratchRoot = url.fileURLToPath(new URL('../../../.tmp/', import.meta.url));
  await fs.mkdir(scratchRoot, { recursive: true });
  const fixture = await fs.mkdtemp(path.join(scratchRoot, prefix));
  try {
    return await fn(fixture);
  } finally {
    await fs.rm(fixture, { recursive: true, force: true });
  }
}

test('declaration postprocessing preserves consumer fixes and is idempotent', async () => {
  await withTempFixture('declaration-postprocess-', async fixture => {
    const relative = 'components/select-rich/src/LionSelectRich';
    const declaration = path.join(fixture, `dist-types/${relative}.d.ts`);
    const script = path.join(fixture, 'scripts/postprocess-declarations.js');
    await fs.mkdir(path.dirname(declaration), { recursive: true });
    await fs.mkdir(path.dirname(script), { recursive: true });
    await fs.mkdir(path.dirname(path.join(fixture, relative)), { recursive: true });
    await fs.writeFile(path.join(fixture, `${relative}.js`), '');
    await fs.writeFile(path.join(fixture, 'package.json'), '{"type":"module"}');
    await fs.copyFile(new URL('scripts/postprocess-declarations.js', packageRoot), script);
    await fs.writeFile(
      declaration,
      [
        'export declare class LionSelectRich {',
        '    /** @private */',
        '    __state;',
        '    /**',
        '     * @protected',
        '     */',
        '    _state: string;',
        '    get _focusableNode(): HTMLElement;',
        '    /** @type {SlotsMap} */',
        '    get slots(): SlotsMap;',
        '}',
        'export type Options = {',
        '    /** @protected */',
        '    name: string;',
        '};',
      ].join('\n'),
    );
    await execFile(process.execPath, [script]);
    const normalized = await fs.readFile(declaration, 'utf8');
    assert.match(normalized, /private __state;/);
    assert.match(normalized, /protected _state: string;/);
    assert.match(normalized, /\n {4}get _focusableNode\(\)/);
    assert.doesNotMatch(normalized, /get slots\(\)/);
    assert.doesNotMatch(normalized, /protected name/);
    await execFile(process.execPath, [script]);
    assert.equal(await fs.readFile(declaration, 'utf8'), normalized);
    await fs.writeFile(declaration, 'export declare class LionSelectRich { get slots(): Other; }');
    await assert.rejects(execFile(process.execPath, [script]), /Unexpected LionSelectRich slots/);
  });
});

test('declaration postprocessing injects tag-map imports into define and component entrypoints idempotently', async () => {
  await withTempFixture('declaration-tag-map-', async fixture => {
    const script = path.join(fixture, 'scripts/postprocess-declarations.js');
    const selectRichDecl = path.join(
      fixture,
      'dist-types/components/select-rich/src/LionSelectRich.d.ts',
    );
    const defineSrc = path.join(fixture, 'exports/define/lion-radio.js');
    const defineDecl = path.join(fixture, 'dist-types/exports/define/lion-radio.d.ts');
    const componentDecl = path.join(fixture, 'dist-types/exports/radio-group.d.ts');
    const typesDecl = path.join(fixture, 'dist-types/components/radio-group/types/index.d.ts');

    for (const file of [script, selectRichDecl, defineSrc, defineDecl, componentDecl, typesDecl]) {
      await fs.mkdir(path.dirname(file), { recursive: true });
    }
    await fs.writeFile(path.join(fixture, 'package.json'), '{"type":"module"}');
    await fs.copyFile(new URL('scripts/postprocess-declarations.js', packageRoot), script);
    await fs.writeFile(selectRichDecl, 'export declare class LionSelectRich {}\n');
    await fs.writeFile(
      defineSrc,
      "import { LionRadio } from '../radio-group.js';\ncustomElements.define('lion-radio', LionRadio);\n",
    );
    await fs.writeFile(defineDecl, 'export {};\n//# sourceMappingURL=lion-radio.d.ts.map\n');
    await fs.writeFile(
      componentDecl,
      "export { LionRadio } from '../components/radio-group/src/LionRadio.js';\n//# sourceMappingURL=radio-group.d.ts.map\n",
    );
    await fs.writeFile(typesDecl, 'export {};\n');

    await execFile(process.execPath, [script]);
    const defineOut = await fs.readFile(defineDecl, 'utf8');
    const componentOut = await fs.readFile(componentDecl, 'utf8');
    assert.match(defineOut, /import '\.\.\/\.\.\/components\/radio-group\/types\/index\.js';/);
    assert.match(componentOut, /import '\.\.\/components\/radio-group\/types\/index\.js';/);
    assert.ok(
      defineOut.indexOf("import '../../components/radio-group/types/index.js';") <
        defineOut.indexOf('//# sourceMappingURL='),
    );
    assert.ok(
      componentOut.indexOf("import '../components/radio-group/types/index.js';") <
        componentOut.indexOf('//# sourceMappingURL='),
    );

    await execFile(process.execPath, [script]);
    assert.equal(await fs.readFile(defineDecl, 'utf8'), defineOut);
    assert.equal(await fs.readFile(componentDecl, 'utf8'), componentOut);
  });
});

test('package exports types/* cleanly and generate-lion-exports handles it without runtime errors', async () => {
  const pkgJson = JSON.parse(await fs.readFile(new URL('package.json', packageRoot), 'utf8'));
  assert.deepEqual(pkgJson.exports['./types/*'], {
    types: './dist-types/exports/types/*',
  });

  await assert.rejects(
    import('@lion/ui/types/radio-group.js'),
    /** @param {{ code?: string }} err */ err => err?.code === 'ERR_PACKAGE_PATH_NOT_EXPORTED',
  );

  await withTempFixture('lion-exports-types-', async fixture => {
    for (const item of ['package.json', 'exports', 'components', 'scripts', 'generated']) {
      await fs.cp(url.fileURLToPath(new URL(item, packageRoot)), path.join(fixture, item), {
        recursive: true,
      });
    }
    await execFile(process.execPath, [path.join(fixture, 'scripts/generate-lion-exports.js')], {
      cwd: fixture,
      env: { ...process.env, PACKAGE_DIR: fixture },
    });
    const expandedRadio = await fs.readFile(path.join(fixture, 'define/lion-radio.js'), 'utf8');
    assert.match(expandedRadio, /customElements\.define\('lion-radio'/);
  });
});
