import { expect, html, fixture as _fixture, unsafeStatic } from '@open-wc/testing';
import { sendMouse, resetMouse, setViewport } from '@web/test-runner-commands';
import sinon from 'sinon';
import { getDeepActiveElement } from '@lion/ui/overlays.js';

import { LionMenu } from '../src/LionMenu.js';
import { resolveSuiteTag } from '../../core/test-helpers/resolveSuiteTag.js';

/**
 * @typedef {import('../types/InteractiveListMixinTypes.js').InteractiveListItemRole} InteractiveListItemRole
 */

/**
 * @typedef {import('lit').TemplateResult} TemplateResult
 *
 */

const fixture = /** @type {(arg: TemplateResult) => Promise<LionMenu>} */ (_fixture);

const l1Config = {
  isBar: true,
  hasFullWidthFlyout: true,
  openableConfig: {
    // We want disclosure behavior
    placementMode: 'custom',
    // N.B. we don't have an invoker...
    isActivated: false,
    inheritsReferenceWidth: 'none',
    elementToFocusOnShow: true,
  },
};

/**
 * @typedef {import('@lion/ui/types/test-suites.js').SuiteElement} SuiteElement
 * @param {import('@lion/ui/types/test-suites.js').SuiteConfig<{host: SuiteElement}>} [customConfig]
 */
export function runOverflowListMixinSuite({ classes = {}, tagString: legacyTagString } = {}) {
  const tagString = resolveSuiteTag(classes?.host, legacyTagString, LionMenu);
  const tag = unsafeStatic(tagString);

  describe('OverflowListMixin', () => {
    /** @type {import('sinon').SinonFakeTimers | null} */
    let clock = null;

    /** @param {HTMLElement & { updateComplete: Promise<unknown> }} el */
    const waitResizeEventDebounce = async el => {
      await el.updateComplete;
      // wait for resize event debouncer
      clock?.tick(55);
    };

    beforeEach(() => {
      clock = sinon.useFakeTimers({
        shouldAdvanceTime: true,
      });
    });
    afterEach(async () => {
      clock?.restore();
    });

    describe('Overflow type is scrollable', () => {
      it('does not set overflowing by default', async () => {
        const el = await fixture(html`
          <${tag} axis="inline" .overflowStrategy="${'scroll-bar'}">
            <div role="listitem" id="item-0">
              <button data-invoker>Item 0</button>
            </div>
            <div role="listitem" id="item-1">
              <a href="#baz">Item 1</a>
            </div>
            <div role="listitem" id="item-2">
              <a href="#foobar">Item 2</a>
            </div>
          </${tag}>
        `);
        await waitResizeEventDebounce(el);
        await el.updateComplete;
        expect(el.hasAttribute('overflowing')).to.be.false;
      });

      it('sets overflowing when not enough width available', async () => {
        await setViewport({ width: 200, height: 640 });
        const el = await fixture(html`
          <${tag}
            .overflowStrategy="${'scroll-bar'}"
            ?data-has-full-width-flyout="${l1Config.hasFullWidthFlyout}"
            .config="${l1Config.openableConfig}"
            .bar="${l1Config.isBar}"
            ._activeMode="${'tabbable-disclosure'}"
          >
            <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 1</a>
            </div>
            <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 2</a>
            </div>
            <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 3</a>
            </div>
            <div role="listitem" id="item4" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 4</a>
            </div>
            <div role="listitem" id="item5" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 5</a>
            </div>
            <div role="listitem" id="item6" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 6</a>
            </div>
            <div role="listitem" id="item7" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 7</a>
            </div>
            <div role="listitem" id="item8" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 8</a>
            </div>
          </${tag}>
        `);
        await waitResizeEventDebounce(el);
        await el.updateComplete;
        expect(el?.hasAttribute('overflowing')).to.be.true;
      });
    });

    describe('Overflow type is more-menu', () => {
      /** @param {HTMLElement} el */
      const isMoreButtonShown = el => {
        const wrapper = /** @type {HTMLElement | null} */ (
          el.querySelector('[data-more-button-wrapper]')
        );
        return wrapper?.style.display !== 'none';
      };

      /** @param {HTMLElement} el */
      const isMoreButtonMenuShown = el => {
        const menu = el.querySelector('[data-more-button-menu]');
        return menu ? getComputedStyle(menu).width !== '0px' : false;
      };

      /** @param {HTMLElement} el */
      const getMoreButton = el =>
        /** @type {HTMLElement | null} */ (el.querySelector('[data-more-button]'));
      /** @param {HTMLElement} el */
      const getMoreButtonMenu = el => el.querySelector('[data-more-button-menu]');

      /**
       * @param {HTMLElement} element
       */
      function getCoordinates(element) {
        const { x, y, height } = element.getBoundingClientRect();

        return {
          x: Math.floor(x + window.pageXOffset),
          y: Math.floor(y + window.pageYOffset + height / 2),
        };
      }
      /** @param {HTMLElement} el */
      const clickOnMoreButton = async el => {
        const moreButton = getMoreButton(el);
        if (!moreButton) {
          return;
        }
        const { x, y } = getCoordinates(moreButton);
        await sendMouse({ type: 'click', position: [x, y] });
        clock?.tick(100);
      };

      /** @param {HTMLElement} el */
      const getDirectListItemsUnderMoreButtonMenu = el => [
        ...Array.from(
          el.querySelectorAll('[data-more-button-menu] > [role="listitem"]'),
          item => /** @type {HTMLElement} */ (item),
        ),
      ];

      /** @param {HTMLElement} el */
      const getDirectListItemsUnderMainMenu = el => [
        ...Array.from(
          el.querySelectorAll('[slot="list"] > [role="listitem"]'),
          item => /** @type {HTMLElement} */ (item),
        ),
      ];

      afterEach(async () => {
        await resetMouse();
      });

      it('should show no More button when all items fit', async () => {
        const el = await fixture(html`
          <${tag} name="foo" ._activeMode="${'tabbable-disclosure'}" .overflowStrategy="${'more-menu'}"
            data-has-full-width-flyout axis="inline" style="min-width: 170px; max-width: 170px;">
            <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 1</a>
            </div>
            <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 2</a>
            </div>
            <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 3</a>
            </div>
            <div slot="more-button" style="min-width: 50px; max-width: 50px;">
              <button>More</button>
            </div>
          </${tag}>
        `);
        await waitResizeEventDebounce(el);
        // 3 items is 150px. They fit into 170px parent
        expect(isMoreButtonShown(el)).to.equal(false);
      });

      it('should show  More button when not all items fit', async () => {
        const el = await fixture(html`
          <${tag} 
            .overflowStrategy="${'more-menu'}"
            ?data-has-full-width-flyout="${l1Config.hasFullWidthFlyout}"
            .config="${l1Config.openableConfig}"
            .bar="${l1Config.isBar}"
            ._activeMode="${'tabbable-disclosure'}" 
            style="min-width: 170px; max-width: 170px;"            
          >
            <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 1</a>
            </div>
            <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 2</a>
            </div>
            <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 3</a>
            </div>
            <div role="listitem" id="item4" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 4</a>
            </div>
            <div slot="more-button" style="min-width: 50px; max-width: 50px;">
              <button>More</button>
            </div>
          </${tag}>
          <style>
            [axis='inline'] ::slotted([slot='list']) {
              display: flex;
            }
          </style>
        `);

        await waitResizeEventDebounce(el);
        // 4 items is 200px. They don't fit into 170px parent. So More button should be shown
        expect(isMoreButtonShown(el)).to.equal(true);
      });

      it('should show 2 items when clicking on `More` button', async () => {
        await setViewport({ width: 200, height: 640 });
        const el = await fixture(html`
          <${tag} 
            .overflowStrategy="${'more-menu'}"
            ?data-has-full-width-flyout="${l1Config.hasFullWidthFlyout}"
            .config="${l1Config.openableConfig}"
            .bar="${l1Config.isBar}"
            ._activeMode="${'tabbable-disclosure'}" 
          >          
            <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 1</a>
            </div>
            <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 2</a>
            </div>
            <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 3</a>
            </div>
            <div role="listitem" id="item4" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 4</a>
            </div>
            <div slot="more-button" style="min-width: 50px; max-width: 50px;">
              <button>More</button>
            </div>
          </${tag}>
        `);

        await waitResizeEventDebounce(el);
        await clickOnMoreButton(el);

        expect(isMoreButtonMenuShown(el)).to.equal(true);
        const labels = getDirectListItemsUnderMoreButtonMenu(el).map(
          item => item.textContent?.trim() ?? '',
        );
        expect(labels).to.deep.equal(['Item 3', 'Item 4']);
      });

      it('should focus more button menu container when clicking on `More` button', async () => {
        const el = await fixture(html`
          <${tag} 
            .overflowStrategy="${'more-menu'}"
            ?data-has-full-width-flyout="${l1Config.hasFullWidthFlyout}"
            .config="${l1Config.openableConfig}"
            .bar="${l1Config.isBar}"
            ._activeMode="${'tabbable-disclosure'}" 
            style="min-width: 170px; max-width: 170px;"            
          >          
            <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 1</a>
            </div>
            <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 2</a>
            </div>
            <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 3</a>
            </div>
            <div role="listitem" id="item4" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 4</a>
            </div>
            <div slot="more-button" style="min-width: 50px; max-width: 50px;">
              <button>More</button>
            </div>
          </${tag}>
        `);

        await waitResizeEventDebounce(el);
        await clickOnMoreButton(el);

        expect(isMoreButtonMenuShown(el)).to.equal(true);
        expect(getDeepActiveElement() === getMoreButtonMenu(el)).to.equal(true);
      });

      it('should open and then close More button menu when clicking 2 times on the More button', async () => {
        await setViewport({ width: 200, height: 640 });
        const el = await fixture(html`
          <${tag} 
            .overflowStrategy="${'more-menu'}"
            ?data-has-full-width-flyout="${l1Config.hasFullWidthFlyout}"
            .config="${l1Config.openableConfig}"
            .bar="${l1Config.isBar}"
            ._activeMode="${'tabbable-disclosure'}" 
          > 
            <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 1</a>
            </div>
            <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 2</a>
            </div>
            <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 3</a>
            </div>
            <div role="listitem" id="item4" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 4</a>
            </div>
            <div slot="more-button" style="min-width: 50px; max-width: 50px;">
              <button>More</button>
            </div>
          </${tag}>
        `);

        await waitResizeEventDebounce(el);
        expect(isMoreButtonMenuShown(el)).to.equal(false);
        await clickOnMoreButton(el);
        expect(isMoreButtonMenuShown(el)).to.equal(true);
        await clickOnMoreButton(el);
        expect(isMoreButtonMenuShown(el)).to.equal(false);
      });

      it('should remove `More` button when making font smaller', async () => {
        const el = await fixture(html`
          <${tag} name="foo" ._activeMode="${'tabbable-disclosure'}" .overflowStrategy="${'more-menu'}"
            data-has-full-width-flyout axis="inline" style="min-width: 170px; max-width: 170px;">
            <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 1</a>
            </div>
            <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 2</a>
            </div>
            <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 3</a>
            </div>
            <div slot="more-button" style="min-width: 50px; max-width: 50px;">
              <button>More</button>
            </div>
          </${tag}>
        `);
        await waitResizeEventDebounce(el);

        /**
         * Make font smaller for first level items to force
         * the menu render all 4 items and no `More` button
         */
        getDirectListItemsUnderMainMenu(el).forEach(item => {
          // eslint-disable-next-line no-param-reassign
          item.style.fontSize = '12px';
        });
        el?.dispatchEvent(new CustomEvent('resize', { composed: true, bubbles: true }));
        await waitResizeEventDebounce(el);
        expect(isMoreButtonShown(el)).to.equal(false);
      });

      it('should add `More` button when making font larger', async () => {
        await setViewport({ width: 200, height: 640 });
        const el = await fixture(html`
          <${tag} 
            .overflowStrategy="${'more-menu'}"
            ?data-has-full-width-flyout="${l1Config.hasFullWidthFlyout}"
            .config="${l1Config.openableConfig}"
            .bar="${l1Config.isBar}"
            ._activeMode="${'tabbable-disclosure'}" 
          > 
            <div role="listitem" id="item1" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 1</a>
            </div>
            <div role="listitem" id="item2" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 2</a>
            </div>
            <div role="listitem" id="item3" style="min-width: 50px; max-width: 50px;">
              <a href="#">Item 3</a>
            </div>
            <div slot="more-button" style="min-width: 50px; max-width: 50px;">
              <button>More</button>
            </div>
          </${tag}>
        `);
        await waitResizeEventDebounce(el);

        expect(getDirectListItemsUnderMainMenu(el).length).to.equal(3);
        /**
         * Make font larger for first level items to force
         * the More button to appear
         */
        getDirectListItemsUnderMainMenu(el).forEach(item => {
          // eslint-disable-next-line no-param-reassign
          item.style.fontSize = '40px';
        });
        el?.dispatchEvent(new CustomEvent('resize', { composed: true, bubbles: true }));
        await waitResizeEventDebounce(el);
        expect(isMoreButtonShown(el)).to.equal(true);
      });
    });
  });
}
