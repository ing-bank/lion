import { fixture as _fixture, expect, unsafeStatic, waitUntil, aTimeout } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import sinon from 'sinon';

import { LionPagination } from '@lion/ui/pagination.js';
import { getLocalizeManager } from '@lion/ui/localize-no-side-effects.js';
import { PaginationObject as DefaultPaginationObject } from '@lion/ui/pagination-test-helpers.js';
import { resolveSuiteTag } from '../../core/test-helpers/resolveSuiteTag.js';

/**
 * @typedef {import('@lion/ui/types/test-suites.js').SuiteElement} SuiteElement
 * @typedef {import('lit').TemplateResult} TemplateResult
 */

/**
 * Runs the `<lion-pagination>` behavioural suite. Pass `tagString` to run it against your own
 * registered element (see docs/guides/principles/test-suites.md).
 * `tagString`, `klass` and the older role tag keys are deprecated: pass `classes` instead (Lion
 * itself uses `classes` everywhere).
 * @param {import('@lion/ui/types/test-suites.js').SuiteConfig<
 *   {host: SuiteElement},
 *   {pageObjects?: {host?: typeof DefaultPaginationObject}}
 * >} [customConfig]
 */
export function runPaginationSuite({
  classes: { host = LionPagination } = {},
  pageObjects: { host: PaginationObject = DefaultPaginationObject } = {},
  tagString: legacyTagString,
} = {}) {
  const tag = unsafeStatic(resolveSuiteTag(host, legacyTagString));
  const fixture = /** @type {(arg: TemplateResult) => Promise<LionPagination>} */ (_fixture);

  /**
   * @param {LionPagination} el
   * @param {number} page
   */
  async function waitForPage(el, page) {
    await waitUntil(() => el.current === page, `Pagination did not navigate to page ${page}.`);
    await el.updateComplete;
  }

  describe('Pagination', () => {
    it('has states for count and current', async () => {
      const el = await fixture(html` <${tag} count="4"></${tag}> `);
      expect(el.getAttribute('count')).to.equal('4');
      expect(el.getAttribute('current')).to.equal('1');
      el.count = 8;
      el.current = 2;
      await el.updateComplete;
      expect(el.getAttribute('count')).to.equal('8');
      expect(el.getAttribute('current')).to.equal('2');
    });

    it('disables the previous button if on first page', async () => {
      const el = await fixture(html` <${tag} count="4"></${tag}> `);
      expect(new PaginationObject(el).previousButtonEl).to.has.attribute('disabled');
    });

    it('disables the next button if on last page', async () => {
      const el = await fixture(html` <${tag} count="4" current="4"></${tag}> `);
      expect(new PaginationObject(el).nextButtonEl).to.has.attribute('disabled');
    });

    describe('User interaction', () => {
      it('can go to previous page with previous button', async () => {
        const el = await fixture(html` <${tag} count="6" current="2"></${tag}> `);
        new PaginationObject(el).previousButtonEl.click();
        await waitForPage(el, 1);
        expect(el.current).to.equal(1);
      });

      it('can go to next page with next button', async () => {
        const el = await fixture(html` <${tag} count="6" current="2"></${tag}> `);
        new PaginationObject(el).nextButtonEl.click();
        await waitForPage(el, 3);
        expect(el.current).to.equal(3);
      });

      it('goes to the page when clicking on its button', async () => {
        const el = await fixture(html` <${tag} count="6" current="2"></${tag}> `);
        new PaginationObject(el).pageButtonEls[4].click();
        await waitForPage(el, 5);
        expect(el.current).to.equal(5);
      });

      it('fires current-changed event when interacting with the pagination', async () => {
        const changeSpy = sinon.spy();
        const el = await fixture(html`
          <${tag} count="6" current="2" @current-changed=${changeSpy}></${tag}>
        `);
        const paginationObject = new PaginationObject(el);
        paginationObject.previousButtonEl.click();
        await waitForPage(el, 1);
        expect(changeSpy.callCount, 'previous page click event count').to.equal(1);

        paginationObject.nextButtonEl.click();
        await waitForPage(el, 2);
        expect(changeSpy.callCount, 'next page click event count').to.equal(2);

        paginationObject.pageButtonEls[4].click();
        await waitForPage(el, 5);
        expect(changeSpy.callCount, 'page number click event count').to.equal(3);

        el.current = 3;
        await el.updateComplete;
        expect(changeSpy.callCount, 'programmatic page change event count').to.equal(4);
      });

      it('does NOT fire current-changed event when clicking on a current page number', async () => {
        const changeSpy = sinon.spy();
        const el = await fixture(html`
          <${tag} count="6" current="2" @current-changed=${changeSpy}></${tag}>
        `);
        const page2 = new PaginationObject(el).pageButtonEls.find(
          button => button.getAttribute('aria-current') === 'true',
        );
        if (!page2) {
          throw new Error('The current page button was not found.');
        }
        page2.click();
        await aTimeout(0);
        await el.updateComplete;
        expect(changeSpy.callCount, 'current page click event count').to.equal(0);
        expect(el.current).to.equal(2);
      });

      it('should announce next and previous page using `next()` and `previous()`', async () => {
        const el = await fixture(html` <${tag} count="6" current="2"></${tag}> `);
        const { pageButtonEls } = new PaginationObject(el);
        expect(pageButtonEls[1].getAttribute('aria-live')).to.equal('polite');
        el.next();
        await el.updateComplete;
        expect(pageButtonEls[2].getAttribute('aria-live')).to.equal('polite');
        expect(pageButtonEls[1].getAttribute('aria-live')).to.equal('off');
        el.previous();
        await el.updateComplete;
        expect(pageButtonEls[2].getAttribute('aria-live')).to.equal('off');
        expect(pageButtonEls[1].getAttribute('aria-live')).to.equal('polite');
      });

      it('should goto next and previous page using `next()` and `previous()`', async () => {
        const el = await fixture(html` <${tag} count="6" current="2"></${tag}> `);
        el.next();
        expect(el.current).to.equal(3);
        el.previous();
        expect(el.current).to.equal(2);
      });

      it('should goto first and last page using `first()` and `last()`', async () => {
        const el = await fixture(html` <${tag} count="5" current="2"></${tag}> `);
        expect(el.current).to.equal(2);
        el.first();
        expect(el.current).to.equal(1);
        el.last();
        expect(el.current).to.equal(5);
      });

      it('should goto 7 page using `goto()`', async () => {
        const el = await fixture(html` <${tag} count="10" current="2"></${tag}> `);
        expect(el.current).to.equal(2);
        el.goto(7);
        expect(el.current).to.equal(7);
      });
    });

    describe('Accessibility', () => {
      it('sets aria-current to the current page', async () => {
        const el = await fixture(html` <${tag} count="3"></${tag}> `);
        const { pageButtonEls } = new PaginationObject(el);
        expect(pageButtonEls[0].getAttribute('aria-current')).to.equal('true');
        expect(pageButtonEls[1].getAttribute('aria-current')).to.equal('false');
        expect(pageButtonEls[2].getAttribute('aria-current')).to.equal('false');

        el.current = 2;
        await el.updateComplete;
        expect(pageButtonEls[0].getAttribute('aria-current')).to.equal('false');
        expect(pageButtonEls[1].getAttribute('aria-current')).to.equal('true');
        expect(pageButtonEls[2].getAttribute('aria-current')).to.equal('false');
      });
    });

    describe('Ellipsis display', () => {
      it('should not show ellipsis when count is visiblePages + 1 (count=6, visiblePages=5)', async () => {
        const el = await fixture(html` <${tag} count="6" current="1"></${tag}> `);
        const navItems = Array.from(
          /** @type {ShadowRoot} */ (el.shadowRoot).querySelectorAll('li'),
        );
        // Check that no ellipsis is rendered (no <span> elements with '...')
        expect(new PaginationObject(el).ellipsisEls.length).to.equal(0);

        // There should be 8 nav items: previous button + 6 page buttons + next button
        expect(navItems.length).to.equal(8);
      });

      it('should not show ellipsis when count is visiblePages + 2 (count=7, visiblePages=5)', async () => {
        const el = await fixture(html` <${tag} count="7" current="1"></${tag}> `);
        // Check that no ellipsis is rendered (no <span> elements with '...')
        expect(new PaginationObject(el).ellipsisEls.length).to.equal(0);

        // There should be 9 nav items: previous button + 7 page buttons + next button
        const navItems = Array.from(
          /** @type {ShadowRoot} */ (el.shadowRoot).querySelectorAll('li'),
        );
        expect(navItems.length).to.equal(9);
      });

      it('should show ellipsis when count is visiblePages + 3 (count=8, visiblePages=5)', async () => {
        const el = await fixture(html` <${tag} count="8" current="1"></${tag}> `);
        // Check that ellipsis is rendered (should have <span> elements with '...')
        const spans = new PaginationObject(el).ellipsisEls;
        expect(spans.length).to.be.greaterThan(0);

        // Verify the ellipsis contains '...'
        const ellipsisText = Array.from(spans).map(span => span.textContent);
        expect(ellipsisText).to.include('...');
      });

      /** @param {LionPagination} el */
      const navItemTexts = el =>
        Array.from(/** @type {ShadowRoot} */ (el.shadowRoot).querySelectorAll('li'))
          .slice(1, -1) // skip the previous and next buttons
          .map(li => /** @type {string} */ (li.textContent).trim());

      it('shows the current page with its neighbours between two ellipses in the middle', async () => {
        const el = await fixture(html` <${tag} count="20" current="10"></${tag}> `);
        expect(navItemTexts(el)).to.deep.equal(['1', '...', '9', '10', '11', '...', '20']);
      });

      it('shows the last pages after one ellipsis near the end', async () => {
        const el = await fixture(html` <${tag} count="20" current="18"></${tag}> `);
        expect(navItemTexts(el)).to.deep.equal(['1', '...', '16', '17', '18', '19', '20']);
      });
    });

    describe('Locale switching', () => {
      const localizeManager = getLocalizeManager();
      let originalLocale = 'en-GB';

      beforeEach(() => {
        originalLocale = localizeManager.locale;
      });

      afterEach(async () => {
        localizeManager.locale = originalLocale;
        await localizeManager.loadingComplete;
      });

      it('loads localized navigation labels for all supported locales and falls back to English', async () => {
        const supportedLocales = [
          'bg-BG',
          'cs-CZ',
          'de-AT',
          'de-DE',
          'en-AU',
          'en-GB',
          'en-PH',
          'en-US',
          'es-ES',
          'fr-FR',
          'fr-BE',
          'hu-HU',
          'it-IT',
          'nl-BE',
          'nl-NL',
          'pl-PL',
          'ro-RO',
          'ru-RU',
          'sk-SK',
          'tr-TR',
          'uk-UA',
          'zh-CN',
        ];
        const el = await fixture(html`<${tag} count="5" current="2"></${tag}>`);
        const navLabel = () =>
          el.shadowRoot?.querySelector('nav[role="navigation"]')?.getAttribute('aria-label') ?? '';

        localizeManager.locale = 'en-GB';
        await localizeManager.loadingComplete;
        await el.updateComplete;
        const englishLabel = navLabel();
        expect(englishLabel).to.be.a('string').that.is.not.empty;

        for (const locale of supportedLocales) {
          localizeManager.locale = locale;
          // eslint-disable-next-line no-await-in-loop
          await localizeManager.loadingComplete;
          // eslint-disable-next-line no-await-in-loop
          await el.updateComplete;
          expect(navLabel(), locale).to.be.a('string').that.is.not.empty;
        }

        localizeManager.locale = 'xx-XX';
        await localizeManager.loadingComplete;
        await el.updateComplete;
        expect(navLabel()).to.equal(englishLabel);
      });
    });
  });
}
