/**
 * Behaviour entries for the documented use cases of the localize system
 * (`docs/fundamentals/systems/localize/use-cases.md`). One entry per `## ` section.
 *
 * The check context only reaches the produced component, so the module-level `localize` singleton
 * (imported from `@lion/ui/localize.js`) cannot be used by a check. Sections whose documented
 * behaviour lives on that singleton are therefore `minimum` with that reason.
 */
import type { UseCaseBehaviour } from './types.ts';

export const localizeBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## LocalizeManager" (use-cases.md:20)
  'use-case/localize--localizemanager': {
    kind: 'minimum',
    documented:
      'the localize singleton is a LocalizeManager instance that caches loaded data for all components',
    reason:
      'the only runtime claim is that the module-level localize singleton caches data across components; a check cannot import the singleton (it only receives the produced component), so the caching cannot be observed from the fixture',
  },

  // docs: "## Usage for component developers" (use-cases.md:34). The behaviour a component developer
  // gets is a LocalizeMixin element: its namespaces load, its message renders once they are loaded, and
  // its onLocaleChanged callback runs when the page locale changes.
  'use-case/localize--usage-for-component-developers': {
    kind: 'behaviour',
    documented:
      'a LocalizeMixin element loads its namespaces and renders the localized message once they are loaded, and its onLocaleChanged runs when the page locale changes',
    check: async ({ el, all, settle, expect }) => {
      await settle();
      const target = [el, ...all('*')].find(node => 'localizeNamespacesLoaded' in node);
      expect(target, 'a LocalizeMixin element is rendered').to.not.equal(undefined);
      await target.localizeNamespacesLoaded;
      await settle();
      const text = (target.shadowRoot?.textContent ?? '').trim();
      expect(text, 'the localized message is rendered once the namespaces are loaded').to.not.equal(
        '',
      );

      // The page locale is changed the way the docs describe external tools doing it: the
      // <html lang> attribute. The element is notified through its onLocaleChanged callback.
      let notified = 0;
      const onLocaleChanged = target.onLocaleChanged;
      target.onLocaleChanged = function (...args) {
        notified += 1;
        return onLocaleChanged.apply(this, args);
      };
      const previous = document.documentElement.getAttribute('lang');
      try {
        document.documentElement.setAttribute('lang', 'nl-NL');
        for (let i = 0; i < 20 && notified === 0; i += 1) {
          await settle();
        }
        expect(notified, 'onLocaleChanged runs when the page locale changes').to.be.above(0);
      } finally {
        if (previous === null) {
          document.documentElement.removeAttribute('lang');
        } else {
          document.documentElement.setAttribute('lang', previous);
        }
      }
    },
  },

  // docs: "## Usage for application developers" (use-cases.md:276). Inlining data and configuring
  // namespace loaders are done on the application-level localize singleton, outside a single-file
  // component and out of reach of a check.
  'use-case/localize--usage-for-application-developers': {
    kind: 'minimum',
    documented:
      'application code can inline locale data or configure namespace loaders on the localize singleton',
    reason:
      'the documented behaviour is configuration of the module-level localize singleton (addData, setupNamespaceLoader) by application code; a single-file produced component cannot be checked for it because the check cannot import the singleton',
  },
};
