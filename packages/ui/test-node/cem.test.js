import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import url from 'node:url';

const packageRoot = url.fileURLToPath(new URL('../', import.meta.url));
const cemPath = path.join(packageRoot, 'custom-elements.json');

test('custom-elements.json emits mixins as kind="mixin" with populated metadata and resolvable inheritance', async () => {
  const cem = JSON.parse(await fs.readFile(cemPath, 'utf8'));

  const declarationsByName = new Map();
  for (const mod of cem.modules) {
    for (const decl of mod.declarations ?? []) {
      if (!declarationsByName.has(decl.name)) {
        declarationsByName.set(decl.name, []);
      }
      declarationsByName.get(decl.name).push({ path: mod.path, decl });
    }
  }

  // 1. All Lion mixins referenced by declarations must be emitted as kind="mixin"
  const componentModules = cem.modules.filter(m => m.path.startsWith('components/'));
  const referencedMixins = new Set();
  for (const mod of componentModules) {
    for (const decl of mod.declarations ?? []) {
      for (const mixin of decl.mixins ?? []) {
        assert.notEqual(
          mixin.name,
          'dedupeMixin',
          `${decl.name} in ${mod.path} should not list dedupeMixin as a mixin`,
        );
        referencedMixins.add(mixin.name);
      }
    }
  }

  const expectedMixins = [
    'FormControlMixin',
    'FormGroupMixin',
    'DisabledMixin',
    'DisabledWithTabIndexMixin',
    'ChoiceInputMixin',
    'ChoiceGroupMixin',
    'ListboxMixin',
    'FormatMixin',
    'ValidateMixin',
    'FocusMixin',
    'InteractionStateMixin',
    'OverlayMixin',
    'ScopedElementsMixin',
    'SlotMixin',
  ];

  for (const mixinName of new Set([...referencedMixins, ...expectedMixins])) {
    const entries = declarationsByName.get(mixinName) ?? [];
    const mixinDecls = entries.filter(e => e.decl.kind === 'mixin');
    assert.ok(
      mixinDecls.length > 0,
      `Expected ${mixinName} to have a kind="mixin" declaration, got: ${entries.map(e => e.decl.kind).join(', ') || 'MISSING'}`,
    );
  }

  // 2. FormControlMixin must have populated members, attributes, and events
  const formControlMixin = declarationsByName
    .get('FormControlMixin')
    ?.find(e => e.decl.kind === 'mixin')?.decl;
  assert.ok(formControlMixin, 'FormControlMixin declaration should exist');
  assert.ok(
    formControlMixin.members?.some(m => m.name === 'label'),
    'FormControlMixin should include member "label"',
  );
  assert.ok(
    formControlMixin.members?.some(m => m.name === 'modelValue'),
    'FormControlMixin should include member "modelValue"',
  );
  assert.ok(
    formControlMixin.attributes?.some(a => a.name === 'help-text'),
    'FormControlMixin should include attribute "help-text"',
  );
  assert.ok(
    formControlMixin.events?.some(e => e.name === 'model-value-changed'),
    'FormControlMixin should include event "model-value-changed"',
  );
  assert.ok(
    formControlMixin.slots?.some(s => s.name === 'label'),
    'FormControlMixin should include slot "label"',
  );
  assert.ok(
    formControlMixin.slots?.some(s => s.name === 'help-text'),
    'FormControlMixin should include slot "help-text"',
  );

  const lionInput = declarationsByName.get('LionInput')?.[0]?.decl;
  assert.ok(
    lionInput?.slots?.some(s => s.name === 'label'),
    'LionInput should inherit slot "label" from FormControlMixin',
  );

  // 3. No component declaration should reference an unresolvable superclass
  const builtInSuperclasses = new Set(['Array', 'HTMLElement', 'LitElement']);
  for (const mod of componentModules) {
    for (const decl of mod.declarations ?? []) {
      if (
        decl.superclass?.name &&
        !decl.superclass.package &&
        !builtInSuperclasses.has(decl.superclass.name)
      ) {
        assert.ok(
          declarationsByName.has(decl.superclass.name),
          `${decl.name} in ${mod.path} references missing superclass "${decl.superclass.name}"`,
        );
      }
    }
  }

  const lionTextarea = declarationsByName.get('LionTextarea')?.[0]?.decl;
  assert.equal(lionTextarea?.superclass?.name, 'LionField');

  const lionSelect = declarationsByName.get('LionSelect')?.[0]?.decl;
  assert.equal(lionSelect?.superclass?.name, 'LionField');

  // 4. OverlayWithListInvokerMixin should not be exported in LionMenu.js manifest module
  const menuJsText = await fs.readFile(path.join(packageRoot, 'exports/menu.js'), 'utf8');
  const lionMenuMod = cem.modules.find(m => m.path === 'components/menu/src/LionMenu.js');
  assert.ok(lionMenuMod, 'components/menu/src/LionMenu.js should exist in manifest');
  assert.equal(
    lionMenuMod.exports?.some(e => e.name === 'OverlayWithListInvokerMixin'),
    false,
    'LionMenu.js should not export OverlayWithListInvokerMixin when @lion/ui/menu.js does not export it',
  );
  assert.equal(menuJsText.includes('OverlayWithListInvokerMixin'), false);
});
