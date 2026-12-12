import path from 'path';
// eslint-disable-next-line import/no-extraneous-dependencies
import { readFile } from 'fs/promises';
// @ts-ignore
import { init, parse } from 'es-module-lexer';
import { hasMagic, globSync } from 'glob';

/**
 * Get export specifiers, declared in a js file given with `filePath`
 * @see {@link https://www.npmjs.com/package/es-module-lexer}
 * @param {string} absFilePath
 * @returns {Promise<string[]>}
 */
export const getExportSpecifiersByFile = async absFilePath => {
  await init;
  const exportFile = await readFile(absFilePath, 'utf-8');
  // eslint-disable-next-line
  const [_, exportsObj] = parse(exportFile);
  const exports = exportsObj.map(e => e.n ?? e.ln);

  // @ts-ignore
  return exports;
};

await init;

/**
 *
 * @param {string} pkgJsonPath
 * @returns
 */
export async function getPublicApiOfPkg(pkgJsonPath) {
  const pkgPath = path.dirname(pkgJsonPath);
  const pkgJsonString = await readFile(pkgJsonPath, 'utf8');
  const pkgJson = JSON.parse(pkgJsonString);
  const { name, exports: pkgExports } = pkgJson;

  /**
   * @type {{ name: string, entryPoints: Array<{ entry: string, name: string, namePath: string, exports: string[], path: string }> }}
   */
  const publicApi = {
    name,
    entryPoints: [],
  };
  for (const pkgExportDefinition of Object.keys(pkgExports)) {
    const pkgExportPath =
      pkgExports[pkgExportDefinition].default ||
      pkgExports[pkgExportDefinition].module ||
      pkgExports[pkgExportDefinition];
    const entryPointFilePath = path.join(pkgPath, pkgExportPath.split('/').join(path.sep));

    const globifiedEntryPointFilePath = entryPointFilePath
      .split(path.sep)
      .join('/')
      .replace(/\*/, '**');

    if (hasMagic(globifiedEntryPointFilePath)) {
      for (const entryPointFile of globSync(globifiedEntryPointFilePath, { nodir: true })) {
        const fullPkgExportPath = path.join(pkgPath, pkgExportPath).split(path.sep).join('/');
        const reg = new RegExp(`^${fullPkgExportPath.replace('*', '(.*)')}$`);
        const match = reg.exec(entryPointFile);
        if (match) {
          const pkgEntryPointPath = match[1];
          const pkgEntryPoint = `${name}/${pkgEntryPointPath}`;

          if (entryPointFile.endsWith('.js')) {
            const exports = await getExportSpecifiersByFile(entryPointFile);
            publicApi.entryPoints.push({
              entry: pkgExportDefinition,
              name: pkgEntryPoint,
              namePath: pkgEntryPointPath,
              exports,
              path: entryPointFile.split('/').join(path.sep),
            });
          }
        }
      }
    } else {
      const pkgEntryPointPath = pkgExportDefinition === '.' ? '' : pkgExportDefinition;
      const pkgEntryPoint = pkgEntryPointPath ? `${name}/${pkgEntryPointPath}` : name;
      if (entryPointFilePath.endsWith('.js')) {
        const exports = await getExportSpecifiersByFile(entryPointFilePath);
        publicApi.entryPoints.push({
          entry: pkgExportDefinition,
          name: pkgEntryPoint,
          namePath: pkgEntryPointPath,
          exports,
          path: entryPointFilePath,
        });
      }
    }
  }
  return publicApi;
}
