import path from 'path';
import url from 'url';
import fs from 'fs';
import os from 'os';
import { expect } from 'chai';
import { parse } from 'acorn';
import unified from 'unified';
import remarkParse from 'remark-parse';
import vfile from 'vfile';
import * as core from '@mdjs/core';

import * as portalMdjs from '../src/mdjs.mjs';
import { createPortalRemarkPlugins } from '../src/remark.mjs';
import { remarkExtendPages } from '../src/plugins/extend-pages.mjs';
import { remarkDedupePageImports } from '../src/plugins/dedupe-page-imports.mjs';
import { remarkSeparateScriptBlocks } from '../src/plugins/separate-script-blocks.mjs';
import { remarkProcessDemos } from '../src/plugins/process-demos.mjs';
import { remarkModifiedTime } from '../src/plugins/modified-time.mjs';
import { remarkRewriteMdLinks } from '../src/plugins/rewrite-md-links.mjs';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const fixturesRoot = path.join(__dirname, 'fixtures');
const pagePath = path.join(fixturesRoot, 'components', 'demo', 'per-section.md');

/**
 * Runs one page through the given plugins and returns the vfile, which carries the setup code
 * mdjs collected (`data.setupJsCode`).
 * @param {Array<Function | [Function, object]>} plugins
 * @param {string} filePath
 */
async function runPage(plugins, filePath = pagePath) {
  const processor = unified().use(remarkParse);
  plugins.forEach(plugin =>
    Array.isArray(plugin) ? processor.use(...plugin) : processor.use(plugin),
  );
  const file = vfile({ path: filePath, contents: fs.readFileSync(filePath, 'utf8') });
  // run, not process: the pipeline only transforms the tree, there is no compiler to stringify with
  const tree = processor.parse(file);
  await processor.run(tree, file);
  return file;
}

/**
 * @param {string} code
 * @returns {string|null} the SyntaxError message, or null when the module parses
 */
function moduleSyntaxError(code) {
  try {
    parse(code, { ecmaVersion: 'latest', sourceType: 'module' });
    return null;
  } catch (err) {
    return err.message;
  }
}

describe('@lion/portal', () => {
  /** @type {string} */
  let portalRoot;

  beforeEach(() => {
    // The demo modules are written under <portalRoot>/src/pages, so a page run writes to a tmp dir.
    portalRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'lion-portal-test-'));
  });

  afterEach(() => {
    fs.rmSync(portalRoot, { recursive: true, force: true });
  });

  describe('mdjs', () => {
    it('re-exports everything @mdjs/core exports', () => {
      Object.keys(core).forEach(name => {
        expect(portalMdjs, name).to.have.property(name, core[name]);
      });
    });

    it('builds the simulator url for a root and for a branch preview, with or without trailing slash', () => {
      const simulatorUrl = base =>
        portalMdjs.createMdjsSetupConfig({ base }).simulationSettings.simulatorUrl;
      expect(simulatorUrl('/')).to.equal('/simulator');
      expect(simulatorUrl('/next-preview/feat-x')).to.equal('/next-preview/feat-x/simulator');
      expect(simulatorUrl('/next-preview/feat-x/')).to.equal('/next-preview/feat-x/simulator');
    });
  });

  describe('remark pipeline', () => {
    it('runs the steps in order: extend, dedupe, separate, the mdjs collectors, demos, then the page plugins', () => {
      const plugins = createPortalRemarkPlugins({
        rootDir: fixturesRoot,
        mdjsSetupConfig: portalMdjs.createMdjsSetupConfig(),
      });
      expect(plugins.map(plugin => (Array.isArray(plugin) ? plugin[0] : plugin))).to.deep.equal([
        remarkExtendPages,
        remarkDedupePageImports,
        remarkSeparateScriptBlocks,
        core.mdjsParse,
        core.mdjsStoryParse,
        core.mdjsSetupCode,
        remarkProcessDemos,
        remarkModifiedTime,
        remarkRewriteMdLinks,
      ]);
    });

    it('refuses to build without the roots and the mdjs config it needs', () => {
      expect(() => createPortalRemarkPlugins({ mdjsSetupConfig: {} })).to.throw(/rootDir/);
      expect(() => createPortalRemarkPlugins({ rootDir: fixturesRoot })).to.throw(
        /mdjsSetupConfig/,
      );
    });

    it('produces a parseable page module for a page that imports the same binding in every section', async () => {
      const file = await runPage(
        createPortalRemarkPlugins({
          rootDir: fixturesRoot,
          mdjsSetupConfig: portalMdjs.createMdjsSetupConfig(),
          portalRoot,
        }),
      );
      expect(moduleSyntaxError(file.data.setupJsCode)).to.equal(null);
    });

    it('reproduces the failure without the extend and dedupe steps', async () => {
      // This is the portal chain as it was before @lion/portal: the mdjs steps alone concatenate
      // both sections' imports of `html` into one module.
      const file = await runPage([
        core.mdjsParse,
        core.mdjsStoryParse,
        [core.mdjsSetupCode, portalMdjs.createMdjsSetupConfig()],
        [remarkProcessDemos, { portalRoot }],
      ]);
      expect(moduleSyntaxError(file.data.setupJsCode)).to.match(
        /Identifier 'html' has already been declared/,
      );
    });

    it('fails the page when the dedupe step is left out of an otherwise complete chain', async () => {
      const file = await runPage([
        [remarkExtendPages, { rootDir: fixturesRoot }],
        core.mdjsParse,
        core.mdjsStoryParse,
        [core.mdjsSetupCode, portalMdjs.createMdjsSetupConfig()],
        [remarkProcessDemos, { portalRoot }],
      ]);
      expect(moduleSyntaxError(file.data.setupJsCode)).to.match(
        /Identifier 'html' has already been declared/,
      );
    });

    it('keeps the first line of a script block that follows a block ending in a line comment', async () => {
      // mdjsParse joins the script blocks without a separator, so `import './x.js'; // @demo-only`
      // followed by the next block used to comment out that block's first statement.
      const file = await runPage(
        createPortalRemarkPlugins({
          rootDir: fixturesRoot,
          mdjsSetupConfig: portalMdjs.createMdjsSetupConfig(),
          portalRoot,
        }),
        path.join(fixturesRoot, 'components', 'demo', 'trailing-comment.md'),
      );
      const program = parse(file.data.setupJsCode, { ecmaVersion: 'latest', sourceType: 'module' });
      const imported = program.body
        .filter(node => node.type === 'ImportDeclaration')
        .map(node => node.source.value);
      expect(imported).to.include('@lion/ui/define/lion-tabs.js');
      // the second `import { html } from 'lit';` is an exact duplicate, so dedupe drops it
      expect(imported.filter(source => source === 'lit')).to.have.length(1);
    });

    it('drops a repeated identical import once and renames nothing, because the duplicate is exact', async () => {
      const file = await runPage(
        createPortalRemarkPlugins({
          rootDir: fixturesRoot,
          mdjsSetupConfig: portalMdjs.createMdjsSetupConfig(),
          portalRoot,
        }),
      );
      const importLines = file.data.setupJsCode
        .split('\n')
        .filter(line => line.includes("from '@mdjs/mdjs-preview'"));
      expect(importLines).to.deep.equal(["import { html } from '@mdjs/mdjs-preview';"]);
    });
  });
});
