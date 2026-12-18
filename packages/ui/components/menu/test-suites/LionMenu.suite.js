/* eslint-disable lit-a11y/click-events-have-key-events */
import { expect, fixture as _fixture, html, unsafeStatic, waitUntil } from '@open-wc/testing';
import sinon from 'sinon';
import { LionMenu } from '../src/LionMenu.js';
import { mimicKeyPress } from '../test-helpers/mimicKeyPress.js';
import { resolveSuiteTag } from '../../core/test-helpers/resolveSuiteTag.js';

/** @param {import('lit').LitElement} el */
async function updatesSettled(el) {
  // eslint-disable-next-line no-await-in-loop
  while (!(await el.updateComplete));
}

/**
 * @typedef {import('lit').TemplateResult} TemplateResult
 *
 */

const fixture = /** @type {(arg: TemplateResult) => Promise<LionMenu>} */ (_fixture);

/**
 * @typedef {import('@lion/ui/types/test-suites.js').SuiteElement} SuiteElement
 * @param {import('@lion/ui/types/test-suites.js').SuiteConfig<{host: SuiteElement}>} [customConfig]
 */
export function runLionMenuSuite({ classes = {}, tagString: legacyTagString } = {}) {
  const tag = unsafeStatic(resolveSuiteTag(classes?.host, legacyTagString, LionMenu));

  describe('LionMenu', () => {
    it('sets the correct role to the listNode', async () => {
      const el = await fixture(html`
        <${tag}>
          <div role="listitem" id="item-0">
            <a href="#foo">Item 0</a>
          </div>
          <div role="listitem" id="item-1">
            <a href="#bar">Item 1</a>
          </div>
        </${tag}>
      `);

      const listNode = el.querySelector('[slot="list"]');
      expect(listNode?.getAttribute('role')).to.equal('menu');
    });

    it('sets the correct role to the listNode when activeMode is tabbable-disclosure', async () => {
      const el = await fixture(html`
        <${tag} ._activeMode=${'tabbable-disclosure'}>
          <div role="listitem" id="item-0">
            <a href="#foo">Item 0</a>
          </div>
          <div role="listitem" id="item-1">
            <a href="#bar">Item 1</a>
          </div>
        </${tag}>
      `);
      const listNode = el.querySelector('[slot="list"]');
      expect(listNode?.getAttribute('role')).to.equal('list');
    });

    it('sets the correct roles when it is a bar', async () => {
      const el = await fixture(html`
        <${tag}>
          <div role="listitem" id="item-0">
            <a href="#foo">Item 0</a>
          </div>
          <div role="listitem" id="item-1">
            <a href="#bar">Item 1</a>
          </div>
        </${tag}>
      `);

      el._listRole = 'menu';
      expect(el._listRole).to.equal('menu');
      expect(el.axis).to.equal('block');
      // @ts-ignore - bar property of LionMenu
      el.bar = true;
      await el.updateComplete;
      expect(el._listRole).to.equal('menubar');
      expect(el.axis).to.equal('inline');
    });

    it('sets [role="menubar"] on the listNode when it is a bar', async () => {
      const el = await fixture(html`
        <${tag} bar>
          <div role="menuitem">Item 0</div>
          <div role="menuitem">Item 1</div>
        </${tag}>
      `);
      const listNode = el.querySelector('[slot="list"]');
      expect(listNode?.getAttribute('role')).to.equal('menubar');
    });

    it('updates the role of the listNode when bar is toggled', async () => {
      const el = await fixture(html`
        <${tag}>
          <div role="menuitem">Item 0</div>
          <div role="menuitem">Item 1</div>
        </${tag}>
      `);
      const listNode = el.querySelector('[slot="list"]');
      // @ts-ignore - bar property of LionMenu
      el.bar = true;
      await el.updateComplete;
      expect(listNode?.getAttribute('role')).to.equal('menubar');
      // @ts-ignore - bar property of LionMenu
      el.bar = false;
      await el.updateComplete;
      expect(listNode?.getAttribute('role')).to.equal('menu');
    });

    describe('Programmatic interaction', () => {
      it('allows groups within one menu level', async () => {
        const el = await fixture(html`
          <${tag}>
            <div role="menuitemcheckbox" aria-checked="false">Bold</div>
            <div role="menuitemcheckbox" aria-checked="false">Italic</div>
            <div role="separator"></div>
            <div role="group" aria-label="Text Color">
              <div role="menuitemradio" aria-checked="false">Blue</div>
              <div role="menuitemradio" aria-checked="false">Red</div>
              <div role="menuitemradio" aria-checked="false">Green</div>
            </div>
          </${tag}>
        `);
        el.setCheckedIndex(1);
        const item1 = el.listItems[1];
        const item3 = el.listItems[3];
        expect(item1.getAttribute('aria-checked')).to.equal('true');

        // change within checkbox group doesn't trigger a change on checkbox
        el.setCheckedIndex(0);
        expect(item1.getAttribute('aria-checked')).to.equal('true');

        // update outside checkbox group doesn't trigger a change on checkbox
        el.setCheckedIndex(3);
        expect(item1.getAttribute('aria-checked')).to.equal('true');
        expect(item3.getAttribute('aria-checked')).to.equal('true');

        // change within radio group triggers a change on radio button and not on checkbox
        el.setCheckedIndex(4);
        expect(item1.getAttribute('aria-checked')).to.equal('true');
        expect(item3.getAttribute('aria-checked')).to.equal('false');
      });
    });

    describe('Overlay and submenu interactions', () => {
      afterEach(() => {
        sinon.restore();
      });

      it('sets up overlay mode when openable-mode="overlay" and toggles via toggle()', async () => {
        const el = await fixture(html`
          <${tag} openable-mode="overlay">
            <button slot="invoker">Menu</button>
            <div role="menuitem">Item 0</div>
            <div role="menuitem">Item 1</div>
          </${tag}>
        `);
        await updatesSettled(el);

        expect(el.openableMode).to.equal('overlay');
        expect(el.opened).to.be.false;

        el.toggle();
        await waitUntil(() => el.opened);
        expect(el.opened).to.be.true;
        expect(el.querySelector('[slot="list"]')?.hasAttribute('data-open')).to.be.true;

        el.toggle();
        await waitUntil(() => !el.opened);
        expect(el.opened).to.be.false;
      });

      it('restores parent overlay state on [ArrowLeft] / [ArrowUp] from submenu and closes only submenu on [Escape]', async () => {
        const el = await fixture(html`
          <${tag} openable-mode="overlay">
            <button slot="invoker">Menu</button>
            <div role="listitem" id="item-0">
              <button data-invoker>Item 0</button>
              <${tag} openable-mode="overlay" axis="block">
                <div role="menuitem">Sub item 0</div>
                <div role="menuitem">Sub item 1</div>
              </${tag}>
            </div>
            <div role="menuitem">Item 1</div>
          </${tag}>
        `);
        await updatesSettled(el);

        const subList = /** @type {LionMenu} */ (el.querySelector('[level="2"]'));
        await updatesSettled(subList);
        const subListNode = /** @type {HTMLElement} */ (subList.querySelector('[slot="list"]'));

        el.opened = true;
        await updatesSettled(el);
        await waitUntil(() => el.querySelector('[slot="list"]')?.hasAttribute('data-open'));
        el.checkedIndex = 1;
        subList.opened = true;
        await updatesSettled(subList);
        await waitUntil(() => subListNode.hasAttribute('data-open'));

        // ArrowLeft in block submenu closes submenu and restores parent activeIndex from checkedIndex
        el.activeIndex = 0;
        subList.activeIndex = 0;
        mimicKeyPress(subListNode, 'ArrowLeft');
        await waitUntil(() => !subList.opened);
        expect(subList.opened).to.be.false;
        expect(el.opened).to.be.true;
        expect(el.activeIndex).to.equal(1);

        // ArrowUp in inline submenu closes submenu and restores parent activeIndex from checkedIndex
        subList.axis = 'inline';
        subList.opened = true;
        await updatesSettled(subList);
        await waitUntil(() => subListNode.hasAttribute('data-open'));
        el.activeIndex = 0;
        subList.activeIndex = 0;
        mimicKeyPress(subListNode, 'ArrowUp');
        await waitUntil(() => !subList.opened);
        expect(subList.opened).to.be.false;
        expect(el.opened).to.be.true;
        expect(el.activeIndex).to.equal(1);

        // Escape in submenu closes submenu and stops keyup propagation so parent stays open
        subList.opened = true;
        await updatesSettled(subList);
        await waitUntil(() => subListNode.hasAttribute('data-open'));
        const keyupEv = new KeyboardEvent('keyup', { key: 'Escape', bubbles: true });
        const stopSpy = sinon.spy(keyupEv, 'stopPropagation');
        subListNode.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        subListNode.dispatchEvent(keyupEv);
        await waitUntil(() => !subList.opened);
        expect(stopSpy).to.have.been.calledOnce;
        expect(subList.opened).to.be.false;
        expect(el.opened).to.be.true;
      });

      it('highlights parent submenu invoker when a sub-item matches location.href', async () => {
        const el = await fixture(html`
          <${tag}>
            <div role="listitem" id="item-0">
              <button data-invoker>Item 0</button>
              <${tag}>
                <div role="listitem" id="item-0-0">
                  <a href="${window.location.href}">Sub item 0</a>
                </div>
                <div role="listitem" id="item-0-1">
                  <a href="#bar">Sub item 1</a>
                </div>
              </${tag}>
            </div>
            <div role="listitem" id="item-1">
              <a href="#baz">Item 1</a>
            </div>
          </${tag}>
        `);
        const subList = /** @type {LionMenu} */ (el.querySelector('[level="2"]'));
        await updatesSettled(el);
        await updatesSettled(subList);

        window.dispatchEvent(new PopStateEvent('popstate'));

        const invoker = el.querySelector('button[data-invoker]');
        expect(invoker?.hasAttribute('checked')).to.be.true;
        expect(invoker?.getAttribute('aria-current')).to.equal('true');
      });
    });
  });
}
