import fs from 'fs';
// eslint-disable-next-line import/no-extraneous-dependencies
import { fsGlob } from 'providence-analytics/utils.js';
// eslint-disable-next-line import/no-extraneous-dependencies
import { createModuleGraph } from '@thepassle/module-graph';
// eslint-disable-next-line import/no-extraneous-dependencies
import { create, ts } from '@custom-elements-manifest/analyzer';
// eslint-disable-next-line import/no-extraneous-dependencies
import { litPlugin } from '@custom-elements-manifest/analyzer/src/features/framework-plugins/lit/lit.js';
// eslint-disable-next-line import/no-extraneous-dependencies
import { generateCustomData } from 'cem-plugin-vs-code-custom-data-generator';
// eslint-disable-next-line import/no-extraneous-dependencies
import { customElementJetBrainsPlugin } from 'custom-element-jet-brains-integration';

/**
 * Find all entrypoints for lion to create the CEM from
 */
const globs = await fsGlob('exports/**/*.js');

/**
 * Based on the entrypoints, create a module graph including @lion/ui dependency
 * We'll feed these modules to the CEM analyzer
 */
const moduleGraph = await createModuleGraph(globs, {
  exclude: [
    /** Don't include translations in the CEM */
    i => i.includes('/translations/'),
    /** Don't include SVGs in the CEM */
    i => i.endsWith('.svg.js'),
  ],
});

/**
 * @param {{name: string}} a
 * @param {{name: string}} b
 * @returns
 */
function sortName(a, b) {
  const nameA = a.name?.toUpperCase(); // ignore upper and lowercase
  const nameB = b.name?.toUpperCase(); // ignore upper and lowercase
  if (nameA < nameB) {
    return -1;
  }
  if (nameA > nameB) {
    return 1;
  }

  // names must be equal
  return 0;
}

/**
 * Unwrap parenthesized JSDoc type-cast wrappers around mixin arrow/function expressions
 * (e.g. `/** @type {FormControlMixin} *\/ (superclass => class ... {})`) so
 * `@custom-elements-manifest/analyzer` recognizes them as mixins rather than variables.
 *
 * @param {string} filePath
 * @param {string} sourceText
 * @returns {ts.SourceFile}
 */
function createCemSourceFile(filePath, sourceText) {
  const rawSf = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.ES2015, true);
  /** @type {Array<{ start: number, end: number }>} */
  const parenSpans = [];

  /** @param {ts.Node} node */
  function visit(node) {
    if (
      ts.isVariableDeclaration(node) &&
      node.initializer &&
      ts.isParenthesizedExpression(node.initializer) &&
      (ts.isArrowFunction(node.initializer.expression) ||
        ts.isFunctionExpression(node.initializer.expression))
    ) {
      const paren = node.initializer;
      const inner = paren.expression;
      parenSpans.push({
        start: paren.getStart(rawSf),
        end: inner.getStart(rawSf),
      });
      parenSpans.push({
        start: inner.getEnd(),
        end: paren.getEnd(),
      });
    }
    ts.forEachChild(node, visit);
  }

  visit(rawSf);

  if (parenSpans.length === 0) {
    return rawSf;
  }

  parenSpans.sort((a, b) => b.start - a.start);
  let patched = sourceText;
  for (const span of parenSpans) {
    patched = patched.slice(0, span.start) + patched.slice(span.end);
  }
  return ts.createSourceFile(filePath, patched, ts.ScriptTarget.ES2015, true);
}

/**
 * Create ts.sourceFiles from the modules in the module graph
 * to pass to the CEM analyzer
 */
const modules = [];
for (const [, module] of moduleGraph.modules) {
  modules.push(createCemSourceFile(module.path, module.source));
}

/** Exclude information inherited from these mixins, they're generally not useful for public api */
const inheritanceDenyList = [
  'ScopedElementsMixin',
  'SyncUpdatableMixin',
  'LocalizeMixin',
  'SlotMixin',
];

/** @type {Map<string, { superclass?: any, mixins?: any[] }>} */
const classLikeByModuleAndName = new Map();
/** @type {Map<string, Array<{ name: string, description?: string }>>} */
const mixinSlotsByModuleAndName = new Map();

const cem = create({
  modules,
  plugins: [
    ...litPlugin(),
    {
      analyzePhase({ ts: tsCompiler, node, moduleDoc }) {
        if (!tsCompiler.isVariableStatement(node)) return;
        const jsDocs = /** @type {any} */ (node).jsDoc;
        if (!jsDocs?.length) return;
        /** @type {Array<{ name: string, description?: string }>} */
        const slots = [];
        for (const jsDoc of jsDocs) {
          const text = jsDoc.getFullText();
          if (!/@typedef\b/.test(text) && /@slot\b/.test(text)) {
            for (const tag of jsDoc.tags ?? []) {
              if (tag.tagName?.getText() === 'slot') {
                const rawComment = typeof tag.comment === 'string' ? tag.comment.trim() : '';
                const match = rawComment.match(/^(\S+)(?:\s*-\s*|\s+)?([\s\S]*)$/);
                if (match) {
                  const slotName = match[1] === '-' ? '' : match[1];
                  const description = match[2]?.trim();
                  slots.push(description ? { name: slotName, description } : { name: slotName });
                }
              }
            }
          }
        }
        if (slots.length === 0) return;
        for (const decl of node.declarationList?.declarations ?? []) {
          const varName = decl.name?.getText();
          if (varName) {
            mixinSlotsByModuleAndName.set(`${moduleDoc.path}#${varName}`, slots);
            const stripped = varName.replace(/Implementation$/, '');
            if (stripped !== varName) {
              mixinSlotsByModuleAndName.set(`${moduleDoc.path}#${stripped}`, slots);
            }
          }
        }
      },
      moduleLinkPhase({ moduleDoc }) {
        for (const declaration of moduleDoc.declarations ?? []) {
          if (declaration.kind === 'mixin') {
            const extraSlots = mixinSlotsByModuleAndName.get(
              `${moduleDoc.path}#${declaration.name}`,
            );
            if (extraSlots?.length) {
              const existingNames = new Set((declaration.slots ?? []).map(s => s.name));
              const merged = [...(declaration.slots ?? [])];
              for (const slot of extraSlots) {
                if (!existingNames.has(slot.name)) {
                  merged.push(slot);
                }
              }
              declaration.slots = merged;
            }
          }
          if (declaration.kind === 'class' || declaration.kind === 'mixin') {
            classLikeByModuleAndName.set(`${moduleDoc.path}#${declaration.name}`, {
              superclass: declaration.superclass,
              mixins: declaration.mixins,
            });
          }
        }
      },
      packageLinkPhase({ customElementsManifest }) {
        const exportedDeclKeys = new Set();
        for (const definition of customElementsManifest.modules) {
          const mixinNames = new Set(
            (definition.declarations ?? []).filter(d => d.kind === 'mixin').map(d => d.name),
          );
          definition.declarations = (definition.declarations ?? []).filter(
            d =>
              !(
                d.kind === 'class' &&
                d.superclass?.name === 'superclass' &&
                mixinNames.has(d.name)
              ),
          );
          for (const d of definition.declarations) {
            exportedDeclKeys.add(`${definition.path}#${d.name}`);
            exportedDeclKeys.add(d.name);
          }
        }

        const isResolvableRef = ref =>
          Boolean(
            !ref ||
              ref.package ||
              (ref.module && exportedDeclKeys.has(`${ref.module}#${ref.name}`)) ||
              exportedDeclKeys.has(ref.name),
          );

        const expandMixins = (mixins, defaultModule, visited = new Set()) => {
          /** @type {any[]} */
          const result = [];
          for (const mixin of mixins ?? []) {
            if (mixin?.name && mixin.name !== 'dedupeMixin') {
              const modPath = mixin.module || defaultModule;
              const key = `${modPath}#${mixin.name}`;
              if (!visited.has(key)) {
                visited.add(key);
                if (isResolvableRef(mixin)) {
                  result.push(mixin);
                } else if (classLikeByModuleAndName.has(key)) {
                  const info = classLikeByModuleAndName.get(key);
                  result.push(...expandMixins(info?.mixins, modPath, visited));
                }
              }
            }
          }
          return result;
        };

        for (const definition of customElementsManifest.modules) {
          for (const declaration of definition.declarations ?? []) {
            // Resolve unexported intermediate superclasses (e.g. LionFieldWithTextArea -> LionField)
            if (declaration.superclass && !isResolvableRef(declaration.superclass)) {
              const visited = new Set();
              let current = declaration.superclass;
              const extraMixins = [];
              while (current && !isResolvableRef(current)) {
                const modPath = current.module || definition.path;
                const key = `${modPath}#${current.name}`;
                if (visited.has(key)) break;
                visited.add(key);
                const info = classLikeByModuleAndName.get(key);
                if (!info) break;
                if (info.mixins?.length) {
                  extraMixins.push(...expandMixins(info.mixins, modPath));
                }
                current = info.superclass;
              }
              if (
                current &&
                (isResolvableRef(current) ||
                  current.name === 'LitElement' ||
                  current.name === 'HTMLElement' ||
                  current.name === 'Array')
              ) {
                declaration.superclass = current;
              }
              if (extraMixins.length > 0) {
                declaration.mixins = [...(declaration.mixins ?? []), ...extraMixins];
              }
            }

            if (declaration.mixins?.length) {
              const expanded = expandMixins(declaration.mixins, definition.path);
              const seen = new Set();
              declaration.mixins = expanded.filter(m => {
                if (seen.has(m.name)) return false;
                seen.add(m.name);
                return true;
              });
              if (declaration.mixins.length === 0) {
                delete declaration.mixins;
              }
            }

            if (declaration.kind === 'class' && declaration?.members?.length) {
              /**
               * Filter out unwanted information from the docs
               */
              declaration.members = declaration.members
                .filter(
                  /** @param {{inheritedFrom: {name: string}}} member */ member =>
                    !inheritanceDenyList.includes(member.inheritedFrom?.name),
                )
                .sort(sortName);
              /**
               * Set privacy for members based on naming conventions
               */
              for (const m of declaration.members) {
                if (!m.privacy && !m.name?.startsWith('_') && !m.name?.startsWith('#')) {
                  m.privacy = 'public';
                } else if (m.name?.startsWith('#') || m.name?.startsWith('__')) {
                  m.privacy = 'private';
                } else if (!m.privacy && m.name?.startsWith('_')) {
                  m.privacy = 'protected';
                }
              }
            }
          }
        }
      },
    },
    generateCustomData(),
    customElementJetBrainsPlugin(),
  ],
});

fs.writeFileSync('./custom-elements.json', JSON.stringify(cem, null, 2));
