import {
  unsafeStatic,
  fixtureSync,
  nextFrame,
  aTimeout,
  defineCE,
  fixture,
  expect,
  html,
  waitUntil,
} from '@open-wc/testing';
import { overlays as overlaysManager, OverlayController } from '@lion/ui/overlays.js';
import { sendKeys } from '@web/test-runner-commands';
import { browserDetection } from '@lion/ui/core.js';
import { cache } from 'lit/directives/cache.js';
import { LitElement } from 'lit';
import sinon from 'sinon';
import { isElementVisible } from '../../core/test-helpers/isElementVisible.js';

/**
 * @typedef {import('../types/OverlayMixinTypes.js').DefineOverlayConfig} DefineOverlayConfig
 * @typedef {LitElement & OverlayHost & {_overlayCtrl:OverlayController}} OverlayEl
 * @typedef {import('../types/OverlayMixinTypes.js').OverlayMixin} OverlayMixin
 * @typedef {import('../types/OverlayMixinTypes.js').OverlayHost} OverlayHost
 * @typedef {import('../types/OverlayConfig.js').OverlayConfig} OverlayConfig
 */

function getGlobalOverlayCtrls() {
  return overlaysManager.list;
}

function resetOverlaysManager() {
  overlaysManager.list.forEach(overlayCtrl => overlaysManager.remove(overlayCtrl));
}

/**
 * A small wrapper function that closely mimics an escape press from a user
 * (prevents common mistakes like no bubbling or keydown)
 * @param {HTMLElement|Document} element
 */
async function mimicEscapePress(element) {
  // Make sure that the element inside the dialog is focusable (and cleanup after)
  if (element instanceof HTMLElement) {
    const { tabIndex: tabIndexBefore } = element;
    // eslint-disable-next-line no-param-reassign
    element.tabIndex = -1;
    element.focus();
    // eslint-disable-next-line no-param-reassign
    element.tabIndex = tabIndexBefore; // make sure element is focusable
  }

  // Send the event
  await sendKeys({ press: 'Escape' });
  // Wait for at least a microtask, so that possible property effects are performed
  await aTimeout(0);
}

/**
 * @param {{tagString:string, tag: object, suffix?:string}} config
 */
export function runOverlayMixinSuite({ tagString, tag, suffix = '' }) {
  describe(`OverlayMixin${suffix}`, () => {
    it('should not be opened by default', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag}>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      expect(el.opened).to.be.false;
      expect(el._overlayCtrl.isShown).to.be.false;
    });

    it('syncs opened to overlayController', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag}>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      el.opened = true;
      await el.updateComplete;
      await el._overlayCtrl._showComplete;
      expect(el.opened).to.be.true;
      expect(el._overlayCtrl.isShown).to.be.true;

      el.opened = false;
      await el.updateComplete;
      await el._overlayCtrl._hideComplete;
      expect(el.opened).to.be.false;
      expect(el._overlayCtrl.isShown).to.be.false;
    });

    it('syncs OverlayController to opened', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag}>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      expect(el.opened).to.be.false;
      await el._overlayCtrl.show();
      expect(el.opened).to.be.true;

      await el._overlayCtrl.hide();
      expect(el.opened).to.be.false;
    });

    /**
     * In case OverlayMixin has a handler for Escape which sets `opened` to `false`,
     * make sure it does not conflict with the Escape handler in OverlayController.
     * */
    it('syncs opened between overlayController and OverlayMixin on Escape', async () => {
      const config = { hidesOnEsc: true };
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} id="main-dialog" .config="${config}">
          <div slot="content" id="mainContent">
            open nested overlay:
            <${tag} id="sub-dialog" .config="${config}">
              <div slot="content" id="nestedContent">
                <input id="nestedContentInput">
              </div>
              <button slot="invoker" id="nestedInvoker">nested invoker button</button>
            </${tag}>
          </div>
          <button slot="invoker" id="mainInvoker">invoker button</button>
        </${tag}>
      `)
      );
      await el.updateComplete;
      const subDialog = /** @type {OverlayEl} */ (el.querySelector('#sub-dialog'));
      const nestedContentInput = /** @type {OverlayEl} */ (el.querySelector('#nestedContentInput'));

      // Note, OverlayController has Escape key listener added to "#nestedContent".
      // And the sub-dialog adds the Escape key listener to "#nestedContentInput" which is a child evelement of "#nestedContent"
      // In this case when "#nestedContentInput" is focused and Escape is pressed, the listener of "#nestedContentInput"
      // is always called before the listener set for "#nestedContent" inside OverlayController.
      // This way we check the scenario when OverlayController's `hide()` is called first from
      // The OverlayMixin and it does not prevent OverlayController `hidesOnEsc` handler from being called
      nestedContentInput?.addEventListener('keyup', (/** @type {* & KeyboardEvent} */ event) => {
        if (event.key === 'Escape') {
          subDialog.opened = false;
        }
      });

      el.opened = true;
      await el.updateComplete;
      await el._overlayCtrl._showComplete;
      expect(el.opened).to.be.true;
      expect(el._overlayCtrl.isShown).to.be.true;

      subDialog.opened = true;
      await subDialog.updateComplete;
      await subDialog._overlayCtrl._showComplete;
      expect(subDialog.opened).to.be.true;
      expect(subDialog._overlayCtrl.isShown).to.be.true;

      await mimicEscapePress(nestedContentInput);
      expect(subDialog.opened).to.be.false;
      expect(subDialog._overlayCtrl.isShown).to.be.false;
      expect(el.opened).to.be.true;
      expect(el._overlayCtrl.isShown).to.be.true;
    });

    // TODO: put this tests in OverlayController.test.js instead?
    it('does not change the body size when opened', async () => {
      const parentNode = document.createElement('div');
      parentNode.setAttribute('style', 'height: 10000px; width: 10000px;');
      const elWithBigParent = /** @type {OverlayEl} */ (
        await fixture(
          html`
        <${tag}>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `,
          { parentNode },
        )
      );

      // For now, we skip this test for MacSafari, since the body.overlays-scroll-lock-ios-fix
      // class results in a scrollbar when preventsScroll is true.
      // However, fully functioning interacive elements (input fields) in the dialog are more important
      if (browserDetection.isMacSafari && elWithBigParent._overlayCtrl.preventsScroll) {
        return;
      }

      const elWithBigParentOffsetParent = /** @type {HTMLElement} */ (
        elWithBigParent?.offsetParent
      );

      const { offsetWidth, offsetHeight } = elWithBigParentOffsetParent;

      await elWithBigParent._overlayCtrl.show();

      expect(elWithBigParent.opened).to.be.true;
      expect(elWithBigParentOffsetParent.offsetWidth).to.equal(offsetWidth);
      expect(elWithBigParentOffsetParent.offsetHeight).to.equal(offsetHeight);
      await elWithBigParent._overlayCtrl.hide();
      expect(elWithBigParentOffsetParent.offsetWidth).to.equal(offsetWidth);
      expect(elWithBigParentOffsetParent.offsetHeight).to.equal(offsetHeight);
    });

    it('should respond to initially and dynamically setting the config', async () => {
      const itEl = /** @type {OverlayEl} */ (
        await fixture(html`
          <${tag} .config=${{ trapsKeyboardFocus: false, viewportConfig: { placement: 'top' } }}>
            <div slot="content">content of the overlay</div>
            <button slot="invoker">invoker button</button>
          </${tag}>
        `)
      );
      itEl.opened = true;
      await itEl.updateComplete;
      expect(itEl._overlayCtrl.trapsKeyboardFocus).to.be.false;

      await nextFrame();
      itEl.config = { viewportConfig: { placement: 'left' } };
      expect(itEl._overlayCtrl.viewportConfig.placement).to.equal('left');
    });

    it('fires "opened-changed" event on hide', async () => {
      const spy = sinon.spy();
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} @opened-changed="${spy}">
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      expect(spy).not.to.have.been.called;
      await el._overlayCtrl.show();
      await el.updateComplete;
      expect(spy.callCount).to.equal(1);
      expect(el.opened).to.be.true;
      el.opened = true;
      await el.updateComplete;
      expect(spy.callCount).to.equal(1);
      await el._overlayCtrl.hide();
      await el.updateComplete;
      expect(spy.callCount).to.equal(2);
      expect(el.opened).to.be.false;
    });

    it('fires "before-closed" event on hide', async () => {
      const beforeSpy = sinon.spy();
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} @before-closed="${beforeSpy}" opened>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      // Wait until it's done opening (handling features is async)
      await nextFrame();
      expect(beforeSpy).not.to.have.been.called;
      await el._overlayCtrl.hide();
      expect(beforeSpy).to.have.been.called;
      expect(el.opened).to.be.false;
    });

    it('fires before-opened" event on show', async () => {
      const beforeSpy = sinon.spy();
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} @before-opened="${beforeSpy}">
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      expect(beforeSpy).not.to.have.been.called;
      await el._overlayCtrl.show();
      expect(beforeSpy).to.have.been.called;
      expect(el.opened).to.be.true;
    });

    it('allows to call "preventDefault()" on "before-opened"/"before-closed" events', async () => {
      function preventer(/** @type Event */ ev) {
        ev.preventDefault();
      }
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} @before-opened="${preventer}" @before-closed="${preventer}">
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      /** @type {HTMLElement} */ (el.querySelector('[slot="invoker"]')).click();
      await nextFrame();
      expect(el.opened).to.be.false;

      // Also, the opened state should be synced back to that of the OverlayController
      el.opened = true;
      expect(el.opened).to.be.true;
      await nextFrame();
      expect(el.opened).to.be.false;
    });

    it('stays opened when "before-closed" is prevented', async () => {
      function preventer(/** @type Event */ ev) {
        ev.preventDefault();
      }
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} opened @before-closed="${preventer}">
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      await el._overlayCtrl._showComplete;
      expect(el._overlayCtrl.isShown).to.be.true;

      el.opened = false;
      await el.updateComplete;
      await el._overlayCtrl._hideComplete;
      await el.updateComplete;
      expect(el.opened).to.be.true;
      expect(el._overlayCtrl.isShown).to.be.true;

      await el._overlayCtrl.hide();
      await el.updateComplete;
      expect(el.opened).to.be.true;
      expect(el._overlayCtrl.isShown).to.be.true;
    });

    describe('Invoker lookup', () => {
      it('uses an element with [data-invoker][for] that references its id', async () => {
        const wrapper = await fixture(html`
          <div>
            <button data-invoker for="overlay-with-for">invoker</button>
            <p>unrelated</p>
            <${tag} id="overlay-with-for">
              <div slot="content">content of the overlay</div>
            </${tag}>
          </div>
        `);
        const el = /** @type {OverlayEl} */ (wrapper.querySelector('#overlay-with-for'));
        await el.updateComplete;
        expect(el._overlayCtrl.invokerNode).to.equal(wrapper.querySelector('[data-invoker]'));
      });

      it('uses a preceding sibling with [data-invoker]', async () => {
        const wrapper = await fixture(html`
          <div>
            <button data-invoker>invoker</button>
            <${tag}>
              <div slot="content">content of the overlay</div>
            </${tag}>
          </div>
        `);
        const el = /** @type {OverlayEl} */ (wrapper.querySelector(tagString));
        await el.updateComplete;
        expect(el._overlayCtrl.invokerNode).to.equal(wrapper.querySelector('[data-invoker]'));
      });

      it('ignores a preceding sibling without [data-invoker]', async () => {
        const wrapper = await fixture(html`
          <div>
            <button>not an invoker</button>
            <${tag}>
              <div slot="content">content of the overlay</div>
            </${tag}>
          </div>
        `);
        const el = /** @type {OverlayEl} */ (wrapper.querySelector(tagString));
        await el.updateComplete;
        expect(el._overlayCtrl.invokerNode).to.be.undefined;
      });

      it('prioritizes [slot=invoker] over [data-invoker][for] over a [data-invoker] sibling', async () => {
        const wrapper = await fixture(html`
          <div>
            <button data-invoker for="overlay-a" id="for-a">for a</button>
            <button data-invoker for="overlay-b" id="for-b">for b</button>
            <button data-invoker id="sibling-a">sibling a</button>
            <${tag} id="overlay-a">
              <button slot="invoker" id="slotted-a">slotted a</button>
              <div slot="content">content of the overlay</div>
            </${tag}>
            <button data-invoker id="sibling-b">sibling b</button>
            <${tag} id="overlay-b">
              <div slot="content">content of the overlay</div>
            </${tag}>
          </div>
        `);
        const elA = /** @type {OverlayEl} */ (wrapper.querySelector('#overlay-a'));
        const elB = /** @type {OverlayEl} */ (wrapper.querySelector('#overlay-b'));
        await elA.updateComplete;
        await elB.updateComplete;
        expect(elA._overlayCtrl.invokerNode).to.equal(wrapper.querySelector('#slotted-a'));
        expect(elB._overlayCtrl.invokerNode).to.equal(wrapper.querySelector('#for-b'));
      });

      it('looks up [data-invoker][for] within its own shadow root', async () => {
        const decoy = await fixture(html`
          <button data-invoker for="overlay-in-shadow">decoy in document</button>
        `);
        const host = /** @type {HTMLElement} */ (fixtureSync(html`<div></div>`));
        const shadowRoot = host.attachShadow({ mode: 'open' });
        shadowRoot.innerHTML = `
          <button data-invoker for="overlay-in-shadow">invoker in shadow root</button>
          <${tagString} id="overlay-in-shadow">
            <div slot="content">content of the overlay</div>
          </${tagString}>
        `;
        const el = /** @type {OverlayEl} */ (shadowRoot.querySelector('#overlay-in-shadow'));
        await el.updateComplete;
        const invokerInShadow = shadowRoot.querySelector('[data-invoker]');
        expect(el._overlayCtrl.invokerNode).to.equal(invokerInShadow);
        expect(el._overlayCtrl.invokerNode).to.not.equal(decoy);
      });
    });

    it('hides content on "close-overlay" event within the content ', async () => {
      function sendCloseEvent(/** @type {Event} */ e) {
        e.target?.dispatchEvent(new Event('close-overlay', { bubbles: true }));
      }

      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} opened>
          <div slot="content">
            content of the overlay
            <button @click=${sendCloseEvent}>close</button>
          </div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      // @ts-ignore
      el.querySelector('[slot=content] button').click();
      await el._overlayCtrl._hideComplete;
      expect(el.opened).to.be.false;
    });

    // See https://github.com/ing-bank/lion/discussions/1095
    it('exposes "open()", "close()" and "toggle()" methods', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      expect(el.opened).to.be.false;
      el.open();
      await nextFrame();
      expect(el.opened).to.be.true;

      el.close();
      await nextFrame();
      expect(el.opened).to.be.false;

      el.toggle();
      await nextFrame();
      expect(el.opened).to.be.true;

      el.toggle();
      await nextFrame();
      expect(el.opened).to.be.false;
    });

    it('exposes "repositionOverlay()" method', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} opened .config="${{ placementMode: 'local' }}">
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      await OverlayController.popperModule;
      // @ts-ignore [popper-instance-access-in-test]
      const updateSpy = sinon.spy(el._overlayCtrl._popper, 'update');
      el.repositionOverlay();
      expect(updateSpy.callCount).to.equal(1);

      if (!el._overlayCtrl.isTooltip) {
        el.config = { ...el.config, placementMode: 'global' };
        el.repositionOverlay();
        expect(updateSpy.callCount).to.equal(1);
      }
    });

    /** See: https://github.com/ing-bank/lion/issues/1075 */
    it('stays open after config update', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      el.open();
      await el._overlayCtrl._showComplete;

      el.config = { ...el.config, hidesOnOutsideClick: !el.config.hidesOnOutsideClick };
      await nextFrame();
      expect(el.opened).to.be.true;
      expect(getComputedStyle(el._overlayCtrl.contentWrapperNode).display).not.to.equal('none');
    });

    it('does not run setup when disconnected', async () => {
      const el = /** @type {OverlayEl} */ (
        fixtureSync(html`
        <${tag}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );

      const parentOfEl = /** @type {HTMLDivElement} */ (el.parentElement);

      // @ts-expect-error [allow-protected-in-tests]
      const setupSpy = sinon.spy(el, '_setupOverlayCtrl');
      // In some client apps, this sync disconnect happens...
      parentOfEl.removeChild(el);
      await el.updateComplete;
      expect(setupSpy.callCount).to.equal(0);

      // Now add el again...
      parentOfEl.appendChild(el);
      await el.updateComplete;
      expect(setupSpy.callCount).to.equal(1);

      setupSpy.restore();
    });

    /** Prevent unnecessary reset side effects, such as show animation. See: https://github.com/ing-bank/lion/issues/1075 */
    it('does not call updateConfig on equivalent config change', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );
      el.open();
      await nextFrame();

      const stub = sinon.stub(el._overlayCtrl, 'updateConfig');
      stub.callsFake(() => {
        throw new Error('Unexpected config update');
      });

      expect(() => {
        el.config = { ...el.config };
      }).to.not.throw;
      stub.restore();
    });

    it('should not visually hide when hidesOnEsc / hidesOnOutsideEsc is not configured', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} .config="${{ hidesOnEsc: false, hidesOnOutsideEsc: false }}" opened>
          <div slot="content">content of the overlay</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );

      const dialogEl = /** @type {HTMLDialogElement} */ (el._overlayCtrl.__wrappingDialogNode);

      expect(isElementVisible(dialogEl)).to.be.true;
      // @ts-expect-error [allow-protected-in-tests]
      await mimicEscapePress(el._overlayContentNode);
      expect(isElementVisible(dialogEl)).to.be.true;
    });

    describe('Teardown', () => {
      it('does not teardown when moving dom nodes', async () => {
        const el = /** @type {OverlayEl} */ (
          await fixture(html`
        <${tag}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
        );
        // @ts-expect-error [allow-protected] in tests
        const teardownSpy = sinon.spy(el, '_teardownOverlayCtrl');
        // @ts-expect-error [allow-protected] in tests
        const spyDisconnected = sinon.spy(el, '_isPermanentlyDisconnected');

        // move around in dom
        const newParent = document.createElement('div');
        document.body.appendChild(newParent);
        newParent.appendChild(el);
        expect(spyDisconnected.callCount).to.equal(1);

        const otherParent = document.createElement('div');
        document.body.appendChild(otherParent);
        otherParent.appendChild(el);
        await aTimeout(0);

        expect(spyDisconnected.callCount).to.equal(2);
        expect(teardownSpy.callCount).to.equal(0);

        // simulate a permanent disconnect
        otherParent.removeChild(el);
        await aTimeout(0);

        expect(teardownSpy.callCount).to.equal(1);
      });

      it('allows to disconnect and reconnect later', async () => {
        const el = /** @type {OverlayEl} */ (
          await fixture(html`
        <${tag}>
          <div slot="content">content</div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
        );
        // @ts-expect-error [allow-protected] in tests
        const teardownSpy = sinon.spy(el, '_teardownOverlayCtrl');
        // @ts-expect-error [allow-protected] in tests
        const spyDisconnected = sinon.spy(el, '_isPermanentlyDisconnected');
        // @ts-expect-error [allow-protected] in tests
        const setupSpy = sinon.spy(el, '_setupOverlayCtrl');

        // 'permanently' disconnect (although we will reconnect later)
        const offlineParent = document.createElement('div');
        offlineParent.appendChild(el);
        await aTimeout(0);

        expect(spyDisconnected.callCount).to.equal(1);
        expect(teardownSpy.callCount).to.equal(1);

        // reconnect
        document.body.appendChild(offlineParent);
        await aTimeout(0);

        expect(setupSpy.callCount).to.equal(1);
      });

      it('works with cache directive when reconnected', async () => {
        class CachingContext extends LitElement {
          static properties = {
            showOverlay: { type: Boolean },
          };

          constructor() {
            super();

            this.showOverlay = true;
          }

          get overlayEl() {
            return this.shadowRoot?.querySelector('#myOverlay');
          }

          render() {
            return html`${cache(
              this.showOverlay
                ? html`<${tag} id="myOverlay">
              <div slot="content">content b</div>
              <button slot="invoker">invoker button b</button>
            </${tag}>`
                : html`something else`,
            )}`;
          }
        }

        const cachingTagName = defineCE(CachingContext);
        const cachingTag = unsafeStatic(cachingTagName);

        const el = /** @type {CachingContext} */ (
          await fixture(html`
        <${cachingTag}></${cachingTag}>
      `)
        );

        // @ts-expect-error [allow-protected] in tests
        const teardownSpy = sinon.spy(el.overlayEl, '_teardownOverlayCtrl');
        // @ts-expect-error [allow-protected] in tests
        const spyDisconnected = sinon.spy(el.overlayEl, '_isPermanentlyDisconnected');
        // @ts-expect-error [allow-protected] in tests
        const setupSpy = sinon.spy(el.overlayEl, '_setupOverlayCtrl');

        el.showOverlay = false;
        // render the new content
        await el.updateComplete;
        // wait for the teardown to complete
        await waitUntil(() => teardownSpy.callCount === 1);

        expect(spyDisconnected.callCount).to.equal(1);
        expect(teardownSpy.callCount).to.equal(1);
        expect(setupSpy.callCount).to.equal(0);

        el.showOverlay = true;
        await el.updateComplete;
        await waitUntil(() => setupSpy.callCount === 1);
        expect(setupSpy.callCount).to.equal(1);

        const elCtrl = /** @type {OverlayEl} */ (el.overlayEl)?._overlayCtrl;
        const isCtrlRegisteredAtOverlaysManager = elCtrl.manager.list.some(ctrl => elCtrl === ctrl);
        expect(isCtrlRegisteredAtOverlaysManager).to.equal(true);
      });

      it('teardown completes successfully when open overlay is removed from DOM', async () => {
        const el = /** @type {OverlayEl} */ (
          await fixture(html`
          <${tag}>
            <div slot="content">content of the overlay</div>
            <button slot="invoker">invoker button</button>
          </${tag}>
        `)
        );

        // 1. Open the overlay
        el.opened = true;
        await el.updateComplete;
        await el._overlayCtrl._showComplete;
        expect(el._overlayCtrl.isShown).to.be.true;

        // 2. Remove element from DOM without closing
        /** @type {HTMLElement} */ (el.parentNode).removeChild(el);

        // 3. Wait for _isPermanentlyDisconnected to resolve and teardown to complete
        await aTimeout(0);

        // 4. Teardown should complete without errors
        // The controller should no longer be registered
        expect(el._overlayCtrl.manager.list.find(ctrl => ctrl === el._overlayCtrl)).to.be.undefined;
      });

      it('does not throw when element is removed from DOM while overlay is open', async () => {
        const el = /** @type {OverlayEl} */ (
          await fixture(html`
          <${tag}>
            <div slot="content">content of the overlay</div>
            <button slot="invoker">invoker button</button>
          </${tag}>
        `)
        );

        // 1. Open the overlay
        el.opened = true;
        await el.updateComplete;
        await el._overlayCtrl._showComplete;
        expect(el._overlayCtrl.isShown).to.be.true;

        // 2. Store reference to the controller before removal
        const ctrl = el._overlayCtrl;

        // 3. Remove element from DOM without closing the overlay
        /** @type {HTMLElement} */ (el.parentNode).removeChild(el);

        // 4. Wait for _isPermanentlyDisconnected to resolve and teardown to complete
        await aTimeout(0);

        // 5. Teardown removed the controller from the manager.
        //    hide() should handle this gracefully without throwing.
        await ctrl.hide();
        expect(ctrl.isShown).to.be.false;
      });

      it('correctly removes event listeners when disconnected from dom', async () => {
        const el = /** @type {OverlayEl} */ (
          await fixture(html`
          <${tag}>
            <div slot="content">content</div>
            <button slot="invoker">invoker button</button>
          </${tag}>
        `)
        );

        const eventRemoveSpy = sinon.spy(el._overlayCtrl, 'removeEventListener');
        el.parentNode?.removeChild(el);
        await el.updateComplete;

        expect(eventRemoveSpy.callCount).to.equal(0);

        await el.updateComplete;
        const hasOneInstanceFor = (
          /** @type {string} */ eventName,
          /** @type {any[][]} */ eventsToSearch,
          /** @type {string} */ methodToRemove,
        ) =>
          Boolean(
            eventsToSearch.filter(
              ([eventToSearch, methodToSearch]) =>
                eventToSearch === eventName && methodToSearch === methodToRemove,
            ).length,
          );

        // @ts-expect-error [allow-private] in tests
        expect(hasOneInstanceFor('show', eventRemoveSpy.args, el.__onOverlayCtrlShow)).to.be.true;
        // @ts-expect-error [allow-private] in tests
        expect(hasOneInstanceFor('hide', eventRemoveSpy.args, el.__onOverlayCtrlHide)).to.be.true;
        // @ts-expect-error [allow-private] in tests
        expect(hasOneInstanceFor('before-show', eventRemoveSpy.args, el.__onBeforeShow)).to.be.true;
        // @ts-expect-error [allow-private] in tests
        expect(hasOneInstanceFor('before-hide', eventRemoveSpy.args, el.__onBeforeHide)).to.be.true;
      });
    });
  });

  describe(`OverlayMixin${suffix} nested`, () => {
    // For some reason, globalRootNode is not cleared properly on disconnectedCallback from previous overlay test fixtures...
    // Not sure why this "bug" happens...
    beforeEach(() => {
      resetOverlaysManager();
    });

    it('supports nested overlays', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} id="main-dialog">
          <div slot="content" id="mainContent">
            open nested overlay:
            <${tag} id="sub-dialog">
              <div slot="content" id="nestedContent">
                Nested content
              </div>
              <button slot="invoker" id="nestedInvoker">nested invoker button</button>
            </${tag}>
          </div>
          <button slot="invoker" id="mainInvoker">invoker button</button>
        </${tag}>
      `)
      );

      if (el._overlayCtrl.placementMode === 'global') {
        expect(getGlobalOverlayCtrls().length).to.equal(2);
      }

      el.opened = true;
      await aTimeout(0);
      expect(el._overlayCtrl.contentNode).to.be.displayed;
      const nestedOverlayEl = /** @type {OverlayEl} */ (
        el.querySelector(tagString) || el._overlayCtrl.contentNode.querySelector(tagString)
      );
      nestedOverlayEl.opened = true;
      await aTimeout(0);
      expect(nestedOverlayEl._overlayCtrl.contentNode).to.be.displayed;
    });

    it('[global] allows for moving of the element', async () => {
      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag}>
          <div slot="content" id="nestedContent">content of the nested overlay</div>
          <button slot="invoker">invoker nested</button>
        </${tag}>
      `)
      );
      if (el._overlayCtrl.placementMode === 'global') {
        expect(getGlobalOverlayCtrls().length).to.equal(1);

        const moveTarget = /** @type {OverlayEl} */ (await fixture('<div id="target"></div>'));
        moveTarget.appendChild(el);
        await el.updateComplete;

        expect(getGlobalOverlayCtrls().length).to.equal(1);
      }
    });

    it('reconstructs the overlay when disconnected and reconnected to DOM (support for nested overlay nodes)', async () => {
      const nestedEl = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} id="nest">
          <div slot="content" id="nestedContent">content of the nested overlay</div>
          <button slot="invoker">invoker nested</button>
        </${tag}>
      `)
      );

      const el = /** @type {OverlayEl} */ (
        await fixture(html`
        <${tag} id="main">
          <div slot="content" id="mainContent">
            open nested overlay:
            ${nestedEl}
          </div>
          <button slot="invoker">invoker button</button>
        </${tag}>
      `)
      );

      if (el._overlayCtrl.placementMode === 'global') {
        // Find the outlets that are not backdrop outlets
        expect(getGlobalOverlayCtrls().length).to.equal(2);
        // Check that the last container is the nested one with the intended content
        expect(el.contains(nestedEl)).to.be.true;
      } else {
        const contentNode = /** @type {HTMLElement} */ (
          // @ts-ignore [allow-protected] in tests
          el._overlayContentNode.querySelector('#nestedContent')
        );
        expect(contentNode).to.not.be.null;
        expect(contentNode.innerText).to.equal('content of the nested overlay');
      }
    });
  });
}
