import * as parse5 from 'parse5';
import { traverseHtml } from '../utils/traverse-html.js';
import { LogService } from './LogService.js';

/** @type {typeof import('oxc-parser')} */
let oxcParser;

/**
 * @typedef {import('../../../types/index.js').PathFromSystemRoot} PathFromSystemRoot
 * @typedef {import('../../../types/index.js').AnalyzerAst} AnalyzerAst
 * @typedef {import("oxc-parser").ParseResult} OxcParseResult
 * @typedef {import("oxc-parser").ParserOptions} OxcParserOptions
 * @typedef {import("../../../types/index.js").AstNode} AstModule
 */

export class AstService {
  /**
   * Compiles an array of file paths using oxc.
   * @param {string} code
   * @param {object} opts
   * @param {string} [opts.filePath]
   * @param {OxcParserOptions} [opts.parserOptions]
   * @returns {Promise<OxcParseResult>}
   */
  static async _getOxcAst(code, { filePath = '', parserOptions = {} } = {}) {
    if (!oxcParser) {
      // eslint-disable-next-line import/no-extraneous-dependencies
      oxcParser = await import('oxc-parser');
    }

    // we can only send stringified data with napi
    return oxcParser.parseSync(filePath, code, parserOptions);
  }

  /**
   * Combines all script tags as if it were one js file.
   * @param {string} htmlCode
   */
  static getScriptsFromHtml(htmlCode) {
    const ast = parse5.parseFragment(htmlCode);
    /**
     * @type {string[]}
     */
    const scripts = [];
    traverseHtml(/** @type {Parameters<typeof traverseHtml>[0]} */ (/** @type {unknown} */ (ast)), {
      /**
       * @param {Parameters<Parameters<typeof traverseHtml>[1]['script']>[0]} path
       */
      script(path) {
        const { node } = path;
        const textNode = /** @type {{childNodes?: {value: string}[]}} */ (
          /** @type {unknown} */ (node)
        );
        const code = textNode.childNodes?.[0] ? textNode.childNodes[0].value : '';
        scripts.push(code);
      },
    });
    return scripts;
  }

  /**
   * Returns the oxc AST
   * @param { string } code
   * @param {AnalyzerAst} astType
   * @param { {filePath?: PathFromSystemRoot} } options
   * @returns {Promise<AstModule|OxcParseResult|undefined>}
   */
  // eslint-disable-next-line consistent-return
  static async getAst(code, astType, { filePath } = {}) {
    // eslint-disable-next-line default-case
    try {
      if (astType === 'oxc') {
        return await this._getOxcAst(code, { filePath });
      }
      throw new Error(`astType "${astType}" not supported.`);
    } catch (e) {
      LogService.error(`Error when parsing "${filePath}":/n${e}`);
    }
  }
}
