/* eslint-disable no-param-reassign */
import { visit } from 'unist-util-visit';
import { rewriteExtendDocsCode } from './rewriteExtendDocsCode.js';

/** @typedef {import('vfile').VFileOptions} VFileOptions */
/** @typedef {import('unist').Node} Node */

/**
 * @typedef {Object} CodeProperties
 * @property {string} [value]
 * @property {string} [lang]
 * @property {string} [meta]
 */

/** @typedef {Node & CodeProperties} CodeNode */

/**
 * @param {string} value
 * @param {string} from
 * @param {string} to
 */
function replaceTag(value, from, to) {
  return value
    .replace(new RegExp(`<${from}(?=\\s|>)`, 'g'), `<${to}`)
    .replace(new RegExp(`/${from}>`, 'g'), `/${to}>`);
}

/**
 * @param {string} value
 * @param {import('./rewriteExtendDocsCode.js').ExtendDocsConfig} config
 * @returns {string} value with replaced tags
 */
function replaceTags(value, config) {
  let newValue = value;
  if (config && config.changes) {
    for (const change of config.changes) {
      if (change.tag) {
        const { from, to } = change.tag;
        newValue = replaceTag(newValue, from, to);
      }
    }
  }
  return newValue;
}

/**
 * remark plugin that rewrites `js script`/`js (preview-)story` code blocks and
 * `html (preview-)story` code blocks in markdown according to `extendDocsConfig`.
 *
 * Babel-free successor of `rocket-preset-extend-lion-docs`'s `remarkExtendLionDocsTransformJs`:
 * same markdown-code-block matching logic, but the JS rewrite itself runs through
 * `rewriteExtendDocsCode` (oxc-parser + magic-string) instead of `@babel/core`.
 * @param {object} opts
 * @param {import('./rewriteExtendDocsCode.js').ExtendDocsConfig} opts.extendDocsConfig
 * @returns
 */
export function remarkExtendLionDocsTransformJs({ extendDocsConfig }) {
  /**
   * @param {CodeNode} node
   */
  const visitor = node => {
    if (
      node.type === 'code' &&
      node.lang === 'js' &&
      (node.meta === 'story' || node.meta === 'preview-story' || node.meta === 'script') &&
      node.value
    ) {
      node.value = rewriteExtendDocsCode(node.value, extendDocsConfig);
    }

    if (
      node.type === 'code' &&
      node.lang === 'html' &&
      (node.meta === 'story' || node.meta === 'preview-story' || node.meta === 'script') &&
      node.value
    ) {
      node.value = replaceTags(node.value, extendDocsConfig);
    }

    return node;
  };

  /**
   * @param {Node} tree
   */
  function transformer(tree) {
    // @ts-ignore
    visit(tree, visitor);
    return tree;
  }

  return transformer;
}
