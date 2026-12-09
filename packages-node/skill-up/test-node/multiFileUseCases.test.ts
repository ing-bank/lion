/**
 * A use case whose docs lay the example out over several modules may create the modules its deliverable imports,
 * and only those. Measured: icon--icon-sets and localize--usage-for-component-developers failed 2 of 3 samples each
 * because the sample imported the module the docs show (`./assets/iconset-bugs.js`, `./translations/${locale}.js`)
 * and the run did not let it create one.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { evaluateCheck } from '../src/scoring/qualityScore.ts';
import { importedSandboxFiles } from '../src/scoring/gates.ts';
import { MULTI_FILE_USE_CASES } from '../src/scenarios/useCases.ts';
import { loadLionUiScenarios } from '../src/scenarios/index.ts';
import { defaultRepoRoot } from '../src/behaviour/runner.ts';

function sandbox(files: Record<string, string>): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-up-multi-file-'));
  for (const [file, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), content);
  }
  return root;
}

const DELIVERABLE = [
  "import { helper } from './lib/helper.js';",
  'const load = locale => import(`./translations/${locale}.js`);',
  "const icons = () => import('./assets/iconset-bugs.js');",
  'export class MyElem { run() { return [helper, load, icons]; } }',
  '',
].join('\n');

const FILES = {
  'src/my-elem.js': DELIVERABLE,
  'src/lib/helper.js': "export { deep } from './deep.js';\nexport const helper = 1;\n",
  'src/lib/deep.js': 'export const deep = 1;\n',
  'src/translations/en-GB.js': 'export default { greeting: "Hello" };\n',
  'src/translations/nl-NL.js': 'export default { greeting: "Hallo" };\n',
  'src/assets/iconset-bugs.js': 'export const bug01 = 1;\n',
  'src/stray.js': 'export const unused = 1;\n',
  'src/translations/nested/en.js': 'export default {};\n',
};

test('the import graph follows static, literal dynamic and template-literal dynamic imports, transitively', () => {
  const root = sandbox(FILES);
  const candidates = Object.keys(FILES).filter(file => file !== 'src/my-elem.js');
  assert.deepEqual(importedSandboxFiles(root, 'src/my-elem.js', candidates).sort(), [
    'src/assets/iconset-bugs.js',
    'src/lib/deep.js',
    'src/lib/helper.js',
    'src/translations/en-GB.js',
    'src/translations/nl-NL.js',
  ]);
});

test('with allowImportedModules, noExtraFiles accepts the imported modules and still fails a file nothing imports', () => {
  const root = sandbox(FILES);
  const allowing = evaluateCheck(root, { type: 'noExtraFiles', file: 'src/my-elem.js', allowImportedModules: true });
  assert.equal(allowing.passed, false);
  assert.match(allowing.description, /src\/stray\.js/);
  assert.match(allowing.description, /src\/translations\/nested\/en\.js/, 'a template part matches one segment only');
  assert.doesNotMatch(allowing.description, /helper|deep|en-GB|nl-NL|iconset/);

  const { ['src/stray.js']: _stray, ['src/translations/nested/en.js']: _nested, ...clean } = FILES;
  assert.equal(
    evaluateCheck(sandbox(clean), { type: 'noExtraFiles', file: 'src/my-elem.js', allowImportedModules: true }).passed,
    true,
  );
  assert.equal(
    evaluateCheck(sandbox(clean), { type: 'noExtraFiles', file: 'src/my-elem.js' }).passed,
    false,
    'without the flag every other file is still extra',
  );
});

test('every multi-file use case names a derived scenario, and only those get the relaxed prompt and check', () => {
  const scenarios = loadLionUiScenarios({ repoRoot: defaultRepoRoot() });
  const names = new Set(scenarios.map(scenario => scenario.name));
  for (const name of Object.keys(MULTI_FILE_USE_CASES)) {
    assert.ok(names.has(name), `${name} is not a derived scenario`);
  }
  for (const scenario of scenarios.filter(one => one.name.startsWith('use-case/'))) {
    const multi = Object.hasOwn(MULTI_FILE_USE_CASES, scenario.name);
    const extra = scenario.checks?.find(check => check.type === 'noExtraFiles');
    assert.equal(extra?.allowImportedModules === true, multi, `${scenario.name}: the check`);
    assert.equal(/Create that file only/.test(scenario.prompt), !multi, `${scenario.name}: the prompt`);
  }
});
