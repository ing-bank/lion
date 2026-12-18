import {
  FormRegisteringMixin,
  FormRegistrarMixin,
  FormRegistrarPortalMixin,
} from '@lion/ui/form-core.js';
import { defineCE, expect, fixture, html, unsafeStatic, waitUntil } from '@open-wc/testing';
import { LitElement } from 'lit';
import sinon from 'sinon';
import { resolveSuiteTag } from '../../core/test-helpers/resolveSuiteTag.js';

/**
 * Runs the form-registration suite. The caller hands the three elements it should run against -
 * `host` is the registrar (the form), `child` what registers itself and `portal` the element that
 * forwards registrations; anything left out keeps the class this suite builds from the mixins.
 * @typedef {import('@lion/ui/types/test-suites.js').SuiteElement} SuiteElement
 * @param {import('@lion/ui/types/test-suites.js').SuiteConfig<{host: SuiteElement; child: SuiteElement; portal: SuiteElement}, {suffix?: string, baseElement?: typeof LitElement}>} customConfig
 */
export const runRegistrationSuite = ({
  classes = {},
  suffix = '',
  baseElement = LitElement,
} = {}) => {
  describe(`FormRegistrationMixins ${suffix}`, () => {
    class RegistrarClass extends FormRegistrarMixin(baseElement) {}
    const parentTagString = resolveSuiteTag(classes?.host, undefined, RegistrarClass);
    class RegisteringClass extends FormRegisteringMixin(baseElement) {}
    const childTagString = resolveSuiteTag(classes?.child, undefined, RegisteringClass);
    class PortalClass extends FormRegistrarPortalMixin(baseElement) {}
    const portalTagString = resolveSuiteTag(classes?.portal, undefined, PortalClass);

    const parentTag = unsafeStatic(parentTagString);
    const childTag = unsafeStatic(childTagString);
    const portalTag = unsafeStatic(portalTagString);

    it('can register a formElement', async () => {
      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
        <${parentTag}>
          <${childTag}></${childTag}>
        </${parentTag}>
      `)
      );
      expect(el.formElements.length).to.equal(1);
    });

    it('works with document.createElement', async () => {
      if (parentTagString === undefined || childTagString === undefined) {
        throw new Error('You need to define parentTagString & childTagString');
      }
      const el = /** @type {RegistrarClass} */ (document.createElement(parentTagString));
      const childEl = document.createElement(childTagString);
      expect(el.formElements.length).to.equal(0);

      const wrapper = await fixture('<div></div>');
      el.appendChild(childEl);
      wrapper.appendChild(el);

      expect(el.formElements.length).to.equal(1);
    });

    it('can register a formElement with arbitrary dom tree in between registrar and registering', async () => {
      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
        <${parentTag}>
          <div>
            <${childTag}></${childTag}>
          </div>
        </${parentTag}>
      `)
      );
      expect(el.formElements.length).to.equal(1);
    });

    it('maintains dom order if there are arbitrary none-form elements between registering elements', async () => {
      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
          <${parentTag}>
            <${childTag} pos="1"></${childTag}>
            <something-other></something-other>
            <${childTag} pos="2"></${childTag}>
          </${parentTag}>
        `)
      );

      const newField = await fixture(html`
        <${childTag} pos="insert-between-1-and-2"></${childTag}>
      `);
      el.insertBefore(newField, el.children[1]);

      expect(el.formElements.length).to.equal(3);
      expect(el.formElements.map(fel => fel.getAttribute('pos'))).to.deep.equal([
        '1',
        'insert-between-1-and-2',
        '2',
      ]);
    });

    it('maintains dom order if there are arbitrary none-form group elements between registering elements', async () => {
      const [tagName1, tagName2, tagName3] = [1, 2, 3].map(() =>
        resolveSuiteTag(class extends RegisteringClass {}),
      );
      const [tag1, tag2, tag3] = [tagName1, tagName2, tagName3].map(name => unsafeStatic(name));

      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
          <${parentTag} .name=${'test-group'}>
            <div role="group" id="first"></div>
            <div role="group" id="second"></div>
          </${parentTag}>
        `)
      );
      expect(el.formElements.length).to.equal(0);

      const child3 = await fixture(html`<${tag3} .name=${'three'}></${tag3}>`);
      el.querySelector('#second')?.appendChild(child3);
      await el.updateComplete;
      expect(el.formElements.map(fel => fel.localName)).to.deep.equal([tagName3]);

      const child1 = await fixture(html`<${tag1} .name=${'one'}></${tag1}>`);
      el.querySelector('#first')?.appendChild(child1);
      await el.updateComplete;
      expect(el.formElements.map(fel => fel.localName)).to.deep.equal([tagName1, tagName3]);

      const child2 = await fixture(html`<${tag2} .name=${'two'}></${tag2}>`);
      el.querySelector('#second')?.insertBefore(child2, child3);
      await el.updateComplete;
      expect(el.formElements.map(fel => fel.localName)).to.deep.equal([
        tagName1,
        tagName2,
        tagName3,
      ]);
    });

    it('maintains DOM order when groups of registered elements are moved together', async () => {
      for (const isFormOrFieldset of [false, true]) {
        const el = /** @type {RegistrarClass} */ (
          await fixture(html`
            <${parentTag} ._isFormOrFieldset=${isFormOrFieldset}>
              <div>
                <${childTag} name="items[]"></${childTag}>
              </div>
              <div>
                <${childTag} name="items[]"></${childTag}>
                <${childTag} name="items[]"></${childTag}>
              </div>
            </${parentTag}>
          `)
        );
        const groups = [...el.children];
        const target = document.createElement('div');
        el.appendChild(target);
        groups.forEach(group => target.appendChild(group));

        await Promise.resolve();
        const domElements = [...target.querySelectorAll(childTagString)];
        expect([...el.formElements]).to.deep.equal(domElements);
        if (isFormOrFieldset) {
          expect([...el.formElements['items[]']]).to.deep.equal(domElements);
        }
      }
    });

    it('supports nested registration parents', async () => {
      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
        <${parentTag}>
          <${parentTag} class="sub-group">
            <${childTag}></${childTag}>
            <${childTag}></${childTag}>
          </${parentTag}>
        </${parentTag}>
      `)
      );
      expect(el.formElements.length).to.equal(1);

      const subGroup = /** @type {RegistrarClass} */ (el.querySelector('.sub-group'));
      expect(subGroup.formElements.length).to.equal(2);
    });

    it('keeps named collections in DOM order when inserting before existing fields', async () => {
      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
          <${parentTag} ._isFormOrFieldset=${true}>
            <${childTag} name="items[]" pos="1"></${childTag}>
            <${childTag} name="other" pos="2"></${childTag}>
            <${childTag} name="items[]" pos="3"></${childTag}>
          </${parentTag}>
        `)
      );
      const topField = await fixture(html`<${childTag} name="items[]" pos="0"></${childTag}>`);
      el.prepend(topField);
      const middleField = await fixture(
        html`<${childTag} name="items[]" pos="inserted-before-3"></${childTag}>`,
      );
      el.lastElementChild?.insertAdjacentElement('beforebegin', middleField);

      await Promise.resolve();
      const positions = el.formElements['items[]'].map((/** @type {RegisteringClass} */ field) =>
        field.getAttribute('pos'),
      );
      expect(positions).to.deep.equal(['0', '1', 'inserted-before-3', '3']);
    });

    it('batches DOM ordering into one microtask while registering synchronously', async () => {
      const el = /** @type {RegistrarClass} */ (await fixture(html`<${parentTag}></${parentTag}>`));
      const sortSpy = sinon.spy(el.formElements, 'sort');
      try {
        el.appendChild(document.createElement(childTagString));
        el.appendChild(document.createElement(childTagString));
        el.appendChild(document.createElement(childTagString));

        expect(el.formElements).to.have.length(3);
        expect(sortSpy).not.to.have.been.called;
        await Promise.resolve();
        expect(sortSpy).to.have.been.calledOnce;
      } finally {
        sortSpy.restore();
      }
    });

    it('works for components that have a delayed render', async () => {
      class ScheduleUpdate extends FormRegistrarMixin(LitElement) {
        async scheduleUpdate() {
          // eslint-disable-next-line no-promise-executor-return
          await new Promise(resolve => setTimeout(() => resolve(undefined), 10));
          await super.scheduleUpdate();
        }

        render() {
          return html`<slot></slot>`;
        }
      }
      const tagWrapperString = defineCE(ScheduleUpdate);
      const tagWrapper = unsafeStatic(tagWrapperString);
      const el = /** @type {ScheduleUpdate} */ (
        await fixture(html`
        <${tagWrapper}>
          <${childTag}></${childTag}>
        </${tagWrapper}>
      `)
      );
      expect(el.formElements.length).to.equal(1);
    });

    it('can dynamically add/remove elements', async () => {
      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
        <${parentTag}>
          <${childTag}></${childTag}>
        </${parentTag}>
      `)
      );
      const newField = await fixture(html`
        <${childTag}></${childTag}>
      `);
      expect(el.formElements.length).to.equal(1);

      el.appendChild(newField);
      expect(el.formElements.length).to.equal(2);

      el.removeChild(newField);
      expect(el.formElements.length).to.equal(1);
    });

    it('rejects registrationComplete and initComplete cleanly when disconnected before registration settles', async () => {
      /** @type {() => void} */
      let resolveDelayed = () => {};
      const delayed = new Promise(resolve => {
        resolveDelayed = /** @type {() => void} */ (resolve);
      });
      const delayedTagString = defineCE(
        class extends FormRegistrarMixin(baseElement) {
          _completeRegistration() {
            delayed.then(() => super._completeRegistration());
          }
        },
      );

      const wrapper = await fixture(html`<div></div>`);
      const el = /** @type {RegistrarClass} */ (document.createElement(delayedTagString));
      const child = document.createElement(childTagString);
      el.appendChild(child);

      let registrationRejected = false;
      let initRejected = false;
      el.registrationComplete.catch(() => {
        registrationRejected = true;
      });
      el.initComplete.catch(() => {
        initRejected = true;
      });

      wrapper.appendChild(el);
      expect(el.formElements.length).to.equal(1);

      // Disconnect immediately before delayed _completeRegistration settles
      el.remove();

      await waitUntil(() => registrationRejected && initRejected);
      expect(registrationRejected).to.be.true;
      expect(initRejected).to.be.true;
      expect(/** @type {{ done?: boolean }} */ (el.registrationComplete).done).to.be.true;
      expect(el.formElements.length).to.equal(0);

      // Settling the delayed promise later must not leak or throw
      resolveDelayed();
      await Promise.resolve();
      expect(el.formElements.length).to.equal(0);
    });

    it('does not register an already registered element twice', async () => {
      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
        <${parentTag}>
          <${childTag}></${childTag}>
        </${parentTag}>
      `)
      );
      const [child] = el.formElements;
      child.dispatchEvent(
        new CustomEvent('form-element-register', { detail: { element: child }, bubbles: true }),
      );
      expect(el.formElements.length).to.equal(1);
      expect(el.formElements[0]).to.equal(child);
    });

    it('adds elements to formElements in the right order (DOM)', async () => {
      const el = /** @type {RegistrarClass} */ (
        await fixture(html`
        <${parentTag}>
          <${childTag} pos="0"></${childTag}>
          <${childTag} pos="1"></${childTag}>
          <${childTag} pos="2"></${childTag}>
        </${parentTag}>
      `)
      );
      /** INSERT field before the pos=1 */
      /**
       * @typedef {Object.<string, string>} prop
       */
      const newField = /** @type {RegisteringClass & prop} */ (
        await fixture(html`
          <${childTag} pos="inserted-before-1"></${childTag}>
        `)
      );
      // newField.setAttribute('pos', 'inserted-before-1');
      el.insertBefore(newField, el.children[1]);

      expect(el.formElements.length).to.equal(4);
      expect(el.formElements.map(fel => fel.getAttribute('pos'))).to.deep.equal([
        '0',
        'inserted-before-1',
        '1',
        '2',
      ]);

      /** INSERT field before the pos=0 (e.g. at the top) */
      const topField = /** @type {RegisteringClass & prop} */ (
        await fixture(html`
           <${childTag} pos="inserted-before-0"></${childTag}>
        `)
      );
      el.insertBefore(topField, el.children[0]);

      // expect(el.formElements.length).to.equal(5);
      const firstChild = /** @type {RegisteringClass & prop} */ (el.children[0]);
      expect(firstChild.getAttribute('pos')).to.equal('inserted-before-0');
      expect(el.formElements.map(fel => fel.getAttribute('pos'))).to.deep.equal([
        'inserted-before-0',
        '0',
        'inserted-before-1',
        '1',
        '2',
      ]);
    });

    describe('FormRegisteringMixin', () => {
      it('propagates the form-element-register event through the shadowDom', async () => {
        const eventSpy = sinon.spy();
        const withShadowFormControlStr = defineCE(
          class extends FormRegistrarMixin(LitElement) {
            render() {
              return html`
              <${childTag}
                id="child"
                @form-element-register=${eventSpy}
                allow-cross-root-registration
              >
              </${childTag}>`;
            }
          },
        );
        const withShadowFormControlTag = unsafeStatic(withShadowFormControlStr);

        const el = /** @type {RegistrarClass} */ (
          await fixture(html`
            <${withShadowFormControlTag}>
            </${withShadowFormControlTag}>
          `)
        );

        expect(eventSpy).to.have.been.calledOnce;
        expect(eventSpy.getCall(0).args[0].composed).to.equal(true);
        expect(el.formElements).to.deep.equal([el.shadowRoot?.querySelector('#child')]);
      });
      it('dispatches the form-element-register event with compose true if allowCrossRootRegistration is set', async () => {
        const eventSpy = sinon.spy();
        /** @type {RegisteringClass} */ (
          await fixture(html`
            <${childTag}
              @form-element-register=${eventSpy}
              allow-cross-root-registration
            >
            </${childTag}>
          `)
        );
        expect(eventSpy).to.have.been.calledOnce;
        expect(eventSpy.getCall(0).args[0].composed).to.equal(true);
      });
      it('dispatches the form-element-register event with compose false if allowCrossRootRegistration is not set', async () => {
        const eventSpy = sinon.spy();
        /** @type {RegisteringClass} */ (
          await fixture(html`
            <${childTag} @form-element-register=${eventSpy}></${childTag}>
          `)
        );
        expect(eventSpy).to.have.been.calledOnce;
        expect(eventSpy.getCall(0).args[0].composed).to.equal(false);
      });
      it('accepts a name attribute and converts the values provided to a string', async () => {
        const elAttr = /** @type {RegisteringClass} */ (
          await fixture(html`<${childTag} name=${5}></${childTag}>`)
        );

        expect(elAttr.hasAttribute('name')).to.be.true;
        expect(elAttr.name).to.be.a('string');
        expect(elAttr.name).to.equal('5', 'as an attribute');

        const elProp = /** @type {RegisteringClass} */ (
          await fixture(html`<${childTag} .name=${5}></${childTag}>`)
        );

        expect(elProp.hasAttribute('name')).to.be.true;
        expect(elProp.name).to.be.a('string');
        expect(elProp.name).to.equal('5', 'as a property');
      });
    });
    describe('FormRegistrarPortalMixin', () => {
      it('forwards registrations to the .registrationTarget', async () => {
        const el = /** @type {RegistrarClass} */ (
          await fixture(html`<${parentTag}></${parentTag}>`)
        );
        await fixture(html`
          <${portalTag} .registrationTarget=${el}>
            <${childTag}></${childTag}>
          </${portalTag}>
        `);

        expect(el.formElements.length).to.equal(1);
      });

      it('can dynamically add/remove elements', async () => {
        const el = /** @type {RegistrarClass} */ (
          await fixture(html`<${parentTag}></${parentTag}>`)
        );
        const portal = await fixture(html`
          <${portalTag} .registrationTarget=${el}>
            <${childTag}></${childTag}>
          </${portalTag}>
        `);
        const newField = await fixture(html`
          <${childTag}></${childTag}>
        `);

        expect(el.formElements.length).to.equal(1);

        portal.appendChild(newField);
        expect(el.formElements.length).to.equal(2);

        portal.removeChild(newField);
        expect(el.formElements.length).to.equal(1);
      });

      it('adds elements to formElements in the right order', async () => {
        const el = /** @type {RegistrarClass} */ (
          await fixture(html`
          <${parentTag}>
            <${childTag}></${childTag}>
            <${childTag}></${childTag}>
            <${childTag}></${childTag}>
          </${parentTag}>
        `)
        );

        expect(el.formElements.length).to.equal(3);

        // In the middle
        const secondChild = el.firstElementChild?.nextElementSibling;
        const newField = await fixture(html`
          <${childTag}></${childTag}>
        `);
        secondChild?.insertAdjacentElement('beforebegin', newField);

        expect(el.formElements.length).to.equal(4);
        expect(el.formElements[1]).dom.to.equal(newField);

        // Prepending
        const anotherField = await fixture(html`
          <${childTag}></${childTag}>
        `);
        el.prepend(anotherField);
        expect(el.formElements.length).to.equal(5);
        expect(el.formElements[0]).dom.to.equal(anotherField);

        // Appending
        const yetAnotherField = await fixture(html`
          <${childTag}></${childTag}>
        `);
        el.appendChild(yetAnotherField);
        expect(el.formElements.length).to.equal(6);
        expect(el.formElements[5]).dom.to.equal(anotherField);
      });

      it('keeps working if moving the portal itself', async () => {
        const el = /** @type {RegistrarClass} */ (
          await fixture(html`<${parentTag}></${parentTag}>`)
        );
        const portal = await fixture(html`
          <${portalTag} .registrationTarget=${el}>
            <${childTag}></${childTag}>
          </${portalTag}>
        `);
        const otherPlace = await fixture(html`<div></div>`);
        otherPlace.appendChild(portal);
        const newField = await fixture(html`
          <${childTag}></${childTag}>
        `);

        expect(el.formElements.length).to.equal(1);

        portal.appendChild(newField);
        expect(el.formElements.length).to.equal(2);

        portal.removeChild(newField);
        expect(el.formElements.length).to.equal(1);
      });

      it('works for portals that have a delayed render', async () => {
        const delayedPortalString = defineCE(
          class extends FormRegistrarPortalMixin(LitElement) {
            async scheduleUpdate() {
              // eslint-disable-next-line no-promise-executor-return
              await new Promise(resolve => setTimeout(() => resolve(undefined), 10));
              await super.scheduleUpdate();
            }

            render() {
              return html`<slot></slot>`;
            }
          },
        );
        const delayedPortalTag = unsafeStatic(delayedPortalString);

        const el = /** @type {RegistrarClass} */ (
          await fixture(html`<${parentTag}></${parentTag}>`)
        );
        await fixture(html`
          <${delayedPortalTag} .registrationTarget=${el}>
            <${childTag}></${childTag}>
          </${delayedPortalTag}>
        `);

        expect(el.formElements.length).to.equal(1);
      });

      it('throws when registering through a portal without a configured registrationTarget', async () => {
        const portal = /** @type {PortalClass} */ (
          await fixture(html`<${portalTag}></${portalTag}>`)
        );
        const child = document.createElement(childTagString);

        /** @type {Error | undefined} */
        let caughtError;
        const origOnError = window.onerror;
        /** @param {string | Event} _msg @param {string} [_src] @param {number} [_line] @param {number} [_col] @param {Error} [err] */
        window.onerror = (_msg, _src, _line, _col, err) => {
          caughtError = err;
          return true;
        };
        try {
          portal.appendChild(child);
        } finally {
          window.onerror = origOnError;
        }

        expect(caughtError).to.be.instanceOf(Error);
        expect(caughtError?.message).to.equal(
          'A FormRegistrarPortal element requires a .registrationTarget',
        );
      });
    });
  });
};
