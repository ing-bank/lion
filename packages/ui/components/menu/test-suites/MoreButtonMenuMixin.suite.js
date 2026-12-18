import { LitElement } from 'lit';
import { expect, html, fixture as _fixture, unsafeStatic, defineCE } from '@open-wc/testing';
import { sendMouse, resetMouse } from '@web/test-runner-commands';
import sinon from 'sinon';
import { getDeepActiveElement } from '@lion/ui/overlays.js';
import { InteractiveListMixin } from '../src/InteractiveListMixin.js';
import { resolveSuiteTag } from '../../core/test-helpers/resolveSuiteTag.js';

class InteractiveListClass extends InteractiveListMixin(LitElement) {}

/**
 * @typedef {import('../types/InteractiveListMixinTypes.js').InteractiveListItemRole} InteractiveListItemRole
 */

/**
 * @typedef {import('../src/LionMenu.js').LionMenu} LionMenu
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
export function runMoreButtonMenuMixinSuite({ classes = {}, tagString: legacyTagString } = {}) {
  const tagString = resolveSuiteTag(classes?.host, legacyTagString, InteractiveListClass);
  const tag = unsafeStatic(tagString);

  describe('MoreButtonMenuMixin', () => {
    describe('Overflow handling', () => {
      /** @type {import('sinon').SinonFakeTimers | null} */
      let clock = null;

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
        sinon.restore();
        await resetMouse();
      });

      it('should show no More button when all items fit', async () => {
        const el = await fixture(html`
          <${tag} name="foo" ._activeMode="${'tabbable-disclosure'}" .itemWrap="${true}" 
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
            .itemWrap="${true}"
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
        const el = await fixture(html`
          <${tag} 
            .itemWrap="${true}"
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
        const labels = getDirectListItemsUnderMoreButtonMenu(el).map(
          item => item.textContent?.trim() ?? '',
        );
        expect(labels).to.deep.equal(['Item 3', 'Item 4']);
      });

      it('should focus more button menu container when clicking on `More` button', async () => {
        const el = await fixture(html`
          <${tag} 
            .itemWrap="${true}"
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
        const el = await fixture(html`
          <${tag} 
            .itemWrap="${true}"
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
        expect(isMoreButtonMenuShown(el)).to.equal(false);
        await clickOnMoreButton(el);
        expect(isMoreButtonMenuShown(el)).to.equal(true);
        await clickOnMoreButton(el);
        expect(isMoreButtonMenuShown(el)).to.equal(false);
      });

      it('should remove `More` button when making font smaller', async () => {
        const el = await fixture(html`
          <${tag} name="foo" ._activeMode="${'tabbable-disclosure'}" .itemWrap="${true}" 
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
        const el = await fixture(html`
          <${tag} 
            .itemWrap="${true}"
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

      /**
       * @param {{ withTrailingComments?: boolean }} [opts]
       * @returns {Promise<LionMenu>}
       */
      const createMoreButtonMenuFixture = ({ withTrailingComments = false } = {}) =>
        fixture(html`
          <${tag}
            .itemWrap="${true}"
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
            ${
              withTrailingComments
                ? html`<!---->
                    <div role="listitem" id="item4" style="min-width: 50px; max-width: 50px;">
                      <a href="#">Item 4</a>
                    </div>
                    <!---->`
                : html`
                    <div role="listitem" id="item4" style="min-width: 50px; max-width: 50px;">
                      <a href="#">Item 4</a>
                    </div>
                  `
            }
            <div slot="more-button" style="min-width: 50px; max-width: 50px;">
              <button>More</button>
            </div>
          </${tag}>
        `);

      it('moves overflowing items back to main menu when container widens', async () => {
        const el = await createMoreButtonMenuFixture();
        await waitResizeEventDebounce(el);
        expect(isMoreButtonShown(el)).to.equal(true);
        expect(getDirectListItemsUnderMoreButtonMenu(el).length).to.equal(2);

        el.style.minWidth = '300px';
        el.style.maxWidth = '300px';
        window.dispatchEvent(new Event('resize'));
        await waitResizeEventDebounce(el);

        expect(isMoreButtonShown(el)).to.equal(false);
        expect(getDirectListItemsUnderMoreButtonMenu(el).length).to.equal(0);
        expect(getDirectListItemsUnderMainMenu(el).length).to.equal(4);
      });

      it('moves adjacent empty comment nodes together with overflowing items and preserves them on restore', async () => {
        const el = await createMoreButtonMenuFixture({ withTrailingComments: true });
        await waitResizeEventDebounce(el);

        const moreMenu = getMoreButtonMenu(el);
        const commentNodesInMoreMenu = Array.from(moreMenu?.childNodes ?? []).filter(
          n => n.nodeType === Node.COMMENT_NODE && n.nodeValue === '',
        );
        expect(commentNodesInMoreMenu.length).to.equal(2);

        el.style.minWidth = '300px';
        el.style.maxWidth = '300px';
        window.dispatchEvent(new Event('resize'));
        await waitResizeEventDebounce(el);

        const mainList = el.querySelector('[slot="list"]');
        const commentNodesInMainList = Array.from(mainList?.childNodes ?? []).filter(
          n => n.nodeType === Node.COMMENT_NODE && n.nodeValue === '',
        );
        expect(commentNodesInMainList.length).to.equal(2);
      });

      it('debounces rapid resize events and cancels pending resize work on disconnect', async () => {
        const el = await createMoreButtonMenuFixture();
        await waitResizeEventDebounce(el);
        expect(isMoreButtonShown(el)).to.equal(true);

        el.style.minWidth = '300px';
        el.style.maxWidth = '300px';
        window.dispatchEvent(new Event('resize'));
        clock?.tick(20);
        // Second resize while timeout is pending should not reset the 50ms debounce timer
        window.dispatchEvent(new Event('resize'));
        expect(isMoreButtonShown(el)).to.equal(true);

        // 35ms later (55ms total from first resize) the single debounced resize completes
        clock?.tick(35);
        expect(isMoreButtonShown(el)).to.equal(false);
        expect(getDirectListItemsUnderMainMenu(el).length).to.equal(4);

        el.style.minWidth = '170px';
        el.style.maxWidth = '170px';
        window.dispatchEvent(new Event('resize'));
        el.remove();
        clock?.tick(200);
        expect(isMoreButtonShown(el)).to.equal(false);
        expect(getDirectListItemsUnderMainMenu(el).length).to.equal(4);
        expect(getDirectListItemsUnderMoreButtonMenu(el).length).to.equal(0);
      });

      it('closes More menu when focus moves into a shadow DOM element outside it', async () => {
        class ShadowButtonHost extends LitElement {
          render() {
            return html`<button>Shadow button</button>`;
          }
        }
        const shadowTag = unsafeStatic(defineCE(ShadowButtonHost));

        const el = await createMoreButtonMenuFixture();
        const shadowHost = /** @type {LitElement} */ (
          await _fixture(html`<${shadowTag}></${shadowTag}>`)
        );
        await shadowHost.updateComplete;
        const shadowBtn = /** @type {HTMLButtonElement} */ (
          shadowHost.shadowRoot?.querySelector('button')
        );

        await waitResizeEventDebounce(el);
        await clickOnMoreButton(el);
        expect(isMoreButtonMenuShown(el)).to.equal(true);

        shadowBtn.focus();
        clock?.tick(100);
        expect(isMoreButtonMenuShown(el)).to.equal(false);
        expect(getMoreButton(el)?.getAttribute('aria-expanded')).to.equal('false');
        expect(document.activeElement).to.equal(shadowHost);
        expect(shadowHost.shadowRoot?.activeElement).to.equal(shadowBtn);
      });
    });
  });
}
