import { expect, fixture } from '@open-wc/testing';
import { html } from 'lit/static-html.js';
import sinon from 'sinon';
import { browserDetection } from '@lion/ui/core.js';
import { OverlayController, OverlaysManager } from '@lion/ui/overlays.js';

/**
 * @typedef {import('../types/OverlayConfig.js').OverlayConfig} OverlayConfig
 */

describe('OverlaysManager', () => {
  /** @type {OverlayConfig} */
  let defaultOptions;
  /** @type {OverlaysManager} */
  let mngr;

  beforeEach(async () => {
    const contentNode = /** @type {HTMLElement} */ (await fixture(html`<p>my content</p>`));

    defaultOptions = {
      placementMode: 'global',
      contentNode,
    };
    mngr = new OverlaysManager();
  });

  afterEach(() => {
    mngr.teardown();
  });

  it('provides global stylesheet for arrangement of body scroll', () => {
    expect(document.head.querySelectorAll('[data-overlays]').length).to.equal(1);
  });

  it('provides .teardown() for cleanup', () => {
    expect(document.head.querySelector('[data-overlays=""]')).not.be.undefined;

    mngr.teardown();
    expect(document.head.querySelector('[data-overlays=""]')).be.null;

    // safety check via private access (do not use this)
    expect(OverlaysManager.__globalStyleNode).to.be.undefined;

    // @ts-ignore [allow-private-in-test]
    expect(mngr.__list).to.be.empty;
    // @ts-ignore [allow-private-in-test]
    expect(mngr.__shownList).to.be.empty;
    // @ts-ignore [allow-private-in-test]
    expect(mngr._siblingsInert).to.be.false;
  });

  it('throws when asked to hide a controller it does not know', () => {
    const ctrl = new OverlayController(defaultOptions, mngr);
    mngr.remove(ctrl);
    expect(() => mngr.hide(ctrl)).to.throw('could not find controller to hide');
  });

  it('does not make siblings inert', async () => {
    const ctrl = new OverlayController(defaultOptions, mngr);
    await ctrl.show();
    expect(mngr.siblingsInert).to.be.false;
    await ctrl.hide();
  });

  it('can add/remove controllers', () => {
    // OverlayControllers will add themselves
    const dialog = new OverlayController(defaultOptions, mngr);
    const popup = new OverlayController(defaultOptions, mngr);

    expect(mngr.list).to.deep.equal([dialog, popup]);

    mngr.remove(popup);
    expect(mngr.list).to.deep.equal([dialog]);

    mngr.remove(dialog);
    expect(mngr.list).to.deep.equal([]);
  });

  it('throws if you try to add the same controller', () => {
    const ctrl = new OverlayController(defaultOptions, mngr);
    expect(() => mngr.add(ctrl)).to.throw('controller instance is already added');
  });

  it('throws if you try to remove a non existing controller', () => {
    // we do not pass one our own manager so it will not be added to it
    const ctrl = new OverlayController(defaultOptions);
    expect(() => mngr.remove(ctrl)).to.throw('could not find controller to remove');
  });

  it('adds a reference to the manager to the controller', () => {
    const dialog = new OverlayController(defaultOptions, mngr);

    expect(dialog.manager).to.equal(mngr);
  });

  it('has a .shownList which is ordered based on last shown', async () => {
    const dialog = new OverlayController(defaultOptions, mngr);
    const dialog2 = new OverlayController(defaultOptions, mngr);
    expect(mngr.shownList).to.deep.equal([]);

    await dialog.show();
    expect(mngr.shownList).to.deep.equal([dialog]);

    await dialog2.show();
    expect(mngr.shownList).to.deep.equal([dialog2, dialog]);

    await dialog.show();
    expect(mngr.shownList).to.deep.equal([dialog, dialog2]);

    await dialog.hide();
    expect(mngr.shownList).to.deep.equal([dialog2]);

    await dialog2.hide();
    expect(mngr.shownList).to.deep.equal([]);
  });

  describe('Browser/device edge cases', () => {
    const isIOSDetectionStub = sinon.stub(browserDetection, 'isIOS');
    const isMacSafariDetectionStub = sinon.stub(browserDetection, 'isMacSafari');

    function mockIOS() {
      isIOSDetectionStub.value(true);
      isMacSafariDetectionStub.value(false);
    }

    function mockMacSafari() {
      // When we are iOS
      isIOSDetectionStub.value(false);
      isMacSafariDetectionStub.value(true);
    }

    afterEach(() => {
      // Restore original values
      isIOSDetectionStub.restore();
      isMacSafariDetectionStub.restore();
    });

    describe('When initialized with "preventsScroll: true"', () => {
      it('adds class "overlays-scroll-lock-ios-fix" to body and html on iOS', async () => {
        mockIOS();
        const dialog = new OverlayController({ ...defaultOptions, preventsScroll: true }, mngr);
        await dialog.show();
        expect(Array.from(document.body.classList)).to.contain('overlays-scroll-lock-ios-fix');
        expect(Array.from(document.documentElement.classList)).to.contain(
          'overlays-scroll-lock-ios-fix',
        );
        await dialog.hide();
        expect(Array.from(document.body.classList)).to.not.contain('overlays-scroll-lock-ios-fix');
        expect(Array.from(document.documentElement.classList)).to.not.contain(
          'overlays-scroll-lock-ios-fix',
        );

        // When we are not iOS nor MacSafari
        isIOSDetectionStub.value(false);
        isMacSafariDetectionStub.value(false);

        const dialog2 = new OverlayController({ ...defaultOptions, preventsScroll: true }, mngr);
        await dialog2.show();
        expect(Array.from(document.body.classList)).to.not.contain('overlays-scroll-lock-ios-fix');
        expect(Array.from(document.documentElement.classList)).to.not.contain(
          'overlays-scroll-lock-ios-fix',
        );
      });

      it('adds class "overlays-scroll-lock-ios-fix" to body on MacSafari', async () => {
        mockMacSafari();
        const dialog = new OverlayController({ ...defaultOptions, preventsScroll: true }, mngr);
        await dialog.show();
        expect(Array.from(document.body.classList)).to.contain('overlays-scroll-lock-ios-fix');
        expect(Array.from(document.documentElement.classList)).to.not.contain(
          'overlays-scroll-lock-ios-fix',
        );
        await dialog.hide();
        expect(Array.from(document.body.classList)).to.not.contain('overlays-scroll-lock-ios-fix');
        expect(Array.from(document.documentElement.classList)).to.not.contain(
          'overlays-scroll-lock-ios-fix',
        );
      });
      it('remove class "overlays-scroll-lock-ios-fix" after teardown', async () => {
        mockIOS();
        const dialog = new OverlayController({ ...defaultOptions, preventsScroll: true }, mngr);
        await dialog.show();

        await dialog.teardown();

        expect(
          Array.from(document.body.classList).filter(cls =>
            ['overlays-scroll-lock', 'overlays-scroll-lock-ios-fix'].includes(cls),
          ),
        ).to.be.empty;
        expect(Array.from(document.documentElement.classList)).to.not.contain(
          'overlays-scroll-lock-ios-fix',
        );
      });
    });

    describe('Body size and style fallbacks with "preventsScroll: true"', () => {
      /** @type {sinon.SinonStub[]} */
      let stubs;

      beforeEach(() => {
        stubs = [];
      });

      afterEach(() => {
        stubs.forEach(stub => stub.restore());
        document.body.style.marginRight = '';
        document.body.style.marginBottom = '';
      });

      /**
       * @template {object} T
       * @param {{ marginRight: string; marginBottom: string; target: T; prop: keyof T }} opts
       * @returns {OverlayController}
       */
      function setupScrollLockFallback({ marginRight, marginBottom, target, prop }) {
        const ctrl = new OverlayController({ ...defaultOptions, preventsScroll: true }, mngr);
        document.body.style.marginRight = marginRight;
        document.body.style.marginBottom = marginBottom;
        if (target && prop in target) {
          stubs.push(sinon.stub(target, prop).value(undefined));
        }
        return ctrl;
      }

      it('falls back to zero base margins when window.getComputedStyle is unavailable and restores inline margins on hide', async () => {
        const ctrl = setupScrollLockFallback({
          marginRight: '100px',
          marginBottom: '50px',
          target: window,
          prop: 'getComputedStyle',
        });

        await ctrl.show();
        expect(parseInt(document.body.style.marginRight, 10)).to.be.lessThan(100);
        expect(parseInt(document.body.style.marginBottom, 10)).to.be.lessThan(50);

        await ctrl.hide();
        expect(document.body.style.marginRight).to.equal('100px');
        expect(document.body.style.marginBottom).to.equal('50px');
      });

      it('falls back to inline style margins when CSS.number is unavailable and restores on teardown', async () => {
        const ctrl = setupScrollLockFallback({
          marginRight: '10px',
          marginBottom: '6px',
          target: window,
          prop: 'CSS',
        });

        await ctrl.show();
        expect(parseInt(document.body.style.marginRight, 10)).to.be.at.least(10);
        expect(parseInt(document.body.style.marginBottom, 10)).to.be.at.least(6);

        ctrl.teardown();
        expect(document.body.style.marginRight).to.equal('10px');
        expect(document.body.style.marginBottom).to.equal('6px');
      });

      it('falls back to inline style margins when attributeStyleMap is unavailable', async () => {
        const ctrl = setupScrollLockFallback({
          marginRight: '14px',
          marginBottom: '8px',
          target: document.body,
          prop: 'attributeStyleMap',
        });

        await ctrl.show();
        expect(parseInt(document.body.style.marginRight, 10)).to.be.at.least(14);
        expect(parseInt(document.body.style.marginBottom, 10)).to.be.at.least(8);

        await ctrl.hide();
        expect(document.body.style.marginRight).to.equal('14px');
        expect(document.body.style.marginBottom).to.equal('8px');
      });
    });
  });
});
