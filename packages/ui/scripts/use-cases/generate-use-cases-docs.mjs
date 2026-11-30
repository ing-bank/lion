#!/usr/bin/env node
/**
 * Generates `docs/components/<component>/use-cases.md` from the machine file the collector writes
 * (`packages/ui/components/<component>/use-cases.json`) plus the authored page source
 * (`packages/ui/components/<component>/docs/use-cases.template.md`).
 *
 * The page is a generated file: never edit it by hand. The two inputs are where editing happens -
 * annotate tests with `@useCase` to add or change the generated sections, edit the template for the
 * narrative. The template places the generated sections with the marker
 * `<!-- @use-cases:generated -->`; without the marker they are appended at the end.
 *
 * Drift gate: regenerate, then `git diff --exit-code` on the generated paths - the repository's usual
 * idiom. The exact pathspecs live in the root `use-cases:check` script.
 *
 * Usage: node ./scripts/use-cases/generate-use-cases-docs.mjs [--root <repoRoot>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { defaultRepoRoot } from './collect-use-cases.mjs';

/** Where the template says the generated sections belong. */
export const MARKER = '<!-- @use-cases:generated -->';

const GENERATED_MARKER = 'Generated file - do not edit by hand';

/**
 * @param {string} templatePath repo-relative
 * @param {string} manifestPath repo-relative
 */
function headerComment(templatePath, manifestPath) {
  return `<!--
${GENERATED_MARKER}.
Source: ${templatePath} (narrative) and ${manifestPath} (@useCase annotations in the unit tests).
Regenerate: npm run use-cases:generate
-->

`;
}

/**
 * @param {string} template
 * @param {string} templatePath only used in error messages
 * @returns {{ frontmatter: string, body: string }}
 */
function splitFrontmatter(template, templatePath) {
  const match = template.match(/^---\n[\s\S]*?\n---\n/);
  if (!match) {
    throw new Error(
      `${templatePath}: the template must start with the page frontmatter (--- ... ---)`,
    );
  }
  return { frontmatter: match[0], body: template.slice(match[0].length) };
}

/**
 * @param {{ title: string, description?: string, tests: {source: string, describe: string, name: string, line: number}[] }[]} useCases
 */
function renderSections(useCases) {
  return useCases
    .map(useCase => {
      const sources = [...new Set(useCase.tests.map(t => t.source))];
      const lines = [`## ${useCase.title}`, ''];
      if (useCase.description) lines.push(useCase.description, '');
      const noun = useCase.tests.length === 1 ? 'Unit test' : 'Unit tests';
      lines.push(
        `${noun} asserting this use case, in ${sources.map(s => `\`${s}\``).join(', ')}:`,
        '',
      );
      useCase.tests.forEach(test => lines.push(`- \`${test.name}\``));
      return lines.join('\n');
    })
    .join('\n\n');
}

/**
 * @param {{ template: string, manifest: object, templatePath: string, manifestPath: string }} options
 */
export function renderPage({ template, manifest, templatePath, manifestPath }) {
  const { frontmatter, body } = splitFrontmatter(template, templatePath);
  const sections = renderSections(manifest.useCases);
  const withSections = body.includes(MARKER)
    ? body.replace(MARKER, sections)
    : `${body.trimEnd()}\n\n${sections}\n`;
  const page = `${frontmatter}\n${headerComment(templatePath, manifestPath)}${withSections}`;
  return `${page.replace(/\n{3,}/g, '\n\n').trimEnd()}\n`;
}

/**
 * Generates the page of every component that has a machine file, and fails loudly on the two states
 * that would silently rot: a machine file without a template, and a generated page whose machine file
 * disappeared.
 *
 * @param {string} repoRoot
 * @returns {{ written: string[] }}
 */
export function generateAll(repoRoot = defaultRepoRoot) {
  const componentsDir = path.join(repoRoot, 'packages/ui/components');
  const docsDir = path.join(repoRoot, 'docs/components');
  const components = fs
    .readdirSync(componentsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !entry.name.startsWith('_'))
    .map(entry => entry.name)
    .sort();

  const written = [];
  const componentsWithManifest = new Set();
  components.forEach(component => {
    const componentDir = path.join(componentsDir, component);
    const manifestFile = path.join(componentDir, 'use-cases.json');
    if (!fs.existsSync(manifestFile)) return;
    componentsWithManifest.add(component);
    const templateFile = path.join(componentDir, 'docs/use-cases.template.md');
    const templatePath = path.relative(repoRoot, templateFile).split(path.sep).join('/');
    const manifestPath = path.relative(repoRoot, manifestFile).split(path.sep).join('/');
    if (!fs.existsSync(templateFile)) {
      throw new Error(
        `${manifestPath} exists, so ${component} has annotated tests, but ${templatePath} does not.` +
          ` Add the template (narrative + the ${MARKER} marker) to generate the page.`,
      );
    }
    const page = renderPage({
      template: fs.readFileSync(templateFile, 'utf8'),
      manifest: JSON.parse(fs.readFileSync(manifestFile, 'utf8')),
      templatePath,
      manifestPath,
    });
    const pageFile = path.join(docsDir, component, 'use-cases.md');
    fs.mkdirSync(path.dirname(pageFile), { recursive: true });
    fs.writeFileSync(pageFile, page);
    written.push(path.relative(repoRoot, pageFile).split(path.sep).join('/'));
  });

  if (fs.existsSync(docsDir)) {
    const stale = fs
      .readdirSync(docsDir, { withFileTypes: true })
      .filter(entry => entry.isDirectory())
      .map(entry => entry.name)
      .filter(component => !componentsWithManifest.has(component))
      .filter(component => {
        const page = path.join(docsDir, component, 'use-cases.md');
        return fs.existsSync(page) && fs.readFileSync(page, 'utf8').includes(GENERATED_MARKER);
      });
    stale.forEach(component => {
      throw new Error(
        `docs/components/${component}/use-cases.md is generated, but packages/ui/components/${component}/use-cases.json` +
          ` is gone (no test carries @useCase anymore). Restore the annotations, or delete the page and its template.`,
      );
    });
  }
  return { written };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const rootFlag = process.argv.indexOf('--root');
  const root = rootFlag === -1 ? defaultRepoRoot : path.resolve(process.argv[rootFlag + 1]);
  const { written } = generateAll(root);
  written.forEach(file => console.log(`generated ${file}`));
  if (!written.length) console.log('generated nothing: no component has a use-cases.json yet');
}
