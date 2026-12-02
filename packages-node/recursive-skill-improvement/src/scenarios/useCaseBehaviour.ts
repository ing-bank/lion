/**
 * The behaviour tier for documented use cases: the test template every derived `use-case/*` scenario gets.
 *
 * A use-case scenario's convention checks read the file. They cannot see whether the documented feature
 * works: a file can name the right API and still render nothing. A behaviour test runs the PRODUCED class in
 * a real browser (the behaviour tier, `behaviour/runner.ts`) and asserts what the section says happens.
 *
 * Every derived use case has exactly one entry in `behaviours/` (see `behaviours/index.ts`); the entry is
 * either a runtime `behaviour` check or a `minimum`, which only mounts the produced class. This module is
 * the boring plumbing shared by all of them. Each entry's `check` runs only on the produced element (`ctx.el`)
 * or the documented element it renders (`ctx.documented`). It must never exercise the library on its own: a
 * probe of `documented.constructor` would pass a file that implements nothing.
 *
 * `check` is serialised with `Function.prototype.toString()` into the generated test, so it must be
 * self-contained: it uses only the context it receives and the globals of the browser test page.
 */
import fs from 'node:fs';
import path from 'node:path';
import { classNameFor, entrypointFor, ownTagFor, targetFileFor, testTagFor } from './lionUi.ts';
import type { UseCaseBehaviour } from './behaviours/types.ts';
import type { TestScenario } from './types.ts';

/**
 * The class a use case's documented element is: the one the custom elements manifest names for `lion-<unit>`,
 * or else the lion `Lion<Name>` class when the unit's entrypoint exports it (`lion-select-rich` is used
 * throughout its docs but has no manifest entry). `undefined` for a system, or a unit with neither, so the
 * generated test never imports a name the entrypoint does not export.
 */
export function documentedClassFor({
  repoRoot,
  unit,
  tagClasses,
}: {
  repoRoot: string;
  unit: string;
  tagClasses: Record<string, string>;
}): string | undefined {
  const fromManifest = tagClasses[`lion-${unit}`];
  if (fromManifest) return fromManifest;
  const entrypoint = path.join(repoRoot, 'packages/ui/exports', `${unit}.js`);
  if (!fs.existsSync(entrypoint)) return undefined;
  const exported = [...fs.readFileSync(entrypoint, 'utf8').matchAll(/export\s*\{([^}]*)\}/g)].flatMap(match =>
    match[1].split(',').map(name => name.trim().split(/\s+as\s+/).pop() ?? ''),
  );
  const pascal = `Lion${unit
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')}`;
  return exported.includes(pascal) ? pascal : undefined;
}

/** Helper the generated test uses to look through shadow roots: the node's own shadow root and every nested one. */
const DEEP_QUERY = [
  'const deepQueryAll = (node, selector) => {',
  '  const found = [];',
  '  const visit = scope => {',
  '    found.push(...scope.querySelectorAll(selector));',
  "    for (const element of scope.querySelectorAll('*')) {",
  '      if (element.shadowRoot) visit(element.shadowRoot);',
  '    }',
  '  };',
  '  visit(node);',
  '  if (node.shadowRoot) visit(node.shadowRoot);',
  '  return found;',
  '};',
].join('\n');

/**
 * The generated behaviour test for one use case.
 *
 * The produced class is mounted the way the component behaviour tests mount it (its own registration is
 * reused, never defined twice). A `behaviour` entry's check then runs on the produced element; a `minimum`
 * entry only mounts it and checks that it upgraded.
 *
 * @param options.name scenario name, e.g. `use-case/switch--validation`
 * @param options.unit the component folder the use case documents, e.g. `switch`
 * @param options.where `file:line` of the documented heading
 * @param options.heading the heading as written in the docs
 * @param options.documentedClass the class the component's custom elements manifest names for `lion-<unit>`,
 *   or `undefined` when the section documents no single element (a system, or a component without a class)
 * @param options.entry the entry from `behaviours/index.ts`
 */
export function useCaseBehaviourTest({
  name,
  unit,
  where,
  heading,
  documentedClass,
  entry,
}: {
  name: string;
  unit: string;
  where: string;
  heading: string;
  documentedClass: string | undefined;
  entry: UseCaseBehaviour;
}): NonNullable<TestScenario['behaviour']> {
  const targetFile = targetFileFor(unit);
  const producedClass = classNameFor(unit);
  const ownTag = ownTagFor(unit);
  const testTag = testTagFor(unit);

  const documentedImport = documentedClass
    ? [`import { ${documentedClass} } from '${entrypointFor(unit)}';`]
    : [];
  // Found by CLASS, never by tag: a component may register its subclass under its own scoped tag.
  const documentedAll = documentedClass
    ? `[...(el instanceof ${documentedClass} ? [el] : []), ...all('*').filter(node => node instanceof ${documentedClass})]`
    : '[]';

  const lines: string[] = [
    "import { expect, fixture } from '@open-wc/testing';",
    ...documentedImport,
    `import { ${producedClass} } from './${targetFile}';`,
    '',
    `// Generated for ${name} (${where}, "${heading}").`,
    entry.kind === 'minimum'
      ? '// MINIMUM, not a behaviour assertion: the section documents no runtime behaviour that can be asserted.'
      : '// Template: mount the produced class, await its update, then run the check on the produced element.',
    ...(entry.kind === 'minimum' ? [`// Why: ${entry.reason}`] : []),
    '',
    '// The produced file may register the class itself under its own tag. Registering the same',
    '// constructor twice throws NotSupportedError, so any registration is reused before defining one.',
    `const own = ${JSON.stringify(testTag)};`,
    `const derived = ${JSON.stringify(ownTag)};`,
    '',
    DEEP_QUERY,
    '',
    'const mount = () => {',
    `  if (customElements.get(derived) === ${producedClass}) {`,
    "    return fixture('<' + derived + '></' + derived + '>');",
    '  }',
    '  if (!customElements.get(own)) {',
    '    try {',
    `      customElements.define(own, ${producedClass});`,
    '    } catch (error) {',
    "      throw new Error('the produced file registered the class under an unknown tag: ' + error);",
    '    }',
    '  }',
    "  return fixture('<' + own + '></' + own + '>');",
    '};',
    '',
    'const setup = async () => {',
    '  const el = await mount();',
    '  await el.updateComplete;',
    '  const root = el.shadowRoot ?? el;',
    '  const all = selector => deepQueryAll(root, selector);',
    '  const within = (node, selector) => deepQueryAll(node, selector);',
    `  const documentedAll = ${documentedAll};`,
    '  const documented = documentedAll[0];',
    '  const settle = async () => {',
    '    await el.updateComplete;',
    '    if (documented) await documented.updateComplete;',
    '    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)));',
    '  };',
    '  return { el, root, all, within, documented, documentedAll, settle, expect };',
    '};',
    '',
  ];

  const describeName = JSON.stringify(name);
  if (entry.kind === 'minimum') {
    lines.push(
      `describe(${describeName}, () => {`,
      `  it(${JSON.stringify(`MINIMUM - ${heading}: ${entry.documented}`)}, async () => {`,
      '    const { el } = await setup();',
      `    expect(el, 'the produced component mounts and upgrades').to.be.instanceOf(${producedClass});`,
      '  });',
      '});',
      '',
    );
    return { description: entry.documented, testSource: lines.join('\n'), minimum: true };
  }

  lines.push(`const check = ${entry.check.toString()};`, '', `describe(${describeName}, () => {`);
  if (documentedClass) {
    lines.push(
      `  it(${JSON.stringify(`renders a ${documentedClass} from the produced component`)}, async () => {`,
      '    const { documented } = await setup();',
      `    expect(documented, 'the produced component renders a ${documentedClass}').to.not.equal(undefined);`,
      `    expect(documented, 'the scoped registry upgraded it').to.be.instanceOf(${documentedClass});`,
      '  });',
    );
  }
  lines.push(
    `  it(${JSON.stringify(`${heading}: ${entry.documented}`)}, async () => {`,
    '    await check(await setup());',
    '  });',
    '});',
    '',
  );

  return { description: entry.documented, testSource: lines.join('\n') };
}
