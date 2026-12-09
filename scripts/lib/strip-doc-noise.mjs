import path from 'path';

/**
 * Strip docs-site-only noise from a doc page before it is merged into a skill reference.
 *
 * The docs are authored for the Eleventy/mdjs site; the skill is a derived artifact for a *code
 * consumer*. These constructs are pure noise in the skill and actively misleading: a model reading a
 * component reference may think it must import `@mdjs/mdjs-preview`, or that a `demo-*` element
 * exists as part of `@lion/ui`.
 *
 * Handled here (measured across docs/: 94 mdjs imports in 6 binding shapes, relative demo modules):
 *   - `import { html } from '@mdjs/mdjs-preview'`      -> `import { html } from 'lit'`
 *   - `import { html as previewHtml } from '...'`      -> `import { html as previewHtml } from 'lit'`
 *   - `import { css, html } from '@mdjs/mdjs-preview'` -> `import { css, html } from 'lit'`
 *   - `<mdjs-preview>...</mdjs-preview>` wrappers      -> removed
 *   - lines marked `@demo-only` (docs demo helpers, demo elements) -> removed, or replaced by the
 *     marker's note; see `stripDemoOnly`. Nothing is dropped by guessing from paths or usage: a doc
 *     author declares what is demo material.
 */
const LIT_BINDINGS = new Set(['html', 'css', 'svg', 'nothing', 'render', 'LitElement']);

/**
 * Directives are not exported from the `lit` root: each lives in its own module. A binding kept from
 * the preview import that is a directive must be imported from that module, or the kept code does not run.
 */
const LIT_DIRECTIVE_MODULES = new Map([['repeat', 'lit/directives/repeat.js']]);

/**
 * The demo-only marker. A doc author puts it on a line that is docs demo material and never part of
 * the published skill: a helper import, a demo element's registration or usage, a call to a docs
 * styling helper. It is a plain comment, so the docs site and mdjs render the demo unchanged.
 *
 *   import { lazyRender } from './src/lazyRender.js'; // @demo-only
 *   // @demo-only: lazyRender defers rendering of the options; render them directly
 *   import { lazyRender } from './src/lazyRender.js';
 *   <!-- @demo-only: put your own element in the selection-display slot -->
 *   <demo-selection-display
 *     slot="selection-display"
 *   ></demo-selection-display>
 *
 * A trailing marker governs its own line. A marker on a line of its own governs the next line, and
 * when that line opens an element (`<x-y`) or an import that it does not close, everything up to the
 * close. The governed lines are removed. With a note (`@demo-only: <note>`), they are replaced by one
 * comment, in the marker's own comment syntax, that starts with `DEMO_ONLY_NOTE_PREFIX`: the kept
 * code can then still name a demo identifier or element, and the reader is told what it stands for.
 */
const MARKER = String.raw`@demo-only(?![\w-])(?:\s*:\s*(.*?))?\s*`;
const OWN_LINE_JS = new RegExp(String.raw`^(\s*)\/\/\s*${MARKER}$`);
const OWN_LINE_HTML = new RegExp(String.raw`^(\s*)<!--\s*${MARKER}-->\s*$`);
const TRAILING_JS = new RegExp(String.raw`^(\s*)\S.*?\s\/\/\s*${MARKER}$`);
const TRAILING_HTML = new RegExp(String.raw`^(\s*)\S.*?<!--\s*${MARKER}-->\s*$`);
const ANY_MARKER = /@demo-only(?![\w-])/;

/** The prefix of the comment that replaces a line marked `@demo-only: <note>`. */
export const DEMO_ONLY_NOTE_PREFIX = 'Docs demo only, not part of @lion/ui:';

/**
 * @param {string[]} lines
 * @param {number} first index of the governed line
 * @returns {number} index of the last governed line
 */
function governedEnd(lines, first) {
  const line = lines[first];
  const tag = /^\s*<([a-z][\w-]*)/.exec(line)?.[1];
  if (tag && !line.includes(`</${tag}>`) && !/\/>\s*$/.test(line)) {
    for (let i = first + 1; i < lines.length; i += 1) if (lines[i].includes(`</${tag}>`)) return i;
  }
  // `import {` opens a multi-line import: it has no specifier yet.
  if (/^\s*import\b/.test(line) && !/['"]/.test(line)) {
    for (let i = first + 1; i < lines.length; i += 1) if (/['"];?\s*$/.test(lines[i])) return i;
  }
  return first;
}

/**
 * @param {string} governed the governed source
 * @param {string | undefined} sourceDir
 * @returns {string} ` (path in the lion repository)` when the governed source imports a relative module
 */
function helperLocation(governed, sourceDir) {
  const specifier = /^\s*import\b[^'"]*['"](\.\.?\/[^'"]+)['"]/m.exec(governed)?.[1];
  if (!specifier || !sourceDir) return '';
  return ` (${path.posix.normalize(path.posix.join(sourceDir, specifier))} in the lion repository)`;
}

/**
 * Reads the marker on `lines[index]`.
 * @param {string[]} lines
 * @param {number} index
 * @param {string | undefined} sourceDir
 * @returns {{ next: number, replacement: string | null }} the index after the governed lines, and the
 *   note comment that replaces them (null without a note)
 */
function readMarker(lines, index, sourceDir) {
  const line = lines[index];
  const ownLine = OWN_LINE_JS.exec(line) ?? OWN_LINE_HTML.exec(line);
  const match = ownLine ?? TRAILING_JS.exec(line) ?? TRAILING_HTML.exec(line);
  if (!match) {
    throw new Error(
      `@demo-only marker is neither on its own line nor trailing a line: ${line.trim()}`,
    );
  }
  const first = ownLine ? index + 1 : index;
  if (first >= lines.length || !lines[first].trim()) {
    throw new Error(`@demo-only marker governs no line: ${line.trim()}`);
  }
  const last = governedEnd(lines, first);
  const [, indent, note] = match;
  if (!note) return { next: last + 1, replacement: null };
  const location = helperLocation(lines.slice(first, last + 1).join('\n'), sourceDir);
  const text = `${DEMO_ONLY_NOTE_PREFIX} ${note}${location}`;
  const isHtml = (ownLine ? OWN_LINE_HTML : TRAILING_HTML).test(line);
  return {
    next: last + 1,
    replacement: isHtml ? `${indent}<!-- ${text} -->` : `${indent}// ${text}`,
  };
}

/**
 * Removes every line governed by a demo-only marker, or replaces it by the marker's note.
 * @param {string} markdown
 * @param {string | undefined} sourceDir
 * @returns {string}
 */
export function stripDemoOnly(markdown, sourceDir) {
  const lines = markdown.split('\n');
  const out = [];
  let index = 0;
  while (index < lines.length) {
    if (ANY_MARKER.test(lines[index])) {
      const { next, replacement } = readMarker(lines, index, sourceDir);
      if (replacement !== null) out.push(replacement);
      index = next;
    } else {
      out.push(lines[index]);
      index += 1;
    }
  }
  return out.join('\n');
}

/**
 * @param {string} markdown
 * @param {object} [options]
 * @param {string} [options.sourceDir] repo-relative directory of the doc page, e.g.
 *   `docs/components/combobox`. When given, the note that replaces a demo-only import names the
 *   helper's repo path, since the relative specifier does not resolve from the consumer's code.
 */
export function stripDocNoise(markdown, { sourceDir } = {}) {
  return stripDemoOnly(markdown, sourceDir)
    .replace(
      /^import\s*\{([^}]*)\}\s*from\s*['"]@mdjs\/mdjs-preview['"];?[ \t]*$/gm,
      (line, bindings) => {
        const kept = bindings
          .split(',')
          .map(binding => binding.trim())
          .filter(Boolean)
          .filter(binding => LIT_BINDINGS.has(binding.split(/\s+as\s+/)[0].trim()));
        const directives = bindings
          .split(',')
          .map(binding => binding.trim())
          .filter(Boolean)
          .filter(binding => LIT_DIRECTIVE_MODULES.has(binding.split(/\s+as\s+/)[0].trim()));
        const lines = [];
        if (kept.length > 0) lines.push(`import { ${kept.join(', ')} } from 'lit';`);
        for (const binding of directives) {
          const name = binding.split(/\s+as\s+/)[0].trim();
          lines.push(`import { ${binding} } from '${LIT_DIRECTIVE_MODULES.get(name)}';`);
        }
        return lines.join('\n');
      },
    )
    .replace(/<\/?mdjs-preview[^>]*>/g, '')
    .replace(/\n{3,}/g, '\n\n');
}
