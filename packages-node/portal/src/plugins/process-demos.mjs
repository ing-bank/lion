import path from 'path';
import fs from 'fs';
import { init, parse } from 'es-module-lexer';
import { createRequire } from 'module';

const NODE_MODULES_PATH = '/node_modules';
const NODE_MODULES_LION_DOCS = '_lion_docs';
const require = createRequire(import.meta.url);
const DEBUG = 1;
const DEBUG_COMPONENTS = ['extend-a-native-input', 'combobox/overview'];
const SHOW_MODULE_NOT_FOUND = false;
/**
 * The two roots the demo plumbing needs. `portalRoot` is the directory of the site that is built
 * (its node_modules hold the demo plumbing, and the demo modules are written under its src/pages).
 * `repoRoot` is the repository that holds the docs/ and packages/ trees the demos import from.
 * The Lion portal has portal/ inside the repository, so repoRoot defaults to the parent of
 * portalRoot.
 * @typedef {{ portalRoot: string, repoRoot: string }} DemoRoots
 */

/**
 * @param {string} moduleResolvedPath
 * @param {DemoRoots} roots
 * @returns {string} the url a resolved import is served from
 */
const resolveLionImport = (moduleResolvedPath, { repoRoot }) => {
  const LION_PACKAGES_DIR = path.join(repoRoot, 'packages');
  const LION_DOCS_DIR = path.join(repoRoot, 'docs');
  if (moduleResolvedPath.includes(LION_PACKAGES_DIR)) {
    // it can be from a local package, e.g. @lion/ui
    return `/@lion${moduleResolvedPath.split(LION_PACKAGES_DIR)[1]}`;
  }

  if (moduleResolvedPath.includes(LION_DOCS_DIR)) {
    // it can be from a local package, e.g. @lion/ui
    return `/${NODE_MODULES_LION_DOCS}${moduleResolvedPath.split(LION_DOCS_DIR)[1]}`;
  }

  // The *last* `node_modules` segment, not the first: a package manager with an isolated store (pnpm) keeps
  // a second level (`<root>/node_modules/.pnpm/<name>@<version>/node_modules/<name>/...`), so splitting on
  // the first one emitted `/node_modules/.pnpm/@mdjs+mdjs-preview@0.6.0...`, which resolves nowhere and
  // failed the portal build. npm's flat tree resolves to the same result as before.
  return moduleResolvedPath.slice(
    moduleResolvedPath.lastIndexOf(NODE_MODULES_PATH) + NODE_MODULES_PATH.length,
  );
};

const getLog = (/** @type {string} */ input) =>
  DEBUG && DEBUG_COMPONENTS.some(DEBUG_COMPONENT => input.includes(DEBUG_COMPONENT))
    ? console.log.bind(console)
    : () => {};

/**
 * @param {string} source
 * @param {string} inputPath
 * @param {DemoRoots} roots
 */
async function processImports(source, inputPath, roots) {
  if (!source || !source.includes('import')) {
    return source;
  }

  // for the debug purposes
  const log = getLog(inputPath);
  log('*** input path', inputPath);
  let newSource = '';
  let lastPos = 0;
  await init;
  const [imports] = parse(source);
  for (const importObj of imports) {
    newSource += source.substring(lastPos, importObj.s);

    const importSrc = source.substring(importObj.s, importObj.e);
    try {
      log('*** path to resolve', importSrc);
      let resolvedImportFullPath = importSrc;
      if (importSrc.startsWith('.')) {
        const resolvedPath = require.resolve(importSrc, { paths: [path.dirname(inputPath)] });
        const resolvedLionImport = resolveLionImport(resolvedPath, roots);
        const relativePath = path.join(roots.portalRoot, NODE_MODULES_PATH, resolvedLionImport);
        if (!fs.existsSync(relativePath)) {
          log('does not exist, going to create', path.dirname(relativePath));
          // to be able to serve the files from the docs folder, we need to move them to /node_modules
          try {
            await fs.promises.mkdir(path.dirname(relativePath), { recursive: true });
            await fs.promises.symlink(resolvedPath, relativePath);
          } catch (err) {
            // symlink can already be there, do nothing
          }
        }

        resolvedImportFullPath = `${NODE_MODULES_PATH}${resolvedLionImport}`;

        log('relative', { relativePath, resolvedPath, resolvedImportFullPath });
      } else if (importSrc.startsWith('/')) {
        log('absolute', resolvedImportFullPath);
      } else {
        const isDynamicImport = importSrc.startsWith("'");
        if (isDynamicImport) {
          // The demo plumbing (@mdjs/mdjs-story/define, @mdjs/mdjs-preview/define) belongs to the
          // portal's own dependency tree, while the demo files live in the library's docs/ tree, so
          // both places are searched - the portal first.
          const resolvedPath = require.resolve(importSrc.replace(/'/g, ''), {
            paths: [roots.portalRoot, path.dirname(inputPath)],
          });

          resolvedImportFullPath = `'${NODE_MODULES_PATH}${resolveLionImport(resolvedPath, roots)}'`;
          log('dynamic', resolvedImportFullPath);
        } else {
          // const resolvedPath = require.resolve(importSrc);
          //
          // resolvedImportFullPath = `${NODE_MODULES_PATH}${resolveLionImport(resolvedPath, roots)}`;
          // log('regular', resolvedImportFullPath);
        }
      }

      newSource += resolvedImportFullPath;
    } catch (/** @type {any} */ error) {
      console.error(error);
      if (SHOW_MODULE_NOT_FOUND && error.code === 'MODULE_NOT_FOUND') {
        console.error(`Error resolving import: ${importSrc}`, error);
      }

      newSource += importSrc; // Fallback to original import if resolution fails
    }

    lastPos = importObj.e;
  }

  newSource += source.substring(lastPos, source.length);

  return newSource;
}

/**
 * Writes the setup code mdjs collected for a page to the portal's demo module (src/pages/<section>/_demos)
 * and rewrites its imports so the browser can load them. Expects mdjsSetupCode to run before it.
 * @param {{ portalRoot?: string, repoRoot?: string }} [options] defaults to the file's cwd (the
 *   portal) and its parent directory (the repository)
 */
export function remarkProcessDemos({ portalRoot, repoRoot } = {}) {
  /**
   * @param {any} tree
   * @param {any} file
   */
  async function transformer(tree, file) {
    // throw new Error('no transformer');
    const log = getLog(file.history[0]);

    log(tree, file.data.frontmatter);
    const { setupJsCode } = file.data;
    if (!setupJsCode) {
      return tree;
    }

    const currentMarkdownFile = file.history[0];
    const separator = ['components', 'fundamentals', 'guides'].find(sep =>
      currentMarkdownFile.includes(sep),
    );

    const roots = {
      portalRoot: portalRoot ?? file.cwd,
      repoRoot: repoRoot ?? path.resolve(portalRoot ?? file.cwd, '..'),
    };
    const PATHS = {
      MDJS_STORIES: path.join(roots.portalRoot, 'src', 'pages', String(separator), '_demos'),
    };

    let parsedPath = '';

    if (currentMarkdownFile) {
      const rightSideParsedPath = currentMarkdownFile.split(`${separator}${path.sep}`)[1];
      parsedPath = rightSideParsedPath.split('.md')[0].replaceAll(path.sep, '_');
    }

    // in theory, processing imports is not needed anymore, but it also does symlinks
    // for the relative files and these symlinks we do need
    const parsedSetupJsCode = await processImports(setupJsCode, currentMarkdownFile, roots);
    await fs.promises.mkdir(PATHS.MDJS_STORIES, { recursive: true });
    await fs.promises.writeFile(
      path.join(PATHS.MDJS_STORIES, `${parsedPath}.js`),
      parsedSetupJsCode,
      'utf8',
    );

    // Astro hands each page its `file.data.astro`; outside Astro (tests, other tools) it may be absent.
    if (!file.data.astro) {
      // eslint-disable-next-line no-param-reassign
      file.data.astro = {};
    }
    if (!file.data.astro.frontmatter) {
      // eslint-disable-next-line no-param-reassign
      file.data.astro.frontmatter = {};
    }

    // eslint-disable-next-line no-param-reassign
    file.data.astro.frontmatter.mdjsStoriesPath = parsedPath;

    return tree;
  }

  return transformer;
}
