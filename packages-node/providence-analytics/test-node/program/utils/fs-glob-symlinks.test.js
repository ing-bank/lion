import { strict as assert } from 'node:assert';
import { mkdtemp, mkdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fsGlob } from '#utils/fs-glob.js';

describe('fsGlob symlink traversal', () => {
  it('only follows symlinked directories in globstar when explicitly enabled and supported', async () => {
    const root = await mkdtemp(path.join(tmpdir(), 'providence-glob-'));
    try {
      await mkdir(path.join(root, 'target'));
      await writeFile(path.join(root, 'target', 'a.js'), '');
      await symlink(path.join(root, 'target'), path.join(root, 'link'), 'junction');

      assert.deepEqual(await fsGlob('**/*.js', { cwd: root }), ['target/a.js']);
      assert.deepEqual(await fsGlob('**/*.js', { cwd: root, followSymlinks: false }), [
        'target/a.js',
      ]);

      const [major, minor] = process.versions.node.split('.').map(Number);
      if ((major === 24 && minor >= 16) || (major === 26 && minor >= 1) || major >= 27) {
        assert.deepEqual(await fsGlob('**/*.js', { cwd: root, followSymlinks: true }), [
          'link/a.js',
          'target/a.js',
        ]);
        assert.deepEqual(
          await fsGlob(['**/*.js', '!link/**'], { cwd: root, followSymlinks: true }),
          ['target/a.js'],
        );
      } else {
        await assert.rejects(
          fsGlob('**/*.js', { cwd: root, followSymlinks: true }),
          /followSymlinks requires Node\.js/,
        );
        await assert.rejects(
          fsGlob('link/a.js', { cwd: root, followSymlinks: true }),
          /followSymlinks requires Node\.js/,
        );
      }
    } finally {
      await rm(root, { recursive: true, force: true });
    }
  });
});
