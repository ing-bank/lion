import { defineCE, expect, fixture, oneEvent, unsafeStatic } from '@open-wc/testing';
import { LitElement, html } from 'lit';
import { html as staticHtml } from 'lit/static-html.js';
import { ArrowMixin, OverlayMixin } from '@lion/ui/overlays.js';

describe('ArrowMixin', () => {
  class ArrowTest extends ArrowMixin(OverlayMixin(LitElement)) {
    /**
     * @overridable method `_defineOverlay`
     * @desc Overrides arrow and keepTogether modifier to be enabled,
     * and adds onCreate and onUpdate hooks to sync from popper state
     * @returns {import('../types/OverlayConfig.js').OverlayConfig}
     */
    _defineOverlayConfig() {
      return {
        ...super._defineOverlayConfig(),
        placementMode: 'local',
        popperConfig: {
          ...super._defineOverlayConfig().popperConfig,
          placement: 'bottom',
        },
      };
    }

    constructor() {
      super();
      this.__toggle = this.__toggle.bind(this);
    }

    __toggle() {
      // @ts-ignore [ts7-2565] TS7 checks definite assignment on this inferred field; Lit reactive property: read through a typed local instead (e.g. const next = this.x ?? DEFAULT) - a class field would shadow the accessor Lit creates from static properties
      this.opened = !this.opened;
    }

    _setupOpenCloseListeners() {
      super._setupOpenCloseListeners();
      if (this._overlayInvokerNode) {
        this._overlayInvokerNode.addEventListener('click', this.__toggle);
      }
    }

    _teardownOpenCloseListeners() {
      super._teardownOpenCloseListeners();
      if (this._overlayInvokerNode) {
        this._overlayInvokerNode.removeEventListener('click', this.__toggle);
      }
    }
  }
  before(() => {
    customElements.define('arrow-test', ArrowTest);
  });

  it('shows by default', async () => {
    const el = /** @type {ArrowTest} */ (
      await fixture(html`
        <arrow-test>
          <div slot="content">This is a tooltip</div>
          <button slot="invoker">Tooltip button</button>
        </arrow-test>
      `)
    );
    expect(el.hasAttribute('has-arrow')).to.be.true;
    const arrowNode = /** @type {Element} */ (el._arrowNode);
    expect(window.getComputedStyle(arrowNode).getPropertyValue('display')).to.equal('block');
  });

  it('hides for screen readers', async () => {
    const el = /** @type {ArrowTest} */ (
      await fixture(html`
        <arrow-test>
          <div slot="content">This is a tooltip</div>
          <button slot="invoker">Tooltip button</button>
        </arrow-test>
      `)
    );

    const arrowNode = /** @type {Element} */ (el._arrowNode);
    expect(arrowNode.getAttribute('aria-hidden')).to.equal('true');
  });

  it('hides the arrow when has-arrow is false', async () => {
    const el = /** @type {ArrowTest} */ (
      await fixture(html`
        <arrow-test>
          <div slot="content">This is a tooltip</div>
          <button slot="invoker">Tooltip button</button>
        </arrow-test>
      `)
    );
    el.hasArrow = false;
    await el.updateComplete;
    expect(el.hasAttribute('has-arrow')).to.be.false;
    const arrowNode = /** @type {Element} */ (el._arrowNode);
    expect(window.getComputedStyle(arrowNode).getPropertyValue('display')).to.equal('none');
  });

  it('makes sure positioning of the arrow is correct', async () => {
    const el = /** @type {ArrowTest} */ (
      await fixture(html`
        <arrow-test
          .config="${
            /** @type {import('../types/OverlayConfig.js').OverlayConfig} */ ({
              popperConfig: {
                placement: 'right',
              },
            })
          }"
          style="position: relative; top: 10px;"
        >
          <div slot="content" style="height: 30px; background-color: red;">Hey there</div>
          <button slot="invoker" style="height: 30px;">Tooltip button</button>
        </arrow-test>
      `)
    );

    el.opened = true;

    await el.repositionComplete;
    expect(
      getComputedStyle(/** @type {HTMLElement} */ (el._arrowNode)).getPropertyValue('left'),
    ).to.equal(
      '-10px',
      `
        arrow height is 8px so this offset should be taken into account to align the arrow properly,
        as well as half the difference between width and height ((12 - 8) / 2 = 2)
      `,
    );
  });

  /**
   * @param {typeof LitElement} BaseClass
   * @param {import('../types/OverlayConfig.js').OverlayConfig} [config]
   * @returns {Promise<ArrowTest>}
   */
  async function fixtureArrowVariant(BaseClass, config) {
    const tag = unsafeStatic(defineCE(class extends BaseClass {}));
    return /** @type {Promise<ArrowTest>} */ (
      fixture(staticHtml`
        <${tag} .config="${config || {}}" style="position: relative; top: 50px;">
          <div slot="content">Tooltip content</div>
          <button slot="invoker">Tooltip button</button>
        </${tag}>
      `)
    );
  }

  /**
   * @param {ArrowTest} el
   */
  async function expectRepositionStaysPending(el) {
    let resolved = false;
    el.repositionComplete.then(() => {
      resolved = true;
    });

    await el.open();
    expect(resolved).to.be.false;
    await el.close();
  }

  it('skips popper arrow configuration when initialized with hasArrow disabled', async () => {
    const el = /** @type {ArrowTest} */ (
      await fixture(html`
        <arrow-test .hasArrow=${false}>
          <div slot="content">This is a tooltip</div>
          <button slot="invoker">Tooltip button</button>
        </arrow-test>
      `)
    );
    expect(el.hasAttribute('has-arrow')).to.be.false;
    const arrowNode = /** @type {HTMLElement} */ (
      el.shadowRoot?.querySelector('[data-popper-arrow]')
    );
    expect(arrowNode).to.exist;
    expect(window.getComputedStyle(arrowNode).getPropertyValue('display')).to.equal('none');

    const openedChanged = oneEvent(el, 'opened-changed');
    await el.open();
    await openedChanged;

    expect(el.opened).to.be.true;
    expect(arrowNode.getAttribute('style')).to.be.null;
    await el.close();
  });

  it('positions the arrow when superclass _defineOverlayConfig provides no popperConfig', async () => {
    const el = await fixtureArrowVariant(ArrowMixin(OverlayMixin(LitElement)));

    const repositioned = el.repositionComplete;
    await el.open();
    const placement = await repositioned;
    expect(placement).to.be.a('string');
    await el.close();
  });

  it('positions the arrow when superclass _defineOverlayConfig provides popperConfig without modifiers', async () => {
    class BasePopperWithoutModifiers extends OverlayMixin(LitElement) {
      _defineOverlayConfig() {
        return {
          placementMode: /** @type {const} */ ('local'),
          popperConfig: {
            placement: /** @type {const} */ ('bottom'),
          },
        };
      }
    }
    const el = await fixtureArrowVariant(ArrowMixin(BasePopperWithoutModifiers));

    const repositioned = el.repositionComplete;
    await el.open();
    const placement = await repositioned;
    expect(placement).to.be.a('string');
    await el.close();
  });

  it('falls back to an empty overlay config when super._defineOverlayConfig returns undefined', async () => {
    class BaseUndefinedConfig extends OverlayMixin(LitElement) {
      /** @returns {any} */
      _defineOverlayConfig() {
        return undefined;
      }
    }
    const el = await fixtureArrowVariant(ArrowMixin(BaseUndefinedConfig), {
      placementMode: 'local',
    });

    const repositioned = el.repositionComplete;
    await el.open();
    const placement = await repositioned;
    expect(placement).to.be.a('string');
    await el.close();
  });

  it('resolves repositionComplete on subsequent repositionOverlay() updates', async () => {
    const el = /** @type {ArrowTest} */ (
      await fixture(html`
        <arrow-test
          .config="${
            /** @type {import('../types/OverlayConfig.js').OverlayConfig} */ ({
              popperConfig: {
                placement: 'right',
              },
            })
          }"
          style="position: relative; top: 10px;"
        >
          <div slot="content" style="height: 30px;">Hey there</div>
          <button slot="invoker" style="height: 30px;">Tooltip button</button>
        </arrow-test>
      `)
    );

    const initialReposition = el.repositionComplete;
    await el.open();
    await initialReposition;

    const nextReposition = el.repositionComplete;
    el.repositionOverlay();
    const placement = await nextReposition;
    expect(placement).to.equal('right');
    await el.close();
  });

  it('keeps repositionComplete pending when placement data is missing', async () => {
    const el = /** @type {ArrowTest} */ (
      await fixture(html`
        <arrow-test
          .config="${
            /** @type {import('../types/OverlayConfig.js').OverlayConfig} */ ({
              popperConfig: {
                modifiers: [
                  {
                    name: 'clearPlacement',
                    enabled: true,
                    phase: 'write',
                    requires: ['applyStyles'],
                    fn: ({ state }) => {
                      // eslint-disable-next-line no-param-reassign
                      state.placement = /** @type {any} */ (undefined);
                    },
                  },
                ],
              },
            })
          }"
        >
          <div slot="content">Hey there</div>
          <button slot="invoker">Tooltip button</button>
        </arrow-test>
      `)
    );

    await expectRepositionStaysPending(el);
  });

  it('keeps repositionComplete pending when _arrowNode is absent', async () => {
    class NoArrowNode extends ArrowMixin(OverlayMixin(LitElement)) {
      _arrowNodeTemplate() {
        return html``;
      }
    }
    const el = await fixtureArrowVariant(NoArrowNode);

    await expectRepositionStaysPending(el);
  });
});
