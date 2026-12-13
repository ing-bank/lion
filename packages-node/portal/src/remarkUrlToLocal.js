/* eslint-disable no-param-reassign */
import path from 'path';
import { visit } from 'unist-util-visit';

/** @typedef {import('vfile').VFile} VFile */
/** @typedef {import('unist').Node} Node */

/**
 * @typedef {Object} UrlProperty
 * @property {string} url
 */

/** @typedef {Node & UrlProperty} UrlNode */

/**
 * @param {string} pathStr C:\Example\path/like/this
 * @returns {string} /Example/path/like/this
 */
function toPosixPath(pathStr) {
  if (process.platform === 'win32') {
    return pathStr.replace(/^.:/, '').replace(/\\/g, '/');
  }
  return pathStr;
}

/**
 * remark plugin that rewrites absolute `gitHubUrl`-based links/images back to a path relative
 * to the current markdown file, so forked docs keep working without `gitHubUrl` pointing at them.
 *
 * Astro-native port of `rocket-preset-extend-lion-docs`'s `remarkUrlToLocal`: Rocket injected the
 * current file's path as a globally-templated `page.inputPath` option; Astro's unified pipeline
 * passes it as the second `(tree, file)` transformer argument instead (`file.path`), so this reads
 * it from there rather than from `opts.page`.
 * @param {object} opts
 * @param {string} opts.gitHubUrl
 * @param {string} opts.rootDir
 */
export function remarkUrlToLocal({ gitHubUrl, rootDir }) {
  /**
   * @param {UrlNode} node
   * @param {string} inputPath
   */
  const visitor = (node, inputPath) => {
    if (node.type === 'link' || node.type === 'image') {
      if (node.url.startsWith(gitHubUrl)) {
        const urlPart = node.url.substring(gitHubUrl.length);
        const urlParts = urlPart.split('/');

        if (urlParts[0] === 'blob') {
          urlParts.shift();
          urlParts.shift();
          const fullUrlPath = path.join(rootDir, urlParts.join('/'));
          const fullInputPath = inputPath[0] === '/' ? inputPath : path.join(rootDir, inputPath);
          const newPath = path.relative(path.dirname(fullInputPath), fullUrlPath);
          node.url = toPosixPath(newPath);
        }
      }
    }

    return node;
  };

  /**
   * @param {Node} tree
   * @param {VFile} file
   */
  function transformer(tree, file) {
    const inputPath = toPosixPath(file.path ?? '');
    // @ts-ignore
    visit(tree, node => visitor(node, inputPath));
    return tree;
  }

  return transformer;
}
