/**
 * The CLI's task names: `propose-doc-improvements` is the primary name of the attribution task, and
 * `improve` is kept as an alias that still works and prints a note pointing at the new name.
 *
 * These run the real CLI with `--list` (which returns before any model is needed), so they exercise the
 * dispatch and the parsing without spending tokens.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { defaultRepoRoot } from '../src/behaviour/runner.ts';

const packageRoot = path.join(defaultRepoRoot(), 'packages-node/recursive-skill-improvement');

function cli(...args: string[]) {
  return spawnSync(process.execPath, ['src/cli.ts', ...args], { cwd: packageRoot, encoding: 'utf8' });
}

test('the CLI: --help lists propose-doc-improvements in the task table, in the same style as the others', () => {
  const result = cli('--help');
  assert.equal(result.status, 0, result.stderr);
  // Name column is 26 wide, so the description starts at column 28 for every task.
  assert.match(result.stdout, /^ {2}propose-doc-improvements {2}The failing set, attributed/m);
  assert.match(result.stdout, /^ {2}eval {22}The atom/m);
  assert.match(result.stdout, /^ {2}sweep {21}The whole round/m);
  // The task is the primary name now, so the old name is not a row of its own.
  assert.doesNotMatch(result.stdout, /^ {2}improve {2,}/m);
  assert.match(result.stdout, /`improve` is the old name of `propose-doc-improvements`/);
});

test('the CLI: propose-doc-improvements is accepted as a task, with no alias note', () => {
  const result = cli('propose-doc-improvements', '--list');
  assert.equal(result.status, 0, result.stderr);
  assert.doesNotMatch(result.stderr, /is an alias of/);
});

test('the CLI: improve still works as an alias, prints the note, and lists the same scenarios', () => {
  const byName = cli('propose-doc-improvements', '--list');
  const byAlias = cli('improve', '--list');
  assert.equal(byAlias.status, 0, byAlias.stderr);
  assert.equal(byAlias.stdout, byName.stdout);
  assert.match(
    byAlias.stderr,
    /note: improve is an alias of propose-doc-improvements; prefer the new name\./,
  );
});

test('the CLI: an unknown task names the known tasks, including the new name', () => {
  const result = cli('bogus', '--list');
  assert.equal(result.status, 1);
  assert.match(
    result.stderr,
    /Unknown task "bogus"\. Known tasks: eval, sweep, propose-doc-improvements, report, scenarios\./,
  );
});
