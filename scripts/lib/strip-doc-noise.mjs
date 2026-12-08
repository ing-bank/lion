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
 *   - relative demo modules (`./src/demoStyle.js`, `../listbox/src/listboxData.js`):
 *       - side-effect imports and imports whose bindings no code block uses -> removed
 *       - imports whose bindings the kept code calls -> kept, with a note naming the helper's source
 *         file, so the kept code never calls an identifier that is not in scope
 */
const LIT_BINDINGS = new Set(['html', 'css', 'svg', 'nothing', 'render', 'LitElement']);

/**
 * Directives are not exported from the `lit` root: each lives in its own module. A binding kept from
 * the preview import that is a directive must be imported from that module, or the kept code does not run.
 */
const LIT_DIRECTIVE_MODULES = new Map([['repeat', 'lit/directives/repeat.js']]);

/** A relative import that reaches into a `src/` folder: a docs demo module, not a consumer module. */
const RELATIVE_SRC_SPECIFIER = String.raw`['"]((?:\.\.?\/)(?:[^'"]*\/)?src\/[^'"]*)['"]`;
const RELATIVE_SRC_BINDING_IMPORT = new RegExp(
  String.raw`^import\s+([^;'"]*?)\s+from\s*${RELATIVE_SRC_SPECIFIER};?[ \t]*$`,
  'gm',
);
const RELATIVE_SRC_SIDE_EFFECT_IMPORT = new RegExp(
  String.raw`^import\s*${RELATIVE_SRC_SPECIFIER};?[ \t]*$`,
  'gm',
);

/**
 * The local names an import clause binds: `a`, `{ a, b as c }`, `* as ns`, `a, { b }`.
 * @param {string} clause
 * @returns {string[]}
 */
function localBindings(clause) {
  const names = [];
  const named = clause.match(/\{([^}]*)\}/);
  if (named) {
    for (const part of named[1].split(',')) {
      const name = part
        .trim()
        .split(/\s+as\s+/)
        .pop()
        ?.trim();
      if (name) names.push(name);
    }
  }
  const rest = clause.replace(/\{[^}]*\}/, '');
  const namespace = rest.match(/\*\s*as\s+([\w$]+)/);
  if (namespace) names.push(namespace[1]);
  const defaultName = rest
    .replace(/\*\s*as\s+[\w$]+/, '')
    .split(',')[0]
    .trim();
  if (/^[\w$]+$/.test(defaultName)) names.push(defaultName);
  return names;
}

/**
 * The code a reader keeps: the contents of every fenced code block, without import statements.
 * A binding counts as used only when this code references it; prose mentioning a name does not.
 * @param {string} markdown
 * @returns {string}
 */
function codeWithoutImports(markdown) {
  const blocks = [...markdown.matchAll(/^(`{3,})[^\n]*\n([\s\S]*?)^\1[ \t]*$/gm)].map(m => m[2]);
  return blocks.join('\n').replace(/^import\s[^;]*;?[ \t]*$/gm, '');
}

/**
 * @param {string} code
 * @param {string} name
 */
function references(code, name) {
  const escaped = name.replace(/\$/g, '\\$');
  return new RegExp(String.raw`(?<![\w$.])${escaped}(?![\w$])`).test(code);
}

/**
 * @param {string} markdown
 * @param {object} [options]
 * @param {string} [options.sourceDir] repo-relative directory of the doc page, e.g.
 *   `docs/components/combobox`. When given, a kept demo-helper import is annotated with the helper's
 *   repo path, since the relative specifier does not resolve from the consumer's code.
 */
export function stripDocNoise(markdown, { sourceDir } = {}) {
  const code = codeWithoutImports(markdown);
  return (
    markdown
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
      // Relative demo modules: only paths that reach into a `src/` folder do not resolve for a consumer.
      // An import whose binding the kept code calls stays, or that code references an identifier
      // that is not in scope; one whose bindings nothing uses is noise and goes.
      .replace(RELATIVE_SRC_BINDING_IMPORT, (line, clause, specifier) => {
        if (!localBindings(clause).some(name => references(code, name))) return '';
        if (!sourceDir) return line;
        const helperPath = path.posix.normalize(path.posix.join(sourceDir, specifier));
        return (
          `// Docs demo helper, not part of @lion/ui: ${helperPath} in the lion repository.\n` +
          `// Copy it next to this code, or replace it with your own.\n${line}`
        );
      })
      // Side-effect variant (`import './src/demoStyle.js';`) binds nothing the kept code can call.
      .replace(RELATIVE_SRC_SIDE_EFFECT_IMPORT, '')
      .replace(/<\/?mdjs-preview[^>]*>/g, '')
      .replace(/\n{3,}/g, '\n\n')
  );
}
