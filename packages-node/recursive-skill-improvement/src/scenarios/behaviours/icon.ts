/**
 * Behaviour entries for the documented use cases of `lion-icon`
 * (`docs/components/icon/use-cases.md`). One entry per `## ` section.
 */
import type { UseCaseBehaviour } from './types.ts';

export const iconBehaviours: Record<string, UseCaseBehaviour> = {
  // docs: "## Icon sets" (use-cases.md:25). The icons are resolved by the 'lion' icon resolver, which the
  // overview (docs/components/icon/overview.md) registers; the section relies on that registration.
  'use-case/icon--icon-sets': {
    kind: 'behaviour',
    documented:
      'lion-icon elements given an icon-id of the form namespace:iconset:name display the svg of that icon from its icon set',
    check: async ({ all, settle, expect }) => {
      await settle();
      const iconNodes = all('lion-icon').filter(icon => icon.iconId);
      expect(iconNodes.length, 'the example has icons given by icon-id').to.be.above(0);
      for (const icon of iconNodes) {
        expect(icon.iconId.split(':'), `${icon.iconId} is namespace:iconset:name`).to.have.length(3);
      }
      // Icon sets are lazily loaded, so wait (bounded) until every icon has resolved its svg.
      const deadline = Date.now() + 3000;
      while (Date.now() < deadline && iconNodes.some(icon => !icon.querySelector('svg'))) {
        await new Promise(resolve => setTimeout(resolve, 20));
      }
      for (const icon of iconNodes) {
        expect(icon.querySelector('svg'), `${icon.iconId} is displayed`).to.not.equal(null);
      }
    },
  },

  // docs: "## Accessibility" (use-cases.md:61)
  'use-case/icon--accessibility': {
    kind: 'behaviour',
    documented:
      'a lion-icon with an aria-label is exposed as a labelled image, and one without an aria-label is aria-hidden',
    check: async ({ documented, settle, expect, freshDocumented }) => {
      await settle();
      expect(documented.getAttribute('aria-label'), 'the icon has an aria-label')
        .to.be.a('string')
        .and.not.equal('');
      expect(documented.getAttribute('aria-hidden'), 'a labelled icon is not hidden').to.equal('false');
      expect(documented.getAttribute('role'), 'the icon is an image').to.equal('img');

      const bare = await freshDocumented();
      document.body.appendChild(bare);
      try {
        await bare.updateComplete;
        expect(bare.getAttribute('aria-hidden'), 'an icon without aria-label is aria-hidden').to.equal(
          'true',
        );
        expect(bare.hasAttribute('aria-label'), 'no aria-label is added').to.equal(false);
      } finally {
        bare.remove();
      }
    },
  },

  // docs: "## Styling" (use-cases.md:73)
  'use-case/icon--styling': {
    kind: 'behaviour',
    documented:
      'a lion-icon is 1em by 1em by default, and CSS sets its size and fill (here its width, height and fill)',
    check: async ({ documented, settle, expect, freshDocumented }) => {
      await settle();
      const bare = await freshDocumented();
      document.body.appendChild(bare);
      try {
        await bare.updateComplete;
        const defaults = getComputedStyle(bare);
        expect(parseFloat(defaults.width), 'the default width is 1em').to.equal(
          parseFloat(defaults.fontSize),
        );
        expect(parseFloat(defaults.height), 'the default height is 1em').to.equal(
          parseFloat(defaults.fontSize),
        );

        bare.style.width = '160px';
        bare.style.height = '160px';
        bare.style.fill = 'blue';
        const styled = getComputedStyle(bare);
        expect(styled.width, 'CSS sets the width').to.equal('160px');
        expect(styled.height, 'CSS sets the height').to.equal('160px');
        expect(styled.fill, 'CSS sets the fill').to.equal('rgb(0, 0, 255)');
      } finally {
        bare.remove();
      }
    },
  },
};
