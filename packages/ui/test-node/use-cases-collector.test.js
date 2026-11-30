import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import {
  analyzeSource,
  collectComponent,
  defaultRepoRoot,
} from '../scripts/use-cases/collect-use-cases.mjs';
import { renderPage, MARKER } from '../scripts/use-cases/generate-use-cases-docs.mjs';

const runners = `
  /**
   * Prose for the section.
   *
   * @useCase "MatchesOption validation"
   */
  describe('MatchesOption validation', () => {
    it('is enabled when an invalid value is set', async () => {
      const el = await fixture(html\`<lion-combobox>empty</lion-combobox>\`);
      expect(el).to.exist;
    });
    it('is not enabled when empty is set', async () => {});
  });
`;

test('a tag on a describe documents every test inside it, as one use case', () => {
  const [useCase] = analyzeSource(runners, 'test/validators.test.js');
  assert.equal(useCase.title, 'MatchesOption validation');
  assert.equal(useCase.description, 'Prose for the section.');
  assert.deepEqual(
    useCase.tests.map(t => [t.describe, t.name]),
    [
      ['MatchesOption validation', 'is enabled when an invalid value is set'],
      ['MatchesOption validation', 'is not enabled when empty is set'],
    ],
  );
  assert.equal(useCase.tests[0].source, 'test/validators.test.js');
  assert.ok(useCase.tests[0].line > 1, 'tests carry the line they are declared on');
});

test('a tag on an it wins for that test, the describe tag still covers its siblings', () => {
  const source = `
    /** @useCase "Describe title" */
    describe('group', () => {
      /** @useCase "Own title" */
      it('first', () => {});
      it('second', () => {});
    });
  `;
  const useCases = analyzeSource(source, 'a.test.js');
  assert.deepEqual(
    useCases.map(useCase => [useCase.title, useCase.tests.map(t => t.name)]),
    [
      ['Own title', ['first']],
      ['Describe title', ['second']],
    ],
  );
});

test('unannotated tests stay invisible', () => {
  assert.deepEqual(analyzeSource(`describe('x', () => { it('y', () => {}); });`, 'a.test.js'), []);
  assert.deepEqual(analyzeSource('', 'a.test.js'), []);
});

test('a malformed tag fails the run instead of silently documenting nothing', () => {
  assert.throws(
    () =>
      analyzeSource(
        `/** @useCase Disabled option */\ndescribe('x', () => { it('y', () => {}); });`,
        'a.test.js',
      ),
    /quoted title/,
  );
});

test('a tag that covers no test fails the run', () => {
  const source = `
    /** @useCase "Nothing" */
    describe('group', () => {
      /** @useCase "Something" */
      it('only', () => {});
    });
  `;
  assert.throws(() => analyzeSource(source, 'a.test.js'), /not carried by any test/);
});

test('nested describes and template literal braces do not confuse the scope', () => {
  const source = `
    /** @useCase "Nested" */
    describe('outer', () => {
      describe('inner', () => {
        it('asserts', async () => {
          const el = await fixture(html\`<div>\${'{'}</div>\`);
          expect(el).to.exist;
        });
      });
    });
  `;
  const [useCase] = analyzeSource(source, 'a.test.js');
  assert.equal(useCase.tests.length, 1);
  assert.equal(useCase.tests[0].describe, 'outer > inner');
});

test('skipped describes and skipped tests document nothing', () => {
  const source = `
    /** @useCase "Skipped" */
    describe.skip('group', () => {
      it('y', () => {});
    });
    /** @useCase "Also skipped" */
    it.skip('z', () => {});
  `;
  assert.deepEqual(analyzeSource(source, 'a.test.js'), []);
});

test('the same title on several tests merges into one use case', () => {
  const source = `
    /** @useCase "Shared" */
    it('first', () => {});
    /** @useCase "Shared" */
    it('second', () => {});
  `;
  const useCases = analyzeSource(source, 'a.test.js');
  assert.equal(useCases.length, 1);
  assert.deepEqual(
    useCases[0].tests.map(t => t.name),
    ['first', 'second'],
  );
});

test('renderPage puts the generated sections at the marker and keeps the narrative', () => {
  const template = `---\ntitle: 'Use Cases'\n---\n\n# Use Cases\n\nIntro.\n\n${MARKER}\n\n## Later\n`;
  const page = renderPage({
    template,
    manifest: {
      useCases: [
        {
          title: 'MatchesOption validation',
          description: 'Prose.',
          tests: [{ source: 'a/b.test.js', describe: 'd', name: 'asserts', line: 1 }],
        },
      ],
    },
    templatePath: 'packages/ui/components/x/docs/use-cases.template.md',
    manifestPath: 'packages/ui/components/x/use-cases.json',
  });
  assert.match(
    page,
    /^---\ntitle: 'Use Cases'\n---\n\n<!--\nGenerated file - do not edit by hand\./,
  );
  assert.ok(page.includes('Unit test asserting this use case, in `a/b.test.js`:'));
  assert.ok(page.includes('- `asserts`'));
  assert.ok(!page.includes(MARKER), 'the marker itself is not left in the page');
  assert.ok(page.indexOf('## MatchesOption validation') < page.indexOf('## Later'));
  assert.ok(page.includes('Intro.'), 'the narrative survives');
});

test('renderPage appends the generated sections when the template has no marker', () => {
  const page = renderPage({
    template: `---\ntitle: 'Use Cases'\n---\n\n# Use Cases\n`,
    manifest: {
      useCases: [{ title: 'T', tests: [{ source: 'a.js', describe: '', name: 'n', line: 1 }] }],
    },
    templatePath: 'x/use-cases.template.md',
    manifestPath: 'x/use-cases.json',
  });
  assert.ok(page.includes('## T'));
  assert.match(page, /Unit test asserting this use case/);
});

test('renderPage requires the template to carry the page frontmatter', () => {
  assert.throws(
    () =>
      renderPage({
        template: '# Use Cases\n',
        manifest: { useCases: [] },
        templatePath: 'x/use-cases.template.md',
        manifestPath: 'x/use-cases.json',
      }),
    /frontmatter/,
  );
});

test('the combobox machine file is collected from its annotated tests', () => {
  const manifest = collectComponent({
    repoRoot: defaultRepoRoot,
    component: 'combobox',
    componentDir: path.join(defaultRepoRoot, 'packages/ui/components/combobox'),
  });
  assert.ok(manifest, 'combobox has annotated tests');
  assert.equal(manifest.schemaVersion, 1);
  assert.deepEqual(
    manifest.useCases.map(useCase => useCase.title),
    ['MatchesOption validation'],
  );
  assert.deepEqual(
    manifest.useCases[0].tests.map(t => t.name),
    ['is enabled when an invalid value is set', 'is not enabled when empty is set'],
  );
});
