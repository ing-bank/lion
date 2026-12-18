/* eslint-disable no-new */
/* eslint-disable lit-a11y/no-autofocus */
import { OverlayController, overlays, withClickInteraction } from '@lion/ui/overlays.js';
import { mimicClick } from '@lion/ui/overlays-test-helpers.js';
import { sendKeys } from '@web/test-runner-commands';
import sinon from 'sinon';
import {
  unsafeStatic,
  fixtureSync,
  defineCE,
  aTimeout,
  fixture,
  expect,
  html,
  oneEvent,
  waitUntil,
} from '@open-wc/testing';

import { isActiveElement } from '../../core/test-helpers/isActiveElement.js';
import { createShadowHost } from '../test-helpers/createShadowHost.js';
import { _adoptStyleUtils } from '../src/utils/adopt-styles.js';
import { simulateTab } from '../src/utils/simulate-tab.js';
import { browserDetection } from '../../core/src/browserDetection.js';

/**
 * @typedef {import('../types/OverlayConfig.js').ViewportPlacement} ViewportPlacement
 * @typedef {import('../types/OverlayConfig.js').OverlayConfig} OverlayConfig
 */

const wrappingDialogNodeStyle = 'display: none; z-index: 9999; padding: 0px;';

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
 * @param {OverlayController} ctrlToFind
 * @returns {boolean}
 */
function isRegisteredOnManager(ctrlToFind) {
  return Boolean(ctrlToFind.manager?.list?.find(ctrl => ctrlToFind === ctrl));
}

/**
 * Make sure that all browsers serialize html in a similar way
 * (Firefox tends to output empty style attrs)
 * @param {HTMLElement} node
 */
function normalizeOverlayContentWapper(node) {
  if (node.hasAttribute('style') && !node.style.cssText) {
    node.removeAttribute('style');
  }
}

/**
 * @param {OverlayController} overlayControllerEl
 */
function getProtectedMembers(overlayControllerEl) {
  // @ts-ignore
  const { _contentId: contentId, _renderTarget: renderTarget } = overlayControllerEl;
  return {
    contentId,
    renderTarget,
  };
}

/**
 * @param {HTMLElement} element
 * */
const isInViewport = element => {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};

const withGlobalTestConfig = () =>
  /** @type {OverlayConfig} */ ({
    placementMode: 'global',
    contentNode: /** @type {HTMLElement} */ (fixtureSync(html`<div>my content</div>`)),
  });

const withLocalTestConfig = () =>
  /** @type {OverlayConfig} */ ({
    placementMode: 'local',
    contentNode: /** @type {HTMLElement} */ (fixtureSync(html`<div>my content</div>`)),
    invokerNode: /** @type {HTMLElement} */ (
      fixtureSync(html` <div role="button" style="width: 100px; height: 20px;">Invoker</div> `)
    ),
  });

/**
 * @param {HTMLDivElement} parentContent
 * @returns {Promise<{parentOverlay: OverlayController; childOverlay: OverlayController}>}
 */
async function createNestedEscControllers(parentContent) {
  const childContent = /** @type {HTMLDivElement} */ (parentContent.querySelector('div[id]'));

  if (parentContent.hasAttribute('data-convert-to-shadow-root')) {
    const shadowRootParent = parentContent.attachShadow({ mode: 'open' });
    shadowRootParent.appendChild(childContent);
  }

  const parentConfig = {};
  const childConfig = {};

  const parentHasOutsideOnEsc = parentContent.id.startsWith('parent-overlay--hidesOnOutsideEsc');
  const childHasOutsideOnEsc = childContent.id.startsWith('child-overlay--hidesOnOutsideEsc');

  if (parentHasOutsideOnEsc) {
    parentConfig.hidesOnOutsideEsc = true;
  } else {
    parentConfig.hidesOnEsc = true;
  }
  if (childHasOutsideOnEsc) {
    childConfig.hidesOnOutsideEsc = true;
  } else {
    childConfig.hidesOnEsc = true;
  }

  const parentHasSyncChildrenCloseState =
    parentContent.dataset.syncChildrenCloseState !== undefined;

  if (parentHasSyncChildrenCloseState) {
    parentConfig.syncChildrenCloseState = true;
  }

  const parentOverlay = new OverlayController({
    ...withGlobalTestConfig(),
    contentNode: parentContent,
    ...parentConfig,
  });
  const childOverlay = new OverlayController({
    ...withGlobalTestConfig(),
    contentNode: childContent,
    ...childConfig,
  });

  await parentOverlay.show();
  await childOverlay.show();

  return { parentOverlay, childOverlay };
}

afterEach(() => {
  overlays.teardown();
  // clean document.body from the DOM nodes left by previous tests
  document.body.innerHTML = '';
});

describe('OverlayController', () => {
  describe('Init', () => {
    it('adds OverlayController instance to OverlayManager', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });
      expect(ctrl.manager).to.equal(overlays);
      expect(overlays.list).to.include(ctrl);
    });

    it('prepares a content node wrapper', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });
      expect(ctrl.content).not.to.be.undefined;
      expect(ctrl.contentNode.parentElement).to.equal(ctrl.contentWrapperNode);
    });

    describe('Stylesheets', () => {
      it('calls adoptStyles', async () => {
        const spy = sinon.spy(_adoptStyleUtils, 'adoptStyle');
        const { shadowHost, cleanupShadowHost } = createShadowHost();
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>contentful</div>'));
        shadowHost.appendChild(contentNode);
        new OverlayController({
          ...withLocalTestConfig(),
          contentNode,
        });
        expect(spy).to.have.been.called;
        cleanupShadowHost();
      });
    });

    describe('Z-index on local overlays', () => {
      /** @type {HTMLElement} */
      let contentNode;
      /**
       * @param {string} zIndexVal
       * @param {{ mode?: string }} options
       */
      async function createZNode(zIndexVal, { mode } = {}) {
        if (mode === 'global') {
          contentNode = /** @type {HTMLElement} */ (
            await fixture(html`
              <div class="z-index--${zIndexVal}">
                <style>
                  .z-index--${zIndexVal} {
                    z-index: ${zIndexVal};
                  }
                </style>
                I should be on top
              </div>
            `)
          );
        }
        if (mode === 'inline') {
          contentNode = /** @type {HTMLElement} */ (
            await fixture(html` <div>I should be on top</div> `)
          );
          contentNode.style.zIndex = zIndexVal;
        }
        return contentNode;
      }

      it('sets a z-index to make sure overlay is painted on top of siblings', async () => {
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          contentNode: await createZNode('auto', { mode: 'global' }),
        });
        await ctrl.show();
        // @ts-expect-error find out why config would/could be undfined
        expect(ctrl.content.style.zIndex).to.equal(`${ctrl.config.zIndex + 1}`);
        ctrl.updateConfig({ contentNode: await createZNode('auto', { mode: 'inline' }) });
        await ctrl.show();
        // @ts-expect-error find out why config would/could be undfined
        expect(ctrl.content.style.zIndex).to.equal(`${ctrl.config.zIndex + 1}`);

        ctrl.updateConfig({ contentNode: await createZNode('0', { mode: 'global' }) });
        await ctrl.show();
        // @ts-expect-error find out why config would/could be undfined
        expect(ctrl.content.style.zIndex).to.equal(`${ctrl.config.zIndex + 1}`);
        ctrl.updateConfig({ contentNode: await createZNode('0', { mode: 'inline' }) });
        await ctrl.show();
        // @ts-expect-error find out why config would/could be undfined
        expect(ctrl.content.style.zIndex).to.equal(`${ctrl.config.zIndex + 1}`);
      });

      it("doesn't touch the value of .contentNode", async () => {
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          contentNode: await createZNode('auto', { mode: 'global' }),
        });
        expect(ctrl.contentNode.style.zIndex).to.equal('');
      });
    });

    describe('Offline content', () => {
      it('throws when passing a content node that was created "offline"', async () => {
        const contentNode = document.createElement('div');
        const createOverlayController = () => {
          new OverlayController({
            ...withLocalTestConfig(),
            contentNode,
          });
        };

        expect(createOverlayController).to.throw(
          '[OverlayController] Could not find a render target, makes sure contentNode has a parent element (or contentWrapperNode is connected)',
        );
      });

      it('succeeds when passing a content node that was created "online"', async () => {
        const contentNode = /** @type {HTMLElement} */ (fixtureSync('<div>'));
        const overlay = new OverlayController({
          ...withLocalTestConfig(),
          contentNode,
        });
        expect(overlay.contentNode.isConnected).to.be.true;
      });
    });
  });

  // TODO: Add more teardown feature tests
  describe('Teardown', () => {
    it('does not throw nor finish showing when torn down while a local show() is in flight', async () => {
      const ctrl = new OverlayController({ ...withLocalTestConfig() });
      const originalPopperModule = OverlayController.popperModule;
      // @ts-ignore - popperModule is set in the test environment
      const { createPopper } = await originalPopperModule;
      // Tear down in the microtask right after the popper instance got created, before show()
      // continues with positioning it (as happens when the host gets disconnected meanwhile)
      // @ts-ignore - only createPopper is used by OverlayController
      OverlayController.popperModule = Promise.resolve({
        /** @param {any[]} args */
        createPopper: (...args) => {
          // @ts-ignore
          const instance = createPopper(...args);
          queueMicrotask(() => ctrl.teardown());
          return instance;
        },
      });
      const showSpy = sinon.spy();
      ctrl.addEventListener('show', showSpy);
      try {
        /** @type {unknown} */
        let error;
        await ctrl.show().catch(e => {
          error = e;
        });
        expect(error).to.be.undefined;
        expect(showSpy.callCount).to.equal(0);
        expect(ctrl.contentNode.hasAttribute('data-open')).to.be.false;
      } finally {
        OverlayController.popperModule = originalPopperModule;
      }
    });

    it('does not throw when updateConfig() runs while a local show() is positioning', async () => {
      const ctrl = new OverlayController({ ...withLocalTestConfig() });
      const originalPopperModule = OverlayController.popperModule;
      // @ts-ignore - popperModule is set in the test environment
      const { createPopper } = await originalPopperModule;
      let updated = false;
      // updateConfig() with a changed config tears down (destroying the popper instance) and sets up again
      // @ts-ignore - only createPopper is used by OverlayController
      OverlayController.popperModule = Promise.resolve({
        /** @param {any[]} args */
        createPopper: (...args) => {
          // @ts-ignore
          const instance = createPopper(...args);
          if (!updated) {
            updated = true;
            queueMicrotask(() => ctrl.updateConfig({ hidesOnEsc: !ctrl.config?.hidesOnEsc }));
          }
          return instance;
        },
      });
      try {
        /** @type {unknown} */
        let error;
        await ctrl.show().catch(e => {
          error = e;
        });
        expect(error).to.be.undefined;
        expect(updated).to.be.true;
      } finally {
        OverlayController.popperModule = originalPopperModule;
        ctrl.teardown();
      }
    });

    it('allows removing content after teardown without leaving nodes in the DOM', async () => {
      const contentNode = /** @type {HTMLElement} */ (fixtureSync('<div>notification</div>'));
      const ctrl = new OverlayController({ placementMode: 'global', contentNode });
      const wrapper = ctrl.content;
      await ctrl.show();

      ctrl.teardown();
      ctrl.content.remove();

      expect(contentNode.isConnected).to.be.false;
      expect(wrapper.isConnected).to.be.false;
      expect(isRegisteredOnManager(ctrl)).to.be.false;
      ctrl.teardown();
    });

    it('recreates wrappers after teardown while keeping content available', () => {
      const contentNode = /** @type {HTMLElement} */ (fixtureSync('<div>notification</div>'));
      const ctrl = new OverlayController({ placementMode: 'global', contentNode });
      const wrapper = ctrl.content;

      ctrl.teardown();
      expect(ctrl.content).to.equal(contentNode);
      ctrl.updateConfig({ placementMode: 'global', contentNode });

      expect(ctrl.content).not.to.equal(wrapper);
      expect(ctrl.content.contains(contentNode)).to.be.true;
    });

    it('unregisters itself from overlayManager', async () => {
      const ctrl = new OverlayController(withGlobalTestConfig());

      expect(isRegisteredOnManager(ctrl)).to.be.true;

      ctrl.teardown();

      expect(isRegisteredOnManager(ctrl)).to.be.false;
    });

    it('handles removal from DOM gracefully when overlay is open', async () => {
      const contentNode = /** @type {HTMLElement} */ (fixtureSync(html`<div>my content</div>`));
      const ctrl = new OverlayController({
        placementMode: 'global',
        contentNode,
      });
      await ctrl.show();
      expect(ctrl.isShown).to.be.true;
      expect(isRegisteredOnManager(ctrl)).to.be.true;

      // Remove contentNode from DOM (simulates element being removed while open)
      contentNode.parentElement?.removeChild(contentNode);

      // Manually trigger teardown (normally happens via disconnectedCallback in OverlayMixin)
      ctrl.teardown();

      // Teardown should complete without errors
      expect(isRegisteredOnManager(ctrl)).to.be.false;
    });

    it('does not throw when hide() is called after teardown() on a shown controller', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });
      await ctrl.show();
      expect(ctrl.isShown).to.be.true;

      // teardown removes the controller from the manager
      ctrl.teardown();
      expect(isRegisteredOnManager(ctrl)).to.be.false;

      // hide() should handle gracefully that the controller is no longer on the manager
      await ctrl.hide();
      expect(ctrl.isShown).to.be.false;
    });

    it('cleans up the dom structure it created', async () => {
      const contentNode = /** @type {HTMLElement} */ (fixtureSync(html`<div>my content</div>`));
      const ctrl = new OverlayController({
        placementMode: 'global',
        contentNode,
      });
      await ctrl.show();
      expect(ctrl.contentWrapperNode).to.exist;
      expect(ctrl.__wrappingDialogNode).to.exist;

      await ctrl.teardown();
      expect(ctrl.contentWrapperNode).to.not.exist;
      expect(ctrl.__wrappingDialogNode).to.not.exist;
    });

    it('destroys its Popper instance', async () => {
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
      });
      await ctrl.show();
      const popper = /** @type {import('@popperjs/core').Instance} */ (ctrl._popper);
      expect(popper).to.exist;
      const destroySpy = sinon.spy(popper, 'destroy');

      ctrl.teardown();
      expect(destroySpy.callCount).to.equal(1);
      expect(ctrl._popper).to.be.undefined;
    });
  });

  describe('Node Configuration', () => {
    describe('Content', async () => {
      it('accepts a .contentNode for displaying content of the overlay', async () => {
        const myContentNode = /** @type {HTMLElement} */ (fixtureSync('<p>direct node</p>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          contentNode: myContentNode,
        });
        expect(ctrl.contentNode).to.have.trimmed.text('direct node');
        expect(ctrl.contentNode).to.equal(myContentNode);
      });

      describe('Embedded dom structure', async () => {
        describe('When projected in shadow dom', async () => {
          it('wraps a .contentWrapperNode for style application and a <dialog role="none"> for top layer paints', async () => {
            const tagString = defineCE(
              class extends HTMLElement {
                constructor() {
                  super();
                  this.attachShadow({ mode: 'open' });
                }

                connectedCallback() {
                  /** @type {ShadowRoot} */
                  (this.shadowRoot).innerHTML = '<slot name="content"></slot>';
                  this.innerHTML = '<div slot="content">projected</div>';
                }
              },
            );

            const el = /** @type {HTMLElement} */ (fixtureSync(`<${tagString}></${tagString}>`));
            const myContentNode = /** @type {HTMLElement} */ (el.querySelector('[slot=content]'));
            const ctrl = new OverlayController({
              ...withGlobalTestConfig(),
              contentNode: myContentNode,
            });

            expect(ctrl.contentNode.assignedSlot?.parentElement).to.equal(ctrl.contentWrapperNode);
            expect(ctrl.contentWrapperNode.parentElement?.tagName).to.equal('DIALOG');

            normalizeOverlayContentWapper(ctrl.contentWrapperNode);

            // The total dom structure created...
            expect(el).shadowDom.to.equal(
              `
              <dialog data-overlay-outer-wrapper="" open="" role="none" style="${wrappingDialogNodeStyle}">
                <div data-id="content-wrapper">
                  <slot name="content">
                  </slot>
                </div>
              </dialog>
            `,
              { ignoreAttributes: ['closedby'] },
            );

            expect(el).lightDom.to.equal(`<div data-content="" slot="content">projected</div>`);
          });
        });

        describe('When in light dom', async () => {
          it('wraps a .contentWrapperNode for style application and a <dialog role="none"> for top layer paints', async () => {
            const el = fixtureSync('<section><div id="content">non projected</div></section>');
            const myContentNode = /** @type {HTMLElement} */ (el.querySelector('#content'));
            const ctrl = new OverlayController({
              ...withGlobalTestConfig(),
              contentNode: myContentNode,
            });
            expect(ctrl.contentNode.parentElement).to.equal(ctrl.contentWrapperNode);
            expect(ctrl.contentWrapperNode.parentElement?.tagName).to.equal('DIALOG');

            normalizeOverlayContentWapper(ctrl.contentWrapperNode);

            // The total dom structure created...
            expect(el).lightDom.to.equal(
              `
              <dialog data-overlay-outer-wrapper="" open="" role="none" style="${wrappingDialogNodeStyle}">
                <div data-id="content-wrapper">
                  <div data-content="" id="content">non projected</div>
                </div>
              </dialog>
          `,
              { ignoreAttributes: ['closedby'] },
            );
          });
        });

        describe('When .contentWrapperNode is provided in a host that is not connected yet', () => {
          /** @param {{ nested?: boolean }} [opts] */
          function createDisconnectedHost({ nested = false } = {}) {
            const host = document.createElement('div');
            const shadowRoot = host.attachShadow({ mode: 'open' });
            const wrapper = document.createElement('div');
            wrapper.setAttribute('data-id', 'content-wrapper');
            wrapper.innerHTML = '<slot name="content"></slot>';
            if (nested) {
              const section = document.createElement('section');
              section.appendChild(wrapper);
              shadowRoot.appendChild(section);
            } else {
              shadowRoot.appendChild(wrapper);
            }
            const content = document.createElement('div');
            content.slot = 'content';
            content.textContent = 'projected';
            host.appendChild(content);
            return { host, shadowRoot, wrapper, content };
          }

          it('does not throw and keeps the projected slot inside the wrapper', async () => {
            const { host, shadowRoot, wrapper, content } = createDisconnectedHost();
            expect(wrapper.isConnected).to.be.false;
            const slot = /** @type {HTMLSlotElement} */ (content.assignedSlot);

            const ctrl = new OverlayController({
              ...withGlobalTestConfig(),
              contentNode: content,
              contentWrapperNode: wrapper,
            });

            expect(ctrl.contentWrapperNode).to.equal(wrapper);
            expect(wrapper.parentElement?.tagName).to.equal('DIALOG');
            expect(slot.parentElement).to.equal(wrapper);
            expect(content.parentElement).to.equal(host);
            expect(shadowRoot.querySelectorAll('slot').length).to.equal(1);
          });

          it('restores the same relocated slot at its original position on teardown', async () => {
            const { host, shadowRoot, wrapper, content } = createDisconnectedHost({ nested: true });
            const section = /** @type {HTMLElement} */ (shadowRoot.querySelector('section'));
            const slot = /** @type {HTMLSlotElement} */ (content.assignedSlot);
            const ctrl = new OverlayController({
              ...withGlobalTestConfig(),
              contentNode: content,
              contentWrapperNode: wrapper,
            });

            ctrl.teardown();

            expect(content.parentElement).to.equal(host);
            expect(wrapper.parentElement).to.equal(section);
            expect(slot.parentElement).to.equal(wrapper);
            expect(shadowRoot.querySelector('dialog')).to.be.null;
            expect(shadowRoot.querySelector('slot')).to.equal(slot);
          });

          it('survives repeated updateConfig calls and keeps slot ownership', async () => {
            const { host, shadowRoot, wrapper, content } = createDisconnectedHost();
            const slot = /** @type {HTMLSlotElement} */ (content.assignedSlot);
            const ctrl = new OverlayController({
              ...withGlobalTestConfig(),
              contentNode: content,
              contentWrapperNode: wrapper,
            });

            expect(() => ctrl.updateConfig({ trapsKeyboardFocus: true })).to.not.throw();
            expect(() => ctrl.updateConfig({ trapsKeyboardFocus: false })).to.not.throw();

            expect(content.parentElement).to.equal(host);
            expect(shadowRoot.querySelectorAll('slot').length).to.equal(1);
            expect(shadowRoot.querySelector('slot')).to.equal(slot);
            expect(wrapper.contains(slot)).to.be.true;
          });
        });

        describe('When .contenWrapperNode provided', async () => {
          it('keeps the .contentWrapperNode for style application and wraps a <dialog role="none"> for top layer paints', async () => {
            const tagString = defineCE(
              class extends HTMLElement {
                constructor() {
                  super();
                  this.attachShadow({ mode: 'open' });
                }

                connectedCallback() {
                  /** @type {ShadowRoot} */
                  (this.shadowRoot).innerHTML = '<div><slot name="content"></slot></div>';
                  this.innerHTML = '<div slot="content">projected</div>';
                }
              },
            );

            const el = /** @type {HTMLElement} */ (fixtureSync(`<${tagString}></${tagString}>`));
            const myContentNode = /** @type {HTMLElement} */ (el.querySelector('[slot=content]'));
            const myContentWrapper = /** @type {HTMLElement} */ (
              el.shadowRoot?.querySelector('div')
            );
            const ctrl = new OverlayController({
              ...withGlobalTestConfig(),
              contentNode: myContentNode,
              contentWrapperNode: myContentWrapper,
            });

            normalizeOverlayContentWapper(ctrl.contentWrapperNode);

            // The total dom structure created...
            expect(el).shadowDom.to.equal(
              `
              <dialog data-overlay-outer-wrapper="" open="" role="none" style="${wrappingDialogNodeStyle}">
                <div data-id="content-wrapper">
                  <slot name="content"></slot>
                </div>
              </dialog>
            `,
              { ignoreAttributes: ['closedby'] },
            );
          });

          it("uses the .contentWrapperNode as container for Popper's arrow", async () => {
            const tagString = defineCE(
              class extends HTMLElement {
                constructor() {
                  super();
                  this.attachShadow({ mode: 'open' });
                }

                connectedCallback() {
                  /** @type {ShadowRoot} */
                  (this.shadowRoot).innerHTML = `
                    <div>
                      <div id="arrow"></div>
                      <slot name="content"></slot>
                    </div>`;
                  this.innerHTML = '<div slot="content">projected</div>';
                }
              },
            );

            const el = /** @type {HTMLElement} */ (fixtureSync(`<${tagString}></${tagString}>`));
            const myContentNode = /** @type {HTMLElement} */ (el.querySelector('[slot=content]'));
            const myContentWrapper = /** @type {HTMLElement} */ (
              el.shadowRoot?.querySelector('div')
            );
            const ctrl = new OverlayController({
              ...withLocalTestConfig(),
              contentNode: myContentNode,
              contentWrapperNode: myContentWrapper,
            });

            normalizeOverlayContentWapper(ctrl.contentWrapperNode);

            // The total dom structure created...
            expect(el).shadowDom.to.equal(
              `
              <dialog data-overlay-outer-wrapper="" open="" role="none" style="${wrappingDialogNodeStyle}">
                <div data-id="content-wrapper">
                  <div id="arrow"></div>
                  <slot name="content"></slot>
                </div>
              </dialog>
            `,
              { ignoreAttributes: ['closedby'] },
            );
          });
        });
      });
    });

    describe('Invoker / Reference', async () => {
      it('accepts a .invokerNode to directly set invoker', async () => {
        const myInvokerNode = /** @type {HTMLElement} */ (fixtureSync('<button>invoke</button>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          invokerNode: myInvokerNode,
        });
        expect(ctrl.invokerNode).to.equal(myInvokerNode);
        expect(ctrl.referenceNode).to.equal(undefined);
      });

      it('accepts a .referenceNode as positioning anchor different from .invokerNode', async () => {
        const myInvokerNode = /** @type {HTMLElement} */ (fixtureSync('<button>invoke</button>'));
        const myReferenceNode = /** @type {HTMLElement} */ (fixtureSync('<div>anchor</div>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          invokerNode: myInvokerNode,
          referenceNode: myReferenceNode,
        });
        expect(ctrl.referenceNode).to.equal(myReferenceNode);
        expect(ctrl.invokerNode).to.not.equal(ctrl.referenceNode);
      });
    });

    describe('Backdrop', () => {
      it('creates a .backdropNode inside <dialog> for guaranteed top layer paints and positioning opportunities', async () => {
        const tagString = defineCE(
          class extends HTMLElement {
            constructor() {
              super();
              this.attachShadow({ mode: 'open' });
            }

            connectedCallback() {
              /** @type {ShadowRoot} */
              (this.shadowRoot).innerHTML = '<slot name="content"></slot>';
              this.innerHTML = '<div slot="content">projected</div>';
            }
          },
        );

        const el = /** @type {HTMLElement} */ (fixtureSync(`<${tagString}></${tagString}>`));
        const myContentNode = /** @type {HTMLElement} */ (el.querySelector('[slot=content]'));

        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          contentNode: myContentNode,
          hasBackdrop: true,
        });

        normalizeOverlayContentWapper(ctrl.contentWrapperNode);

        // The total dom structure created...
        expect(el).shadowDom.to.equal(
          `
          <dialog data-overlay-outer-wrapper="" open="" role="none" style="${wrappingDialogNodeStyle}">
            <div class="overlays__backdrop"></div>
            <div data-id="content-wrapper">
              <slot name="content">
              </slot>
            </div>
          </dialog>
        `,
          { ignoreAttributes: ['closedby'] },
        );
      });
    });

    describe('When contentWrapperNode needs to be provided for correct arrow positioning', () => {
      it('uses contentWrapperNode as provided for local positioning', async () => {
        const el = /** @type {HTMLElement} */ (
          await fixture(html`
            <div id="contentWrapperNode">
              <div id="contentNode"></div>
              <my-arrow></my-arrow>
            </div>
          `)
        );

        const contentNode = /** @type {HTMLElement} */ (el.querySelector('#contentNode'));
        const contentWrapperNode = el;

        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          contentNode,
          contentWrapperNode,
        });

        expect(ctrl.contentWrapperNode).to.equal(contentWrapperNode);
      });
    });
  });

  // TODO: make features modular (so they can be treeshaken) and test their lifecycle within this desrcibe
  describe('Feature Configuration', () => {
    describe('trapsKeyboardFocus', () => {
      it('focuses the overlay on show', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
        });
        await ctrl.show();
        expect(isActiveElement(ctrl.contentNode)).to.be.true;
      });

      it('handles a focus on the wrapping dialog exactly once, also after repeated shows', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
        });
        await ctrl.show();
        await ctrl.hide();
        await ctrl.show();
        await ctrl.hide();
        await ctrl.show();

        const focusSpy = sinon.spy(ctrl.contentNode, 'focus');
        ctrl.__wrappingDialogNode?.dispatchEvent(new Event('focus'));
        focusSpy.restore();
        expect(focusSpy.callCount).to.equal(1);
      });

      it('removes its window Shift key listeners when torn down while shown', async () => {
        const addSpy = sinon.spy(window, 'addEventListener');
        const removeSpy = sinon.spy(window, 'removeEventListener');
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
        });
        await ctrl.show();
        ctrl.teardown();
        addSpy.restore();
        removeSpy.restore();

        /** @param {sinon.SinonSpy} spy */
        const getKeyListeners = spy =>
          spy
            .getCalls()
            .filter(call => ['keydown', 'keyup'].includes(call.args[0]))
            .map(call => call.args[1]);
        const added = getKeyListeners(addSpy);
        const removed = getKeyListeners(removeSpy);
        expect(added).to.have.length(2);
        expect(added.filter(listener => !removed.includes(listener))).to.deep.equal([]);
      });

      it('keeps focus within the overlay e.g. you can not tab out by accident', async function keepsFocusWithinOverlay() {
        // WebKit does not move the focus the way this test expects while tabbing (measured on WebKit
        // 16.4 in the Safari 16 gate). WebKit's Linux ports (WPE/GTK, used by Playwright) report a Mac
        // Safari user agent, so `isMacSafari` skips it in all WebKit runs, not only on macOS; the `isMacSafari`
        // branch at the end documents the order WebKit was expected to follow. Chromium and Firefox run it.
        if (browserDetection.isMacSafari) {
          this.skip();
        }
        const contentNode = /** @type {HTMLElement} */ (
          await fixture(html` <div><input id="input1" /><input id="input2" /></div> `)
        );
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
          contentNode,
        });
        await ctrl.show();

        await fixture(html`<button>click me</button>`);
        const input1 = ctrl.contentNode.querySelectorAll('input')[0];
        const input2 = ctrl.contentNode.querySelectorAll('input')[1];
        input2.focus();
        await sendKeys({ press: 'Tab' });

        if (browserDetection.isChrome) {
          expect(isActiveElement(document.body)).to.be.true;
          await sendKeys({ press: 'Tab' });
          expect(isActiveElement(input1)).to.be.true;
        }
        if (browserDetection.isFirefox) {
          // For some reason with the headless firefox setup,
          // once we focus on the latest focusable element, `input2` in this case,
          // any further Tab presses keeps the focus on `input2` element
          expect(isActiveElement(input2)).to.be.true;
          await sendKeys({ press: 'Tab' });
          expect(isActiveElement(input2)).to.be.true;
        }
        if (browserDetection.isMacSafari) {
          expect(isActiveElement(document.body)).to.be.true;
          await sendKeys({ press: 'Tab' });
          expect(isActiveElement(ctrl.contentNode)).to.be.true;
          await sendKeys({ press: 'Tab' });
          expect(isActiveElement(input1)).to.be.true;
        }
      });

      it('focuses the element with [autofocus] when dialog gets opened', async () => {
        const contentNode = /** @type {HTMLElement} */ (
          await fixture(html` <div><input id="input1" /><input id="input2" autofocus /></div> `)
        );
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
          contentNode,
        });
        await ctrl.show();

        const input2 = ctrl.contentNode.querySelectorAll('input')[1];
        expect(isActiveElement(input2)).to.be.true;
      });

      it('focuses the contentNode when dialog gets opened and there is no [autofocus]', async () => {
        const contentNode = /** @type {HTMLElement} */ (
          await fixture(html` <div><input id="input1" /><input id="input2" /></div> `)
        );
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
          contentNode,
        });
        await ctrl.show();
        expect(isActiveElement(contentNode)).to.be.true;
      });

      it('allows to move the focus outside of the overlay if trapsKeyboardFocus is disabled', async () => {
        const contentNode = /** @type {HTMLElement} */ (await fixture(html`<div><input /></div>`));

        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          contentNode,
          trapsKeyboardFocus: false,
        });
        // add element to dom to allow focus
        /** @type {HTMLElement} */ (await fixture(html`${ctrl.content}`));
        await ctrl.show();

        const elOutside = /** @type {HTMLElement} */ (await fixture(html`<input />`));
        const input = /** @type {HTMLInputElement} */ (ctrl.contentNode.querySelector('input'));

        input.focus();
        simulateTab();

        expect(isActiveElement(elOutside)).to.be.true;
      });

      it('keeps focus within overlay with multiple overlays with all traps on true', async () => {
        const ctrl0 = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
        });

        const ctrl1 = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
        });

        await ctrl0.show();
        await ctrl1.show();
        expect(isActiveElement(ctrl1.contentNode)).to.be.true;

        await ctrl1.hide();
        expect(isActiveElement(ctrl0.contentNode)).to.be.true;
      });

      it('warns when contentNode is a host for a shadowRoot', async () => {
        const warnSpy = sinon.spy(console, 'warn');

        const contentNode = /** @type {HTMLDivElement} */ (await fixture(html` <div></div> `));
        contentNode.attachShadow({ mode: 'open' });
        const shadowRootContentNode = /** @type {HTMLElement} */ (
          await fixture(html` <div><input id="input1" /><input id="input2" /></div> `)
        );
        contentNode.shadowRoot?.appendChild(shadowRootContentNode);

        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
          contentNode,
        });
        await ctrl.show();

        // @ts-expect-error
        expect(console.warn.args[0][0]).to.equal(
          '[overlays]: For best accessibility (compatibility with Safari + VoiceOver), provide a contentNode that is not a host for a shadow root',
        );
        warnSpy.restore();
      });
    });

    describe('hidesOnEsc', () => {
      it('hides on [Escape] press', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnEsc: true,
        });
        await ctrl.show();
        await mimicEscapePress(ctrl.contentNode);
        expect(ctrl.isShown).to.be.false;
      });

      it('stays shown on [Escape] press with `.hidesOnEsc` set to false', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnEsc: false,
        });
        await ctrl.show();
        await mimicEscapePress(ctrl.contentNode);
        expect(ctrl.isShown).to.be.true;
      });

      it('stays shown on [Escape] press on outside element', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnEsc: true,
        });
        await ctrl.show();
        await mimicEscapePress(document);
        expect(ctrl.isShown).to.be.true;
      });

      it('stays shown on [Escape] press with modal <dialog> and `.hidesOnEsc` is false', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          trapsKeyboardFocus: true,
          hidesOnEsc: false,
        });
        await ctrl.show();
        await mimicEscapePress(ctrl.contentNode);
        expect(ctrl.isShown).to.be.true;
      });

      it('parent stays shown on [Escape] press in a nested overlay', async () => {
        const parentContent = /** @type {HTMLDivElement} */ (
          await fixture(
            html` <!-- -->
              <div id="parent-overlay--hidesOnEsc">
                <div id="child-overlay--hidesOnEsc">we press [Escape] here</div>
              </div>`,
          )
        );
        const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);

        await mimicEscapePress(childOverlay.contentNode);

        expect(parentOverlay.isShown).to.be.true;
        expect(childOverlay.isShown).to.be.false;
      });
    });

    describe('hidesOnOutsideEsc', () => {
      it('hides on [Escape] press on outside element', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnOutsideEsc: true,
        });
        await ctrl.show();
        await mimicEscapePress(document);
        expect(ctrl.isShown).to.be.false;
      });

      it('stays shown on [Escape] press on inside element', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnOutsideEsc: true,
        });
        await ctrl.show();
        await mimicEscapePress(ctrl.contentNode);
        expect(ctrl.isShown).to.be.true;
      });

      it('stays shown on [Escape] press in a nested overlay', async () => {
        const parentContent = /** @type {HTMLDivElement} */ (
          await fixture(
            html` <!-- -->
              <div id="parent-overlay--hidesOnOutsideEsc">
                <div id="child-overlay--hidesOnOutsideEsc">we press [Escape] here</div>
              </div>`,
          )
        );
        const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
        await mimicEscapePress(childOverlay.contentNode);

        expect(parentOverlay.isShown).to.be.true;
        expect(childOverlay.isShown).to.be.true;
      });
    });

    describe('Nested hidesOnEsc / hidesOnOutsideEsc', () => {
      describe('Parent has hidesOnEsc and child has hidesOnOutsideEsc', () => {
        it('on [Escape] press in child overlay: parent hides, child stays shown', async () => {
          const parentContent = /** @type {HTMLDivElement} */ (
            await fixture(
              html` <!-- -->
                <div id="parent-overlay--hidesOnEsc">
                  <div id="child-overlay--hidesOnOutsideEsc">we press [Escape] here</div>
                </div>`,
            )
          );
          const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
          await mimicEscapePress(childOverlay.contentNode);
          await childOverlay._showComplete;
          await parentOverlay._showComplete;
          await childOverlay._hideComplete;
          await parentOverlay._hideComplete;
          if (!childOverlay.isShown) {
            await waitUntil(() => childOverlay.isShown);
          }
          if (parentOverlay.isShown) {
            await waitUntil(() => !parentOverlay.isShown);
          }
          await childOverlay.teardown();
          await parentOverlay.teardown();
        });

        it('on [Escape] press outside overlays: parent stays shown, child hides', async () => {
          const parentContent = /** @type {HTMLDivElement} */ (
            await fixture(
              html` <!-- we press [Escape] here -->
                <div id="parent-overlay--hidesOnEsc">
                  <div id="child-overlay--hidesOnOutsideEsc"></div>
                </div>`,
            )
          );
          const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
          await mimicEscapePress(document);

          expect(parentOverlay.isShown).to.be.true;
          expect(childOverlay.isShown).to.be.false;
        });

        it('on [Escape] press in parent overlay: parent is hidden, child is hidden', async () => {
          const parentContent = /** @type {HTMLDivElement} */ (
            await fixture(
              html` <!-- -->
                <div id="parent-overlay--hidesOnEsc">
                  we press [Escape] here
                  <div id="child-overlay--hidesOnOutsideEsc"></div>
                </div>`,
            )
          );
          const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
          await mimicEscapePress(parentContent);

          expect(parentOverlay.isShown).to.be.false;
          expect(childOverlay.isShown).to.be.false;
        });
      });
      describe('Parent has hidesOnOutsideEsc and child has hidesOnEsc', () => {
        it('on [Escape] press in child overlay: parent stays shown, child hides', async () => {
          const parentContent = /** @type {HTMLDivElement} */ (
            await fixture(
              html` <!-- -->
                <div id="parent-overlay--hidesOnOutsideEsc">
                  <div id="child-overlay--hidesOnEsc">we press [Escape] here</div>
                </div>`,
            )
          );
          const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
          await mimicEscapePress(childOverlay.contentNode);

          expect(parentOverlay.isShown).to.be.true;
          expect(childOverlay.isShown).to.be.false;
        });

        it('on [Escape] press outside overlays: parent hides, child stays shown', async () => {
          const parentContent = /** @type {HTMLDivElement} */ (
            await fixture(
              html` <!-- we press [Escape] here -->
                <div id="parent-overlay--hidesOnOutsideEsc">
                  <div id="child-overlay--hidesOnEsc"></div>
                </div>`,
            )
          );
          const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
          await mimicEscapePress(document);

          expect(parentOverlay.isShown).to.be.false;
          expect(childOverlay.isShown).to.be.true;
        });

        it('on [Escape] press in parent overlay: parent hides, child stays shown', async () => {
          const parentContent = /** @type {HTMLDivElement} */ (
            await fixture(
              html` <!-- we press [Escape] here -->
                <div id="parent-overlay--hidesOnOutsideEsc">
                  <div id="child-overlay--hidesOnEsc"></div>
                </div>`,
            )
          );
          const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
          await mimicEscapePress(document);

          expect(parentOverlay.isShown).to.be.false;
          expect(childOverlay.isShown).to.be.true;
        });
      });

      describe('With shadow dom', () => {
        it('on [Escape] press in child overlay in shadow root: parent hides, child stays shown', async () => {
          const parentContent = /** @type {HTMLDivElement} */ (
            await fixture(
              html` <!-- -->
                <div id="parent-overlay--hidesOnEsc" data-convert-to-shadow-root>
                  <div id="child-overlay--hidesOnOutsideEsc">we press [Escape] here</div>
                </div>`,
            )
          );
          const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
          await mimicEscapePress(childOverlay.contentNode);

          expect(parentOverlay.isShown).to.be.false;
          expect(childOverlay.isShown).to.be.true;
        });
      });
    });

    describe('hidesOnOutsideClick', () => {
      it('hides on outside click', async () => {
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>Content</div>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnOutsideClick: true,
          contentNode,
        });
        await ctrl.show();
        mimicClick(document.body);
        await aTimeout(0);
        expect(ctrl.isShown).to.be.false;

        await ctrl.show();
        await mimicClick(document.body, { isAsync: true });
        await aTimeout(0);
        expect(ctrl.isShown).to.be.false;
      });

      it('doesn\'t hide on "inside" click', async () => {
        const invokerNode = /** @type {HTMLElement} */ (await fixture('<button>Invoker</button>'));
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>Content</div>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnOutsideClick: true,
          contentNode,
          invokerNode,
        });
        await ctrl.show();

        // Don't hide on invoker click
        ctrl.invokerNode?.click();
        await aTimeout(0);
        expect(ctrl.isShown).to.be.true;

        // Don't hide on inside (content) click
        ctrl.contentNode.click();
        await aTimeout(0);

        expect(ctrl.isShown).to.be.true;

        // Don't hide on inside mousedown & outside mouseup
        await mimicClick(ctrl.contentNode, { releaseElement: document.body, isAsync: true });

        await aTimeout(0);
        expect(ctrl.isShown).to.be.true;

        // Important to check if it can be still shown after, because we do some hacks inside
        await ctrl.hide();
        expect(ctrl.isShown).to.be.false;
        await ctrl.show();
        expect(ctrl.isShown).to.be.true;
      });

      it('only hides when both mousedown and mouseup events are outside', async () => {
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>Content</div>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnOutsideClick: true,
          contentNode,
          invokerNode: /** @type {HTMLElement} */ (
            fixtureSync(html`
              <div role="button" style="width: 100px; height: 20px;">Invoker</div>
            `)
          ),
        });
        await ctrl.show();
        mimicClick(document.body, { releaseElement: contentNode });
        await aTimeout(0);
        expect(ctrl.isShown).to.be.true;

        mimicClick(contentNode, { releaseElement: document.body });
        await aTimeout(0);
        expect(ctrl.isShown).to.be.true;

        mimicClick(document.body, {
          releaseElement: /** @type {HTMLElement} */ (ctrl.invokerNode),
        });
        await aTimeout(0);
        expect(ctrl.isShown).to.be.true;

        mimicClick(/** @type {HTMLElement} */ (ctrl.invokerNode), {
          releaseElement: document.body,
        });
        await aTimeout(0);
        expect(ctrl.isShown).to.be.true;

        mimicClick(document.body);
        await aTimeout(0);
        expect(ctrl.isShown).to.be.false;
      });

      it('doesn\'t hide on "inside sub shadow dom" click', async () => {
        const invokerNode = /** @type {HTMLElement} */ (await fixture('<button>Invoker</button>'));
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>Content</div>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnOutsideClick: true,
          contentNode,
          invokerNode,
        });
        await ctrl.show();

        // Works as well when clicked content element lives in shadow dom
        const tagString = defineCE(
          class extends HTMLElement {
            constructor() {
              super();
              this.attachShadow({ mode: 'open' });
            }

            connectedCallback() {
              /** @type {ShadowRoot} */
              (this.shadowRoot).innerHTML = '<div><button>click me</button></div>';
            }
          },
        );
        const tag = unsafeStatic(tagString);
        ctrl.updateConfig({
          contentNode: /** @type {HTMLElement} */ (
            await fixture(html`
            <div>
              <div>Content</div>
              <${tag}></${tag}>
            </div>
          `)
          ),
        });
        await ctrl.show();

        // Don't hide on inside shadowDom click
        /** @type {ShadowRoot} */
        // @ts-expect-error
        ctrl.contentNode.querySelector(tagString).shadowRoot.querySelector('button').click();

        await aTimeout(0);
        expect(ctrl.isShown).to.be.true;

        // Important to check if it can be still shown after, because we do some hacks inside
        await ctrl.hide();
        expect(ctrl.isShown).to.be.false;
        await ctrl.show();
        expect(ctrl.isShown).to.be.true;
      });

      it('works with 3rd party code using "event.stopPropagation()" on bubble phase', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture('<div role="button">Invoker</div>')
        );
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>Content</div>'));
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          hidesOnOutsideClick: true,
          contentNode,
          invokerNode,
        });
        const stopProp = (/** @type {Event} */ e) => e.stopPropagation();
        const dom = await fixture(
          `
          <div>
            <div id="popup">${invokerNode}${contentNode}</div>
            <div id="third-party-noise" @click="${stopProp}" @mousedown="${stopProp}" @mouseup="${stopProp}">
              This element prevents our handlers from reaching the document click handler.
            </div>
          </div>
        `,
        );

        await ctrl.show();
        expect(ctrl.isShown).to.equal(true);

        const noiseEl = /** @type {HTMLElement} */ (dom.querySelector('#third-party-noise'));

        mimicClick(noiseEl);
        await aTimeout(0);
        expect(ctrl.isShown).to.equal(false);

        // Important to check if it can be still shown after, because we do some hacks inside
        await ctrl.show();
        expect(ctrl.isShown).to.equal(true);
      });

      it('works with 3rd party code using "event.stopPropagation()" on capture phase', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture(html`<div role="button">Invoker</div>`)
        );
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>Content</div>'));
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          hidesOnOutsideClick: true,
          contentNode,
          invokerNode,
        });
        const stopProp = (/** @type {Event} */ e) => e.stopPropagation();
        const dom = /** @type {HTMLElement} */ (
          await fixture(`
          <div>
            <div id="popup">${invokerNode}${ctrl.content}</div>
            <div id="third-party-noise">
              This element prevents our handlers from reaching the document click handler.
            </div>
          </div>
        `)
        );

        const noiseEl = /** @type {HTMLElement} */ (dom.querySelector('#third-party-noise'));

        noiseEl.addEventListener('click', stopProp, true);
        noiseEl.addEventListener('mousedown', stopProp, true);
        noiseEl.addEventListener('mouseup', stopProp, true);

        await ctrl.show();
        expect(ctrl.isShown).to.equal(true);

        mimicClick(noiseEl);
        await aTimeout(0);
        expect(ctrl.isShown).to.equal(false);

        // Important to check if it can be still shown after, because we do some hacks inside
        await ctrl.show();
        expect(ctrl.isShown).to.equal(true);
      });

      it('doesn\'t hide on "inside label" click', async () => {
        const contentNode = /** @type {HTMLElement} */ (
          await fixture(`
          <div>
            <label for="test">test</label>
            <input id="test">
            Content
          </div>`)
        );
        const labelNode = /** @type {HTMLElement} */ (contentNode.querySelector('label[for=test]'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnOutsideClick: true,
          contentNode,
        });
        await ctrl.show();

        // Don't hide on label click
        labelNode.click();
        await aTimeout(0);

        expect(ctrl.isShown).to.be.true;
      });

      it('hides when window is blurred (useful for iframes)', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hidesOnOutsideClick: true,
        });
        await ctrl.show();

        window.dispatchEvent(new Event('blur'));
        await aTimeout(0);

        expect(ctrl.isShown).to.be.false;
      });
    });

    describe('elementToFocusAfterHide', () => {
      it('focuses body when hiding by default', async () => {
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div><input /></div>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          viewportConfig: {
            placement: 'top-left',
          },
          contentNode,
        });

        await ctrl.show();
        const input = /** @type {HTMLInputElement} */ (contentNode.querySelector('input'));
        input.focus();
        expect(isActiveElement(input)).to.be.true;

        await ctrl.hide();
        expect(isActiveElement(document.body)).to.be.true;
      });

      it('supports elementToFocusAfterHide option to focus it when hiding', async () => {
        const input = /** @type {HTMLElement} */ (await fixture('<input />'));
        const contentNode = /** @type {HTMLElement} */ (
          await fixture('<div><textarea></textarea></div>')
        );
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          elementToFocusAfterHide: input,
          contentNode,
        });

        await ctrl.show();
        const textarea = /** @type {HTMLTextAreaElement} */ (contentNode.querySelector('textarea'));
        textarea.focus();
        expect(isActiveElement(textarea)).to.be.true;

        await ctrl.hide();
        expect(isActiveElement(input)).to.be.true;
        expect(isInViewport(input)).to.be.true;
      });

      it('supports elementToFocusAfterHide option when shadowRoot involved', async () => {
        const input = /** @type {HTMLElement} */ (await fixture('<input />'));
        const contentNode = /** @type {HTMLElement} */ (
          await fixture('<div><textarea></textarea></div>')
        );

        const shadowHost = document.createElement('div');
        shadowHost.attachShadow({ mode: 'open' });
        /** @type {ShadowRoot} */ (shadowHost.shadowRoot).innerHTML = `<slot></slot>`;
        shadowHost.appendChild(contentNode);
        document.body.appendChild(shadowHost);

        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          elementToFocusAfterHide: input,
          contentNode,
        });

        await ctrl.show();
        const textarea = /** @type {HTMLTextAreaElement} */ (contentNode.querySelector('textarea'));
        textarea.focus();
        expect(isActiveElement(textarea)).to.be.true;

        await ctrl.hide();
        expect(isActiveElement(input)).to.be.true;

        document.body.removeChild(shadowHost);
      });

      it(`only sets focus when outside world didn't take over already`, async () => {
        const input = /** @type {HTMLElement} */ (await fixture('<input />'));
        const outsideButton = /** @type {HTMLButtonElement} */ (await fixture('<button></button>'));
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>/div>'));
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          elementToFocusAfterHide: input,
          contentNode,
        });

        await ctrl.show();
        // an outside element has taken over focus
        outsideButton.focus();
        expect(isActiveElement(outsideButton)).to.be.true;

        await ctrl.hide();
        expect(isActiveElement(outsideButton)).to.be.true;
      });

      it('allows to set elementToFocusAfterHide on show', async () => {
        const input = /** @type {HTMLElement} */ (await fixture('<input />'));
        const contentNode = /** @type {HTMLElement} */ (
          await fixture('<div><textarea></textarea></div>')
        );
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          viewportConfig: {
            placement: 'top-left',
          },
          contentNode,
        });

        await ctrl.show(input);
        const textarea = /** @type {HTMLTextAreaElement} */ (contentNode.querySelector('textarea'));
        textarea.focus();
        expect(isActiveElement(textarea)).to.be.true;

        await ctrl.hide();
        expect(isActiveElement(input)).to.be.true;
      });
    });

    describe('preventsScroll', () => {
      it('prevent scrolling the background', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });

        await ctrl.show();
        expect(Array.from(document.body.classList)).to.contain('overlays-scroll-lock');

        await ctrl.hide();
        expect(Array.from(document.body.classList)).to.not.contain('overlays-scroll-lock');
      });

      it('keeps preventing of scrolling when multiple overlays are opened and closed', async () => {
        const ctrl0 = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });
        const ctrl1 = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });

        await ctrl0.show();
        await ctrl1.show();
        await ctrl1.hide();
        expect(Array.from(document.body.classList)).to.contain('overlays-scroll-lock');
      });

      it('does not accumulate body margins when nested overlays have preventsScroll', async () => {
        const ctrl0 = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });
        const ctrl1 = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });

        const originalMarginRight = document.body.style.marginRight;

        await ctrl0.show();
        const marginAfterFirst = document.body.style.marginRight;

        await ctrl1.show();
        const marginAfterSecond = document.body.style.marginRight;

        // The margin should NOT increase further when second overlay opens
        expect(marginAfterSecond).to.equal(marginAfterFirst);

        await ctrl1.hide();
        // After hiding second, first still prevents scroll — margin stays
        expect(document.body.style.marginRight).to.equal(marginAfterFirst);

        await ctrl0.hide();
        // After hiding all, original margin is restored
        expect(document.body.style.marginRight).to.equal(originalMarginRight);
      });

      it('restores body margin when overlay with preventsScroll is torn down while shown', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });

        const originalMarginRight = document.body.style.marginRight;

        await ctrl.show();
        const marginAfterShow = document.body.style.marginRight;
        // Margin should be set after show
        expect(marginAfterShow).to.not.equal(originalMarginRight);

        ctrl.teardown();
        // Margin should be restored after teardown
        expect(document.body.style.marginRight).to.equal(originalMarginRight);
      });

      it('does not break body margin when teardown() is called on a hidden overlay', async () => {
        const ctrl0 = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });
        const ctrl1 = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });

        const originalMarginRight = document.body.style.marginRight;

        // Show first overlay
        await ctrl0.show();
        const marginAfterFirst = document.body.style.marginRight;
        expect(marginAfterFirst).to.not.equal(originalMarginRight);

        // Teardown second overlay that was never shown
        ctrl1.teardown();
        // Margin should still be set by first overlay
        expect(document.body.style.marginRight).to.equal(marginAfterFirst);

        // Hide first overlay
        await ctrl0.hide();
        // Now margin should be restored
        expect(document.body.style.marginRight).to.equal(originalMarginRight);
      });

      it('does not break body margin when updateConfig() is called on a hidden overlay', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });

        const originalMarginRight = document.body.style.marginRight;

        // updateConfig calls teardown internally
        ctrl.updateConfig({
          ...withGlobalTestConfig(),
          preventsScroll: true,
        });

        // Margin should not be affected
        expect(document.body.style.marginRight).to.equal(originalMarginRight);

        // Show after updateConfig
        await ctrl.show();
        const marginAfterShow = document.body.style.marginRight;
        expect(marginAfterShow).to.not.equal(originalMarginRight);

        // Hide should restore
        await ctrl.hide();
        expect(document.body.style.marginRight).to.equal(originalMarginRight);
      });
    });

    describe('hasBackdrop', () => {
      it('has no backdrop by default', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
        });
        await ctrl.show();
        expect(ctrl.backdropNode).to.be.undefined;
      });

      it('supports a backdrop option', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hasBackdrop: false,
        });
        await ctrl.show();
        expect(ctrl.backdropNode).to.be.undefined;
        await ctrl.hide();

        const controllerWithBackdrop = new OverlayController({
          ...withGlobalTestConfig(),
          hasBackdrop: true,
        });
        await controllerWithBackdrop.show();
        expect(controllerWithBackdrop.backdropNode).to.have.class('overlays__backdrop');
      });

      it('reenables the backdrop when shown/hidden/shown', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          hasBackdrop: true,
        });
        await ctrl.show();
        expect(ctrl.backdropNode).to.have.class('overlays__backdrop');
        await ctrl.hide();
        await ctrl.show();
        expect(ctrl.backdropNode).to.have.class('overlays__backdrop');
      });

      it('adds and stacks backdrops if .hasBackdrop is enabled', async () => {
        const ctrl0 = new OverlayController({
          ...withGlobalTestConfig(),
          hasBackdrop: true,
        });
        await ctrl0.show();
        expect(ctrl0.backdropNode).to.have.class('overlays__backdrop');

        const ctrl1 = new OverlayController({
          ...withGlobalTestConfig(),
          hasBackdrop: false,
        });
        await ctrl1.show();
        expect(ctrl0.backdropNode).to.have.class('overlays__backdrop');
        expect(ctrl1.backdropNode).to.be.undefined;

        const ctrl2 = new OverlayController({
          ...withGlobalTestConfig(),
          hasBackdrop: true,
        });
        await ctrl2.show();

        expect(ctrl0.backdropNode).to.have.class('overlays__backdrop');
        expect(ctrl1.backdropNode).to.be.undefined;
        expect(ctrl2.backdropNode).to.have.class('overlays__backdrop');
      });
    });

    describe('locally placed overlay with hasBackdrop', () => {
      it('has no backdrop by default', async () => {
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
        });
        await ctrl.show();
        expect(ctrl.backdropNode).to.be.undefined;
      });

      it('supports a backdrop option', async () => {
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          hasBackdrop: false,
        });
        await ctrl.show();
        expect(ctrl.backdropNode).to.be.undefined;
        await ctrl.hide();

        const backdropNode = document.createElement('div');
        backdropNode.classList.add('custom-backdrop');

        const controllerWithBackdrop = new OverlayController({
          ...withLocalTestConfig(),
          hasBackdrop: true,
          backdropNode,
        });
        await controllerWithBackdrop.show();
        expect(controllerWithBackdrop.backdropNode).to.have.class('custom-backdrop');
      });

      it('reenables the backdrop when shown/hidden/shown', async () => {
        const backdropNode = document.createElement('div');
        backdropNode.classList.add('custom-backdrop');

        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          hasBackdrop: true,
          backdropNode,
        });
        await ctrl.show();
        expect(ctrl.backdropNode).to.have.class('custom-backdrop');
        await ctrl.hide();
        await ctrl.show();
        expect(ctrl.backdropNode).to.have.class('custom-backdrop');
      });

      it('adds and stacks backdrops if .hasBackdrop is enabled', async () => {
        const backdropNode = document.createElement('div');
        backdropNode.classList.add('custom-backdrop-zero');

        const ctrl0 = new OverlayController({
          ...withLocalTestConfig(),
          hasBackdrop: true,
          backdropNode,
        });
        await ctrl0.show();
        expect(ctrl0.backdropNode).to.have.class('custom-backdrop-zero');

        const ctrl1 = new OverlayController({
          ...withLocalTestConfig(),
          hasBackdrop: false,
        });
        await ctrl1.show();
        expect(ctrl0.backdropNode).to.have.class('custom-backdrop-zero');
        expect(ctrl1.backdropNode).to.be.undefined;

        const anotherBackdropNode = document.createElement('div');
        anotherBackdropNode.classList.add('custom-backdrop-two');

        const ctrl2 = new OverlayController({
          ...withLocalTestConfig(),
          hasBackdrop: true,
          backdropNode: anotherBackdropNode,
        });
        await ctrl2.show();

        expect(ctrl0.backdropNode).to.have.class('custom-backdrop-zero');
        expect(ctrl1.backdropNode).to.be.undefined;
        expect(ctrl2.backdropNode).to.have.class('custom-backdrop-two');
      });
    });

    describe('isBlocking', () => {
      it('prevents showing of other overlays', async () => {
        const ctrl0 = new OverlayController({
          ...withGlobalTestConfig(),
          isBlocking: false,
        });
        const ctrl1 = new OverlayController({
          ...withGlobalTestConfig(),
          isBlocking: false,
        });
        const ctrl2 = new OverlayController({
          ...withGlobalTestConfig(),
          isBlocking: true,
        });
        const ctrl3 = new OverlayController({
          ...withGlobalTestConfig(),
          isBlocking: false,
        });

        await ctrl0.show();
        await ctrl1.show();
        await ctrl2.show(); // blocking
        expect(ctrl0.__wrappingDialogNode).to.not.be.displayed;
        expect(ctrl1.__wrappingDialogNode).to.not.be.displayed;
        expect(ctrl2.__wrappingDialogNode).to.be.displayed;

        await ctrl3.show();
        await ctrl3._showComplete;
        expect(ctrl3.__wrappingDialogNode).to.be.displayed;

        await ctrl2.hide();
        await ctrl2._hideComplete;
        expect(ctrl0.__wrappingDialogNode).to.be.displayed;
        expect(ctrl1.__wrappingDialogNode).to.be.displayed;

        await ctrl2.show(); // blocking
        expect(ctrl0.__wrappingDialogNode).to.not.be.displayed;
        expect(ctrl1.__wrappingDialogNode).to.not.be.displayed;
        expect(ctrl2.__wrappingDialogNode).to.be.displayed;
        expect(ctrl3.__wrappingDialogNode).to.not.be.displayed;
      });

      it('keeps backdrop status when used in combination with blocking', async () => {
        const ctrl0 = new OverlayController({
          ...withGlobalTestConfig(),
          isBlocking: false,
          hasBackdrop: true,
        });
        await ctrl0.show();

        const ctrl1 = new OverlayController({
          ...withGlobalTestConfig(),
          isBlocking: false,
          hasBackdrop: true,
        });
        await ctrl1.show();
        await ctrl1.hide();
        expect(ctrl0.hasActiveBackdrop).to.be.true;
        expect(ctrl1.hasActiveBackdrop).to.be.false;

        await ctrl1.show();
        expect(ctrl0.hasActiveBackdrop).to.be.true;
        expect(ctrl1.hasActiveBackdrop).to.be.true;
      });
    });

    describe('elementToFocusOnShow', () => {
      it('adds tabindex="-1" to the content node when elementToFocusOnShow is true', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          isBlocking: false,
          elementToFocusOnShow: true,
        });
        const contentNode = /** @type {HTMLElement} */ (await fixture('<div>Content</div>'));
        ctrl.updateConfig({ contentNode });
        await ctrl.show();
        expect(contentNode.getAttribute('tabindex')).to.equal('-1');
      });

      it('makes contentNode the root of "next tab flow"', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          isBlocking: false,
          elementToFocusOnShow: true,
        });
        const contentNode = /** @type {HTMLElement} */ (
          await fixture('<div><button>Button</button></div>')
        );
        ctrl.updateConfig({ contentNode });
        await ctrl.show();
        const button = /** @type {HTMLButtonElement} */ (contentNode.querySelector('button'));
        button.focus();
        expect(isActiveElement(button)).to.be.true;
      });
    });

    describe('syncChildrenCloseState', () => {
      it('does not close all children of nested controllers when syncChildrenCloseState is false', async () => {
        const parentContent = /** @type {HTMLDivElement} */ (
          await fixture(
            html` <!-- -->
              <div data-sync-children-close-state id="parent-overlay">
                <div id="child-overlay">we open our child and it will close when parent does</div>
              </div>`,
          )
        );
        const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
        expect(parentOverlay.isShown).to.be.true;
        expect(childOverlay.isShown).to.be.true;

        await parentOverlay.hide();
        await childOverlay._hideComplete;
        expect(parentOverlay.isShown).to.be.false;
        expect(childOverlay.isShown).to.be.false;
      });

      it('does not close all children of nested controllers when syncChildrenCloseState is false', async () => {
        const parentContent = /** @type {HTMLDivElement} */ (
          await fixture(
            html` <!-- -->
              <div id="parent-overlay">
                <div id="child-overlay">
                  we open our child and it will not close when parent does
                </div>
              </div>`,
          )
        );
        const { parentOverlay, childOverlay } = await createNestedEscControllers(parentContent);
        expect(parentOverlay.isShown).to.be.true;
        expect(childOverlay.isShown).to.be.true;

        await parentOverlay.hide();
        expect(parentOverlay.isShown).to.be.false;
        expect(childOverlay.isShown).to.be.true;
      });
    });

    describe('isActivated', () => {
      it('allows to conditionally disable overlay/openable functionality (for responsive context like nav menus, accordions/collapsibles vs plain headings/content etc.)', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          isActivated: false,
        });
        expect(ctrl.__hasSetup).to.be.false;
        ctrl.updateConfig({
          isActivated: true,
        });
        expect(ctrl.__hasSetup).to.be.true;
      });

      it('makes show() a no-op while not activated, like hide()', async () => {
        const ctrl = new OverlayController({
          ...withGlobalTestConfig(),
          isActivated: false,
        });
        const showSpy = sinon.spy();
        ctrl.addEventListener('show', showSpy);
        await ctrl.show();
        expect(ctrl.isShown).to.be.false;
        expect(showSpy.callCount).to.equal(0);
        expect(ctrl.__hasSetup).to.be.false;
      });
    });
  });

  describe('Controller api', () => {
    it('reads back the elevation that was set', async () => {
      const ctrl = new OverlayController({ ...withGlobalTestConfig() });
      ctrl.elevation = 3;
      expect(ctrl.elevation).to.equal(3);
      // @ts-expect-error find out why config would/could be undfined
      expect(ctrl.content.style.zIndex).to.equal(`${ctrl.config.zIndex + 3}`);
    });

    it('exposes .invoker as alias of .invokerNode and .popperConfig from the config', async () => {
      const popperConfig = { placement: /** @type {const} */ ('top') };
      const ctrl = new OverlayController({ ...withLocalTestConfig(), popperConfig });
      expect(ctrl.invoker).to.equal(ctrl.invokerNode);
      expect(ctrl.popperConfig.placement).to.equal('top');
    });

    it('makes an absolutely positioned contentNode static inside its wrappers', async () => {
      const contentNode = /** @type {HTMLElement} */ (
        await fixture(html`<div style="position: absolute;">content</div>`)
      );
      const ctrl = new OverlayController({ ...withGlobalTestConfig(), contentNode });
      expect(ctrl.contentNode.style.position).to.equal('static');
    });

    it('gives a local contentNode without z-index a z-index of 1 in the "setup" phase of _handleZIndex', async () => {
      const contentNode = /** @type {HTMLElement} */ (await fixture(html`<div>content</div>`));
      const ctrl = new OverlayController({ ...withLocalTestConfig(), contentNode });
      // @ts-ignore - protected
      ctrl._handleZIndex({ phase: 'setup' });
      expect(contentNode.style.zIndex).to.equal('1');

      contentNode.style.zIndex = '5';
      // @ts-ignore - protected
      ctrl._handleZIndex({ phase: 'setup' });
      expect(contentNode.style.zIndex).to.equal('5');
    });

    it('reports no disabled invoker when there is no invoker', async () => {
      const ctrl = new OverlayController({ ...withGlobalTestConfig() });
      expect(ctrl._hasDisabledInvoker()).to.be.false;
    });

    it('does not toggle on invoker click with withClickInteraction when the invoker is disabled', async () => {
      const invokerNode = /** @type {HTMLButtonElement} */ (
        await fixture(html`<button disabled>invoker</button>`)
      );
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        ...withClickInteraction(),
        invokerNode,
      });
      // a disabled button does not dispatch clicks, so dispatch it ourselves
      invokerNode.dispatchEvent(new MouseEvent('click'));
      await aTimeout(0);
      expect(ctrl.isShown).to.be.false;

      invokerNode.disabled = false;
      invokerNode.setAttribute('aria-disabled', 'true');
      invokerNode.click();
      await aTimeout(0);
      expect(ctrl.isShown).to.be.false;

      invokerNode.removeAttribute('aria-disabled');
      invokerNode.click();
      await ctrl._showComplete;
      expect(ctrl.isShown).to.be.true;
      await ctrl.hide();
    });

    it('lets focus pass a focused wrapping dialog while Shift is held, and moves it inside otherwise', async () => {
      const contentNode = /** @type {HTMLElement} */ (
        await fixture(html`<div><button>inside</button></div>`)
      );
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
        contentNode,
        trapsKeyboardFocus: true,
      });
      await ctrl.show();
      const button = /** @type {HTMLButtonElement} */ (contentNode.querySelector('button'));
      const dialog = /** @type {HTMLDialogElement} */ (ctrl.content);

      button.focus();
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Shift' }));
      dialog.dispatchEvent(new FocusEvent('focus'));
      expect(isActiveElement(button)).to.be.true;

      window.dispatchEvent(new KeyboardEvent('keyup', { key: 'Shift' }));
      dialog.dispatchEvent(new FocusEvent('focus'));
      expect(isActiveElement(contentNode)).to.be.true;
      await ctrl.hide();
    });
  });

  describe('Show / Hide / Toggle', () => {
    it('has .isShown which defaults to false', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });
      expect(ctrl.isShown).to.be.false;
    });

    it('has async show() which shows the overlay', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });
      await ctrl.show();
      expect(ctrl.isShown).to.be.true;
      expect(ctrl.show()).to.be.instanceOf(Promise);
    });

    it('has async hide() which hides the overlay', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });

      await ctrl.hide();
      expect(ctrl.isShown).to.be.false;
      expect(ctrl.hide()).to.be.instanceOf(Promise);
    });

    it('fires "show" event once overlay becomes shown', async () => {
      const showSpy = sinon.spy();
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });

      ctrl.addEventListener('show', showSpy);
      await ctrl.show();
      expect(showSpy.callCount).to.equal(1);
      await ctrl.show();
      expect(showSpy.callCount).to.equal(1);
    });

    it('fires "before-show" event right before overlay becomes shown', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });

      const eventSpy = sinon.spy();

      ctrl.addEventListener('before-show', eventSpy);
      ctrl.addEventListener('show', eventSpy);

      await ctrl.show();
      expect(eventSpy.getCall(0).args[0].type).to.equal('before-show');
      expect(eventSpy.getCall(1).args[0].type).to.equal('show');

      expect(eventSpy.callCount).to.equal(2);
      await ctrl.show();
      expect(eventSpy.callCount).to.equal(2);
    });

    it('leaves no trace when "before-show" is prevented', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });
      ctrl.addEventListener('before-show', ev => ev.preventDefault());

      await ctrl.show();
      expect(ctrl.isShown).to.be.false;
      expect(ctrl.contentNode.hasAttribute('data-open')).to.be.false;
      expect(ctrl.manager.shownList).to.not.include(ctrl);
    });

    it('stays shown and registered as shown when "before-hide" is prevented', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });
      await ctrl.show();
      ctrl.addEventListener('before-hide', ev => ev.preventDefault());

      await ctrl.hide();
      expect(ctrl.isShown).to.be.true;
      expect(ctrl.contentNode.hasAttribute('data-open')).to.be.true;
      expect(ctrl.manager.shownList).to.include(ctrl);
    });

    describe('[data-close]', () => {
      it('hides the overlay when an element with [data-close] inside the content is clicked', async () => {
        const contentNode = /** @type {HTMLElement} */ (
          fixtureSync(html`<div><button data-close>close</button></div>`)
        );
        const ctrl = new OverlayController({ ...withGlobalTestConfig(), contentNode });
        await ctrl.show();

        /** @type {HTMLElement} */ (contentNode.querySelector('[data-close]')).click();
        await ctrl._hideComplete;
        expect(ctrl.isShown).to.be.false;
      });

      it('stays shown when an element without [data-close] inside the content is clicked', async () => {
        const contentNode = /** @type {HTMLElement} */ (
          fixtureSync(html`<div><button>other</button></div>`)
        );
        const ctrl = new OverlayController({ ...withGlobalTestConfig(), contentNode });
        await ctrl.show();

        /** @type {HTMLElement} */ (contentNode.querySelector('button')).click();
        await aTimeout(0);
        expect(ctrl.isShown).to.be.true;
      });

      it('only hides the nearest overlay when [data-close] is inside a nested overlay', async () => {
        const parentContent = /** @type {HTMLElement} */ (
          fixtureSync(html`
            <div>
              parent
              <div id="child-content">
                child
                <button data-close>close child</button>
              </div>
            </div>
          `)
        );
        const childContent = /** @type {HTMLElement} */ (
          parentContent.querySelector('#child-content')
        );
        const parentCtrl = new OverlayController({
          ...withGlobalTestConfig(),
          contentNode: parentContent,
        });
        const childCtrl = new OverlayController({
          ...withGlobalTestConfig(),
          contentNode: childContent,
        });
        await parentCtrl.show();
        await childCtrl.show();

        /** @type {HTMLElement} */ (childContent.querySelector('[data-close]')).click();
        await childCtrl._hideComplete;
        expect(childCtrl.isShown).to.be.false;
        expect(parentCtrl.isShown).to.be.true;
      });

      it('no longer hides via [data-close] after teardown', async () => {
        const contentNode = /** @type {HTMLElement} */ (
          fixtureSync(html`<div><button data-close>close</button></div>`)
        );
        const ctrl = new OverlayController({ ...withGlobalTestConfig(), contentNode });
        await ctrl.show();
        const hideSpy = sinon.spy(ctrl, 'hide');

        ctrl.teardown();
        /** @type {HTMLElement} */ (contentNode.querySelector('[data-close]')).click();
        expect(hideSpy).to.not.have.been.called;
      });

      /**
       * @param {string} innerHtml
       * @returns {string}
       */
      function defineShadowHost(innerHtml) {
        return defineCE(
          class extends HTMLElement {
            constructor() {
              super();
              this.attachShadow({ mode: 'open' }).innerHTML = innerHtml;
            }
          },
        );
      }

      it('hides the overlay when [data-close] inside nested shadow DOM is clicked', async () => {
        const innerTag = defineShadowHost('<button data-close>close nested</button>');
        const outerTag = defineShadowHost(`<${innerTag}></${innerTag}>`);
        const outerStaticTag = unsafeStatic(outerTag);
        const contentNode = /** @type {HTMLElement} */ (
          fixtureSync(html`<div><${outerStaticTag}></${outerStaticTag}></div>`)
        );
        const ctrl = new OverlayController({ ...withGlobalTestConfig(), contentNode });
        await ctrl.show();

        const closeBtn = /** @type {HTMLElement} */ (
          contentNode
            .querySelector(outerTag)
            ?.shadowRoot?.querySelector(innerTag)
            ?.shadowRoot?.querySelector('[data-close]')
        );
        const hideEvent = oneEvent(ctrl, 'hide');
        closeBtn.click();
        await hideEvent;
        expect(ctrl.isShown).to.be.false;
      });

      it('only hides the nearest overlay when [data-close] is inside nested shadow DOM of a child overlay', async () => {
        const innerTag = defineShadowHost('<button data-close>close child</button>');
        const outerTag = defineShadowHost(
          `<div id="child-content"><${innerTag}></${innerTag}></div>`,
        );
        const outerStaticTag = unsafeStatic(outerTag);
        const parentContent = /** @type {HTMLElement} */ (
          fixtureSync(html`<div>parent<${outerStaticTag}></${outerStaticTag}></div>`)
        );
        const outerEl = /** @type {HTMLElement} */ (parentContent.querySelector(outerTag));
        const childContent = /** @type {HTMLElement} */ (
          outerEl.shadowRoot?.querySelector('#child-content')
        );
        const parentCtrl = new OverlayController({
          ...withGlobalTestConfig(),
          contentNode: parentContent,
        });
        const childCtrl = new OverlayController({
          ...withGlobalTestConfig(),
          contentNode: childContent,
        });
        await parentCtrl.show();
        await childCtrl.show();

        const closeBtn = /** @type {HTMLElement} */ (
          childContent.querySelector(innerTag)?.shadowRoot?.querySelector('[data-close]')
        );
        const childHide = oneEvent(childCtrl, 'hide');
        closeBtn.click();
        await childHide;
        expect(childCtrl.isShown).to.be.false;
        expect(parentCtrl.isShown).to.be.true;
      });

      it('does not throw when [data-close] in light DOM is slotted into shadow DOM contentNode', async () => {
        const hostTag = defineShadowHost('<div id="shadow-content"><slot></slot></div>');
        const hostStaticTag = unsafeStatic(hostTag);
        const hostEl = /** @type {HTMLElement} */ (
          fixtureSync(
            html`<${hostStaticTag}><button data-close>slotted close</button></${hostStaticTag}>`,
          )
        );
        const contentNode = /** @type {HTMLElement} */ (
          hostEl.shadowRoot?.querySelector('#shadow-content')
        );
        const ctrl = new OverlayController({ ...withGlobalTestConfig(), contentNode });
        await ctrl.show();

        const slottedBtn = /** @type {HTMLElement} */ (hostEl.querySelector('[data-close]'));
        expect(() => slottedBtn.click()).to.not.throw();
        expect(ctrl.isShown).to.be.true;
      });
    });

    it('fires "hide" event once overlay becomes hidden', async () => {
      const hideSpy = sinon.spy();
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });

      ctrl.addEventListener('hide', hideSpy);
      await ctrl.show();
      await ctrl.hide();
      expect(hideSpy.callCount).to.equal(1);
      await ctrl.hide();
      expect(hideSpy.callCount).to.equal(1);
    });

    it('fires "before-hide" event right before overlay becomes hidden', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });

      const eventSpy = sinon.spy();

      ctrl.addEventListener('before-hide', eventSpy);
      ctrl.addEventListener('hide', eventSpy);

      await ctrl.show();
      await ctrl.hide();
      expect(eventSpy.getCall(0).args[0].type).to.equal('before-hide');
      expect(eventSpy.getCall(1).args[0].type).to.equal('hide');

      expect(eventSpy.callCount).to.equal(2);
      await ctrl.hide();
      expect(eventSpy.callCount).to.equal(2);
    });

    it('can be toggled', async () => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });

      await ctrl.toggle();
      expect(ctrl.isShown).to.be.true;

      await ctrl.toggle();
      expect(ctrl.isShown).to.be.false;

      await ctrl.toggle();
      expect(ctrl.isShown).to.be.true;

      // check for hide
      expect(ctrl.toggle()).to.be.instanceOf(Promise);
      // check for show
      expect(ctrl.toggle()).to.be.instanceOf(Promise);
    });

    it('makes sure the latest shown overlay is visible', async () => {
      const ctrl0 = new OverlayController({
        ...withGlobalTestConfig(),
      });
      const ctrl1 = new OverlayController({
        ...withGlobalTestConfig(),
      });
      await ctrl0.show();
      const rect = ctrl0.contentNode.getBoundingClientRect();
      const getTopEl = () => document.elementFromPoint(Math.ceil(rect.left), Math.ceil(rect.top));

      await ctrl0.show();
      expect(getTopEl()).to.equal(ctrl0.contentNode);

      await ctrl1.show();
      expect(getTopEl()).to.equal(ctrl1.contentNode);

      await ctrl0.show();
      expect(getTopEl()).to.equal(ctrl0.contentNode);
    });

    it('awaits a "transitionHide" hook before hiding for real', done => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });
      ctrl.show();

      /** @type {{ (): void; (value?: void | PromiseLike<void> | undefined): void; }} */
      let hideTransitionFinished;
      ctrl.transitionHide = () =>
        new Promise(resolve => {
          hideTransitionFinished = resolve;
        });

      ctrl.hide();

      expect(getComputedStyle(ctrl.content).display).to.equal('block');
      setTimeout(() => {
        hideTransitionFinished();
        setTimeout(() => {
          expect(getComputedStyle(ctrl.content).display).to.equal('none');
          done();
        }, 0);
      }, 0);
    });

    it('awaits a "transitionShow" hook before finishing the show method', done => {
      const ctrl = new OverlayController({
        ...withGlobalTestConfig(),
      });

      /** @type {{ (): void; (value?: void | PromiseLike<void> | undefined): void; }} */
      let showTransitionFinished;
      ctrl.transitionShow = () =>
        new Promise(resolve => {
          showTransitionFinished = resolve;
        });
      ctrl.show();

      let showIsDone = false;

      /** @type {Promise<void>} */ (ctrl._showComplete).then(() => {
        showIsDone = true;
      });

      expect(showIsDone).to.be.false;
      setTimeout(() => {
        showTransitionFinished();
        setTimeout(() => {
          expect(showIsDone).to.be.true;
          done();
        }, 0);
      }, 0);
    });
  });

  describe('Update Configuration', () => {
    it('reinitializes content', async () => {
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        contentNode: /** @type {HTMLElement} */ (await fixture(html`<div>content1</div>`)),
      });
      await ctrl.show(); // Popper adds inline styles to the contentWrapperNode
      expect(ctrl.contentWrapperNode.style.transform).not.to.equal('');
      expect(ctrl.contentNode.textContent).to.include('content1');

      ctrl.updateConfig({
        placementMode: 'local',
        contentNode: /** @type {HTMLElement} */ (await fixture(html`<div>content2</div>`)),
      });
      expect(ctrl.contentNode.textContent).to.include('content2');
    });

    it('respects the initial config provided to new OverlayController(initialConfig)', async () => {
      const contentNode = /** @type {HTMLElement} */ (fixtureSync(html`<div>my content</div>`));

      const ctrl = new OverlayController({
        // This is the shared config
        placementMode: 'global',
        handlesAccessibility: true,
        contentNode,
      });
      ctrl.updateConfig({
        // This is the added config
        placementMode: 'local',
        hidesOnEsc: true,
      });
      expect(ctrl.placementMode).to.equal('local');
      expect(ctrl.handlesAccessibility).to.equal(true);
      expect(ctrl.contentNode).to.equal(contentNode);
    });

    it('allows for updating viewport config placement only, while keeping the content shown', async () => {
      const contentNode = /** @type {HTMLElement} */ (fixtureSync(html`<div>my content</div>`));

      const ctrl = new OverlayController({
        // This is the shared config
        placementMode: 'global',
        handlesAccessibility: true,
        contentNode,
      });
      const showSpy = sinon.spy();
      const hideSpy = sinon.spy();
      ctrl.addEventListener('show', showSpy);
      ctrl.addEventListener('hide', hideSpy);

      await ctrl.show();
      expect(ctrl.contentWrapperNode.classList.contains('overlays__overlay-container--center')).to
        .be.true;
      expect(ctrl.isShown).to.be.true;

      ctrl.updateConfig({ viewportConfig: { placement: 'top-right' } });
      expect(ctrl.contentWrapperNode.classList.contains('overlays__overlay-container--top-right'))
        .to.be.true;
      expect(ctrl.contentWrapperNode.classList.contains('overlays__overlay-container--center')).to
        .be.false;
      expect(ctrl.isShown).to.be.true;
      // For the outside world the overlay never got hidden
      expect(showSpy.callCount).to.equal(1);
      expect(hideSpy.callCount).to.equal(0);

      await ctrl.hide();
      expect(ctrl.isShown).to.be.false;
      expect(ctrl.contentWrapperNode.classList.contains('overlays__overlay-container--top-right'))
        .to.be.false;
      ctrl.teardown();
    });

    it('disables backdrop when switching to hasBackrop "false"', async () => {
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        contentNode: /** @type {HTMLElement} */ (await fixture(html`<div>content1</div>`)),
        hasBackdrop: true,
      });
      await ctrl.show(); // Popper adds inline styles
      expect(ctrl.backdropNode).not.to.be.undefined;
      expect(Array.from(ctrl.backdropNode.classList)).to.include('overlays__backdrop--visible');

      ctrl.updateConfig({
        hasBackdrop: false,
      });
      expect(Array.from(ctrl.backdropNode.classList)).to.not.include('overlays__backdrop--visible');
    });
  });

  describe('Accessibility', () => {
    it('synchronizes [aria-expanded] on invoker', async () => {
      const invokerNode = /** @type {HTMLElement} */ (
        await fixture('<div role="button">invoker</div>')
      );
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        handlesAccessibility: true,
        invokerNode,
      });
      expect(ctrl.invokerNode?.getAttribute('aria-expanded')).to.equal('false');
      await ctrl.show();
      expect(ctrl.invokerNode?.getAttribute('aria-expanded')).to.equal('true');
      await ctrl.hide();
      expect(ctrl.invokerNode?.getAttribute('aria-expanded')).to.equal('false');
    });

    it('does not synchronize [aria-expanded] on invoker when the overlay is modal', async () => {
      const invokerNode = /** @type {HTMLElement} */ (
        await fixture('<div role="button">invoker</div>')
      );
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        trapsKeyboardFocus: true,
        handlesAccessibility: true,
        invokerNode,
      });
      expect(ctrl.invokerNode?.getAttribute('aria-expanded')).to.equal(null);
      await ctrl.show();
      expect(ctrl.invokerNode?.getAttribute('aria-expanded')).to.equal(null);
      await ctrl.hide();
      expect(ctrl.invokerNode?.getAttribute('aria-expanded')).to.equal(null);
    });

    it('creates unique id for content', async () => {
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        handlesAccessibility: true,
      });
      const { contentId } = getProtectedMembers(ctrl);
      expect(ctrl.contentNode.id).to.contain(contentId);
    });

    it('preserves content id when present', async () => {
      const contentNode = /** @type {HTMLElement} */ (
        await fixture('<div id="preserved">content</div>')
      );
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        handlesAccessibility: true,
        contentNode,
      });
      expect(ctrl.contentNode.id).to.contain('preserved');
    });

    it('adds [role=dialog] on content', async () => {
      const invokerNode = /** @type {HTMLElement} */ (
        await fixture('<div role="button">invoker</div>')
      );
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        handlesAccessibility: true,
        invokerNode,
      });
      expect(ctrl.contentNode.getAttribute('role')).to.equal('dialog');
    });

    it('preserves [role] on content when present', async () => {
      const invokerNode = /** @type {HTMLElement} */ (
        await fixture('<div role="button">invoker</div>')
      );
      const contentNode = /** @type {HTMLElement} */ (
        await fixture('<div role="menu">invoker</div>')
      );
      const ctrl = new OverlayController({
        ...withLocalTestConfig(),
        handlesAccessibility: true,
        invokerNode,
        contentNode,
      });
      expect(ctrl.contentNode.getAttribute('role')).to.equal('menu');
    });

    it('allows to not provide an invokerNode', async () => {
      let properlyInstantiated = false;
      try {
        new OverlayController({
          ...withLocalTestConfig(),
          handlesAccessibility: true,
          invokerNode: undefined,
        });
        properlyInstantiated = true;
      } catch (e) {
        throw new Error(/** @type {Error} */ (e).message);
      }
      expect(properlyInstantiated).to.be.true;
    });

    describe('Alert dialog', () => {
      it('sets role="alertdialog" when isAlertDialog is set', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture('<div role="button">invoker</div>')
        );
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          handlesAccessibility: true,
          isAlertDialog: true,
          invokerNode,
        });

        expect(ctrl.contentNode?.getAttribute('role')).to.equal('alertdialog');
      });
    });

    describe('Tooltip', () => {
      it('adds [aria-describedby] on invoker', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture('<div role="button">invoker</div>')
        );
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          handlesAccessibility: true,
          isTooltip: true,
          invokerNode,
        });
        const { contentId } = getProtectedMembers(ctrl);

        expect(ctrl.invokerNode?.getAttribute('aria-describedby')).to.equal(contentId);
      });

      it('adds [aria-labelledby] on invoker when invokerRelation is label', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture('<div role="button">invoker</div>')
        );
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          handlesAccessibility: true,
          isTooltip: true,
          invokerRelation: 'label',
          invokerNode,
        });
        const { contentId } = getProtectedMembers(ctrl);

        expect(ctrl.invokerNode?.getAttribute('aria-describedby')).to.equal(null);
        expect(ctrl.invokerNode?.getAttribute('aria-labelledby')).to.equal(contentId);
      });

      it('references the own id of the content in [aria-describedby] when present', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture('<div role="button">invoker</div>')
        );
        const contentNode = /** @type {HTMLElement} */ (
          await fixture('<div id="my-tooltip">content</div>')
        );
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          handlesAccessibility: true,
          isTooltip: true,
          invokerNode,
          contentNode,
        });

        expect(ctrl.contentNode.id).to.equal('my-tooltip');
        expect(ctrl.invokerNode?.getAttribute('aria-describedby')).to.equal('my-tooltip');
      });

      it('references the own id of the content in [aria-labelledby] when present', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture('<div role="button">invoker</div>')
        );
        const contentNode = /** @type {HTMLElement} */ (
          await fixture('<div id="my-tooltip">content</div>')
        );
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          handlesAccessibility: true,
          isTooltip: true,
          invokerRelation: 'label',
          invokerNode,
          contentNode,
        });

        expect(ctrl.contentNode.id).to.equal('my-tooltip');
        expect(ctrl.invokerNode?.getAttribute('aria-labelledby')).to.equal('my-tooltip');
      });

      it('adds [role=tooltip] on content', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture('<div role="button">invoker</div>')
        );
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          handlesAccessibility: true,
          isTooltip: true,
          invokerNode,
        });
        expect(ctrl.contentNode.getAttribute('role')).to.equal('tooltip');
      });

      it('adds tabindex="-1" to the wrappingDialog element', async () => {
        const invokerNode = /** @type {HTMLElement} */ (
          await fixture('<div role="button">invoker</div>')
        );
        const ctrl = new OverlayController({
          ...withLocalTestConfig(),
          handlesAccessibility: true,
          isTooltip: true,
          invokerNode,
        });
        expect(ctrl.__wrappingDialogNode?.getAttribute('tabindex')).to.equal('-1');
      });

      describe('Teardown', () => {
        it('restores [role] on dialog content', async () => {
          const invokerNode = /** @type {HTMLElement} */ (
            await fixture('<div role="button">invoker</div>')
          );
          const ctrl = new OverlayController({
            ...withLocalTestConfig(),
            handlesAccessibility: true,
            invokerNode,
          });
          expect(ctrl.contentNode.getAttribute('role')).to.equal('dialog');
          ctrl.teardown();
          expect(ctrl.contentNode.getAttribute('role')).to.equal(null);
        });

        it('restores [role] on tooltip content', async () => {
          const invokerNode = /** @type {HTMLElement} */ (
            await fixture('<div role="button">invoker</div>')
          );
          const contentNode = /** @type {HTMLElement} */ (
            await fixture('<div role="presentation">content</div>')
          );
          const ctrl = new OverlayController({
            ...withLocalTestConfig(),
            handlesAccessibility: true,
            isTooltip: true,
            invokerNode,
            contentNode,
          });
          expect(contentNode.getAttribute('role')).to.equal('tooltip');
          ctrl.teardown();
          expect(contentNode.getAttribute('role')).to.equal('presentation');
        });

        it('restores [aria-describedby] on content', async () => {
          const invokerNode = /** @type {HTMLElement} */ (
            await fixture('<div role="button">invoker</div>')
          );
          const contentNode = /** @type {HTMLElement} */ (
            await fixture('<div role="presentation">content</div>')
          );
          const ctrl = new OverlayController({
            ...withLocalTestConfig(),
            handlesAccessibility: true,
            isTooltip: true,
            invokerNode,
            contentNode,
          });
          expect(invokerNode.getAttribute('aria-describedby')).to.equal(contentNode.id);
          ctrl.teardown();
          expect(invokerNode.getAttribute('aria-describedby')).to.equal(null);
        });

        it('restores [aria-labelledby] on content', async () => {
          const invokerNode = /** @type {HTMLElement} */ (
            await fixture('<div role="button">invoker</div>')
          );
          const contentNode = /** @type {HTMLElement} */ (
            await fixture('<div role="presentation">content</div>')
          );
          const ctrl = new OverlayController({
            ...withLocalTestConfig(),
            handlesAccessibility: true,
            isTooltip: true,
            invokerNode,
            contentNode,
            invokerRelation: 'label',
          });
          expect(invokerNode.getAttribute('aria-labelledby')).to.equal(contentNode.id);
          ctrl.teardown();
          expect(invokerNode.getAttribute('aria-labelledby')).to.equal(null);
        });
      });
    });
  });

  describe('Exception handling', () => {
    it('throws if no .placementMode gets passed on', async () => {
      const contentNode = document.createElement('div');
      // Ensure the contentNode is connected to DOM
      document.body.appendChild(contentNode);
      expect(() => {
        new OverlayController({
          contentNode,
        });
      }).to.throw('[OverlayController] You need to provide a .placementMode ("global"|"local")');
    });

    it('throws if invalid .placementMode gets passed on', async () => {
      expect(() => {
        new OverlayController({
          // @ts-ignore
          placementMode: 'invalid',
        });
      }).to.throw(
        '[OverlayController] "invalid" is not a valid .placementMode, use ("global"|"local")',
      );
    });

    it('throws if no .contentNode gets passed on', async () => {
      expect(() => {
        new OverlayController({
          placementMode: 'global',
        });
      }).to.throw('[OverlayController] You need to provide a .contentNode');
    });

    it('throws if handlesAccessibility is false for a tooltip', async () => {
      const contentNode = document.createElement('div');
      document.body.appendChild(contentNode);
      expect(() => {
        new OverlayController({
          placementMode: 'local',
          contentNode,
          isTooltip: true,
          handlesAccessibility: false,
        });
      }).to.throw(
        '[OverlayController] .isTooltip only takes effect when .handlesAccessibility is enabled',
      );
    });
  });

  describe('run _keepBodySize only with scroll prevention', () => {
    /**
     * @type {OverlayController}
     */
    const overlayControllerNoPrevent = new OverlayController({
      ...withLocalTestConfig(),
      preventsScroll: false,
    });

    const overlayControllerPreventsScroll = new OverlayController({
      ...withLocalTestConfig(),
      preventsScroll: true,
    });

    it('should not run with scroll prevention', async () => {
      await overlayControllerNoPrevent.show();

      expect(
        overlayControllerNoPrevent.manager.__forTesting.bodySizeVars.marginRightInline,
      ).to.equal(undefined);
      expect(overlayControllerNoPrevent.manager.__forTesting.bodySizeVars.marginRight).to.equal(
        undefined,
      );
    });

    it('should run with scroll prevention', async () => {
      await overlayControllerPreventsScroll.hide();
      await overlayControllerPreventsScroll.show();

      expect(
        overlayControllerPreventsScroll.manager.__forTesting.bodySizeVars.marginRightInline,
      ).to.not.equal(undefined);
      expect(
        overlayControllerPreventsScroll.manager.__forTesting.bodySizeVars.marginRight,
      ).to.not.equal(undefined);
    });
  });
});
