import { parseSync } from 'oxc-parser';
import { walk, ScopeTracker, isReferenceIdentifier } from 'oxc-walker';
import MagicString from 'magic-string';

/**
 * @typedef {{
 *   tag?: { from: string; to: string; paths?: { from: string; to: string }[] };
 *   variable?: { from: string; to: string; paths: { from: string; to: string }[] };
 * }} ExtendDocsChange
 * @typedef {{ changes: ExtendDocsChange[] }} ExtendDocsConfig
 * @typedef {{ type: string; start: number; end: number; [field: string]: any }} AstNode
 */

/**
 * Re-quotes `value` using the same quote character `rawLiteral` was wrapped in.
 * @param {string} rawLiteral raw source text of a string literal, including its quotes
 * @param {string} value
 * @returns {string}
 */
function quoteLike(rawLiteral, value) {
  const quote = rawLiteral[0] === '"' || rawLiteral[0] === "'" ? rawLiteral[0] : "'";
  const escaped = value.replace(/\\/g, '\\\\').replace(new RegExp(quote, 'g'), `\\${quote}`);
  return `${quote}${escaped}${quote}`;
}

/**
 * Tag-renames a raw template chunk, matching only exact opening/closing tags
 * (`<lion-input>`/`</lion-input>`), never a prefix like `<lion-input-group>` or text content.
 * @param {string} rawText
 * @param {string} from
 * @param {string} to
 * @returns {string}
 */
function replaceTag(rawText, from, to) {
  return rawText
    .replace(new RegExp(`<${from}(?=\\s|>)`, 'g'), `<${to}`)
    .replace(new RegExp(`/${from}>`, 'g'), `/${to}>`);
}

/**
 * The local name an import specifier should keep/take after a rename: a pre-existing
 * `import { X as y }` alias always wins over the configured new name.
 * @param {{ local: { name: string }; imported: { name: string } }} specifier
 * @param {string} newImportedName
 */
function getImportAs(specifier, newImportedName) {
  if (specifier.local.name !== specifier.imported.name) {
    return specifier.local.name;
  }
  return newImportedName;
}

/**
 * Renames every module-scope *reference* (never the import specifier's own binding, which is
 * about to be removed along with its declaration) to one of the queued new names.
 * @param {import('oxc-parser').ParseResult['program']} program
 * @param {MagicString} magicString
 * @param {Map<string, { newName: string; importNode: AstNode }>} renames
 */
function renameReferences(program, magicString, renames) {
  if (renames.size === 0) return;
  const tracker = new ScopeTracker();
  walk(program, {
    scopeTracker: tracker,
    enter(node, parent) {
      if (node.type !== 'Identifier' || !renames.has(node.name)) return;
      if (!isReferenceIdentifier(node, parent)) return;
      const rename = renames.get(node.name);
      const decl = tracker.getDeclaration(node.name);
      if (rename && decl?.type === 'Import' && decl.importNode === rename.importNode) {
        magicString.overwrite(node.start, node.end, rename.newName);
      }
    },
  });
}

/**
 * @param {AstNode[]} properties ObjectExpression.properties
 * @param {ExtendDocsChange[]} changes
 * @param {MagicString} magicString
 */
function renameScopedElementsKeys(properties, changes, magicString) {
  for (const prop of properties) {
    if (prop.type === 'Property' && prop.key?.type === 'Literal') {
      for (const change of changes) {
        if (change.tag && change.tag.from === prop.key.value) {
          magicString.overwrite(prop.key.start, prop.key.end, quoteLike(prop.key.raw, change.tag.to));
        }
      }
    }
  }
}

/**
 * Finds the `static get scopedElements() { return {...} }` / `static scopedElements = {...}`
 * object literal on a class member, or `undefined` if this member isn't one of those two shapes.
 * @param {AstNode} member ClassBody member (MethodDefinition | PropertyDefinition)
 */
function getScopedElementsObject(member) {
  if (member.key?.name !== 'scopedElements' || !member.static) return undefined;
  if (member.type === 'PropertyDefinition' && member.value?.type === 'ObjectExpression') {
    return member.value;
  }
  if (member.type === 'MethodDefinition' && member.kind === 'get') {
    const [firstStatement] = member.value?.body?.body ?? [];
    if (firstStatement?.type === 'ReturnStatement' && firstStatement.argument?.type === 'ObjectExpression') {
      return firstStatement.argument;
    }
  }
  return undefined;
}

/**
 * Tag-renames `<lion-x>`/`</lion-x>` occurrences inside `html\`...\`` template literals, and
 * `'lion-x'` keys in `static scopedElements`/`static get scopedElements()`. These are plain text
 * edits (never structural), so they never conflict with the import rewrite below.
 * @param {import('oxc-parser').ParseResult['program']} program
 * @param {MagicString} magicString
 * @param {ExtendDocsChange[]} changes
 */
function rewriteTagOccurrences(program, magicString, changes) {
  walk(program, {
    enter(node) {
      if (node.type === 'TaggedTemplateExpression' && /** @type {AstNode} */ (node.tag)?.name === 'html') {
        for (const quasi of node.quasi.quasis) {
          let newRaw = quasi.value.raw;
          for (const change of changes) {
            if (change.tag && newRaw.includes(change.tag.from)) {
              newRaw = replaceTag(newRaw, change.tag.from, change.tag.to);
            }
          }
          if (newRaw !== quasi.value.raw) {
            magicString.overwrite(quasi.start, quasi.end, newRaw);
          }
        }
      }
      if (node.type === 'ClassBody') {
        for (const member of node.body) {
          const scopedElements = getScopedElementsObject(member);
          if (scopedElements) {
            renameScopedElementsKeys(scopedElements.properties, changes, magicString);
          }
        }
      }
    },
  });
}

/**
 * Rewrites the source of a bare/side-effect import (`import '@lion/input/define';`) in place,
 * keeping its original position - it never needs renaming or consolidation.
 * @param {AstNode} declaration ImportDeclaration with 0 specifiers
 * @param {ExtendDocsChange[]} changes
 * @param {MagicString} magicString
 */
function rewriteBareImportSource(declaration, changes, magicString) {
  const { source } = declaration;
  for (const change of changes) {
    if (change.tag?.paths) {
      for (const { from, to } of change.tag.paths) {
        if (from === source.value) {
          magicString.overwrite(source.start, source.end, quoteLike(source.raw, to));
        }
      }
    }
  }
}

/**
 * @param {Map<string, { entries: { kind: string; text: string }[]; attributesSuffix: string }>} buckets
 * @param {string} path
 * @param {{ kind: string; text: string }} entry
 * @param {string} attributesSuffix
 */
function addToBucket(buckets, path, entry, attributesSuffix) {
  if (!buckets.has(path)) {
    buckets.set(path, { entries: [], attributesSuffix: '' });
  }
  const bucket = buckets.get(path);
  if (!bucket) return;
  bucket.entries.push(entry);
  if (attributesSuffix) bucket.attributesSuffix = attributesSuffix;
}

/**
 * @param {AstNode} declaration ImportDeclaration with >0 specifiers
 * @param {string} code
 * @param {ExtendDocsChange[]} changes
 * @param {Map<string, { entries: { kind: string; text: string }[]; attributesSuffix: string }>} buckets
 * @param {Map<string, { newName: string; importNode: AstNode }>} renames
 */
function collectManagedAndKeptSpecifiers(declaration, code, changes, buckets, renames) {
  const attributesSuffix = code
    .slice(declaration.source.end, declaration.end)
    .replace(/;\s*$/, '');
  for (const specifier of declaration.specifiers) {
    let managed = false;
    if (specifier.type === 'ImportSpecifier' && specifier.imported?.type === 'Identifier') {
      for (const change of changes) {
        if (change.variable && specifier.imported.name === change.variable.from) {
          for (const { from, to } of change.variable.paths) {
            if (!managed && from === declaration.source.value) {
              const importAs = getImportAs(specifier, change.variable.to);
              if (importAs !== specifier.local.name) {
                renames.set(specifier.local.name, { newName: importAs, importNode: declaration });
              }
              const text =
                importAs === change.variable.to ? importAs : `${change.variable.to} as ${importAs}`;
              addToBucket(buckets, to, { kind: 'named', text }, attributesSuffix);
              managed = true;
            }
          }
        }
      }
    }
    if (!managed) {
      let kind = 'named';
      if (specifier.type === 'ImportDefaultSpecifier') kind = 'default';
      else if (specifier.type === 'ImportNamespaceSpecifier') kind = 'namespace';
      const text = code.slice(specifier.start, specifier.end);
      addToBucket(buckets, declaration.source.value, { kind, text }, attributesSuffix);
    }
  }
}

/**
 * @param {string} path
 * @param {{ entries: { kind: string; text: string }[]; attributesSuffix: string }} bucket
 * @returns {string}
 */
function printImportStatement(path, bucket) {
  const defaultText = bucket.entries.find(e => e.kind === 'default')?.text;
  const namespaceText = bucket.entries.find(e => e.kind === 'namespace')?.text;
  const namedTexts = bucket.entries.filter(e => e.kind === 'named').map(e => e.text);
  const parts = [];
  if (defaultText) parts.push(defaultText);
  if (namespaceText) parts.push(namespaceText);
  if (namedTexts.length) parts.push(`{ ${namedTexts.join(', ')} }`);
  const quotedPath = `'${path.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  if (parts.length === 0) {
    return `import ${quotedPath}${bucket.attributesSuffix};`;
  }
  return `import ${parts.join(', ')} from ${quotedPath}${bucket.attributesSuffix};`;
}

/**
 * Babel-free successor to `babel-plugin-extend-docs`: rewrites imports and `html` template tag
 * names/scopedElements keys in `code` according to `config.changes`.
 *
 * Every rewrite here is either a surgical text edit (tag renames, bare-import source swaps,
 * scope-aware identifier renames) or - for consolidating several original import declarations
 * into one per new target path - a small hand-written import-statement printer. Neither needs a
 * general AST-to-source codegen (oxc has none with a stable JS API; its own guidance is to patch
 * text with `magic-string` instead), since nothing here reshapes arbitrary unknown AST.
 * @param {string} code
 * @param {ExtendDocsConfig} config
 * @returns {string}
 */
export function rewriteExtendDocsCode(code, config) {
  const { program } = parseSync('input.js', code, {});
  const magicString = new MagicString(code);
  const changes = config.changes ?? [];

  /** @type {Map<string, { entries: { kind: string; text: string }[]; attributesSuffix: string }>} */
  const buckets = new Map();
  /** @type {Map<string, { newName: string; importNode: AstNode }>} */
  const renames = new Map();
  /** @type {AstNode[]} */
  const declarationsToRemove = [];

  for (const node of /** @type {AstNode[]} */ (program.body)) {
    if (node.type === 'ImportDeclaration' && typeof node.source?.value === 'string') {
      if (node.specifiers.length === 0) {
        rewriteBareImportSource(node, changes, magicString);
      } else {
        collectManagedAndKeptSpecifiers(node, code, changes, buckets, renames);
        declarationsToRemove.push(node);
      }
    }
  }

  renameReferences(program, magicString, renames);
  rewriteTagOccurrences(program, magicString, changes);

  for (const declaration of declarationsToRemove) {
    let removalEnd = declaration.end;
    if (code[removalEnd] === '\n') removalEnd += 1;
    else if (code.slice(removalEnd, removalEnd + 2) === '\r\n') removalEnd += 2;
    magicString.remove(declaration.start, removalEnd);
  }

  const importBlock = [...buckets.entries()]
    .map(([path, bucket]) => printImportStatement(path, bucket))
    .join('\n');
  if (importBlock) {
    magicString.prepend(`${importBlock}\n`);
  }

  return magicString.toString();
}
