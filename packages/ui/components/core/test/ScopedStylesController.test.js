import { expect, fixture } from '@open-wc/testing';
// import { html as _html } from 'lit/static-html.js';
import { LitElement, css, html } from 'lit';
import { ScopedStylesController } from '@lion/ui/core.js';

describe('ScopedStylesMixin', () => {
  class Scoped extends LitElement {
    /**
     * @param {import('lit').CSSResult} scope
     * @param {import('lit').CSSResult} scopeId
     * @returns {import('lit').CSSResultGroup}
     */
    static scopedStyles(scope, scopeId) {
      return css`
        #${scopeId} .test {
          color: #fff000;
        }
        #${scopeId} a {
          color: #123456;
        }
      `;
    }

    constructor() {
      super();
      this.scopedStylesController = new ScopedStylesController(this);
    }

    render() {
      return html`
        <p class="test">Some Text</p>
        <a href="#scoped-styles-test">Link</a>
      `;
    }

    createRenderRoot() {
      return this;
    }
  }

  class LegacyScoped extends Scoped {
    /** @param {import('lit').CSSResult} scope */
    static scopedStyles(scope) {
      return css`
        .${scope} .test {
          color: #fedcba;
        }
        .${scope} a {
          color: #123456;
        }
      `;
    }
  }

  before(() => {
    customElements.define('scoped-el', Scoped);
    customElements.define('legacy-scoped-el', LegacyScoped);
  });

  it('adds the scoped class to the host', async () => {
    const el = /** @type {Scoped & ScopedStylesController} */ (
      await fixture(html`<scoped-el></scoped-el>`)
    );
    expect(el.classList.contains(el.scopedStylesController.scopedClass)).to.equal(true);
  });

  it('adds a style tag as the first child', async () => {
    const el = /** @type {Scoped & ScopedStylesController} */ (
      await fixture(html` <scoped-el></scoped-el> `)
    );
    expect(el.children[0].tagName).to.equal('STYLE');
  });

  it('passes the repeated class scope to existing class-based styles', async () => {
    const el = /** @type {LegacyScoped} */ (
      await fixture(html`<legacy-scoped-el></legacy-scoped-el>`)
    );
    const style = /** @type {HTMLStyleElement} */ (el.children[0]);
    const classRule = /** @type {CSSStyleRule} */ (style.sheet?.cssRules[0]);
    const name = el.scopedStylesController.scopedClass;
    expect(classRule.selectorText).to.equal(`.${name}.${name}.${name} .test`);
  });

  it('assigns the scope name as the ID and passes it to ID-based styles', async () => {
    const el = /** @type {Scoped} */ (await fixture(html`<scoped-el></scoped-el>`));
    const style = /** @type {HTMLStyleElement} */ (el.children[0]);
    const idRule = /** @type {CSSStyleRule} */ (style.sheet?.cssRules[0]);
    expect(el.id).to.equal(el.scopedStylesController.scopedClass);
    expect(idRule.selectorText).to.equal(`#${el.id} .test`);
  });

  it('the scoped styles are applied correctly to the DOM elements', async () => {
    const el = /** @type {Scoped & ScopedStylesController} */ (
      await fixture(html`<scoped-el></scoped-el>`)
    );
    const testText = /** @type {HTMLElement} */ (el.querySelector('.test'));
    const cl = Array.from(el.classList);
    expect(cl.find(item => item.startsWith('scoped-el-'))).to.not.be.undefined;
    expect(getComputedStyle(testText).getPropertyValue('color')).to.equal('rgb(255, 240, 0)');
  });

  it('keeps existing one-argument class-based scoped styles working', async () => {
    const el = await fixture(html`<legacy-scoped-el></legacy-scoped-el>`);
    const text = /** @type {HTMLElement} */ (el.querySelector('.test'));
    expect(getComputedStyle(text).color).to.equal('rgb(254, 220, 186)');
  });

  it('lets class-based link styles beat a later visited-equivalent rule', async () => {
    const wrapper = await fixture(html`
      <div class="link-container">
        <legacy-scoped-el></legacy-scoped-el>
        <style>
          .link-container a:link {
            color: #654321;
          }
        </style>
      </div>
    `);
    const link = /** @type {HTMLAnchorElement} */ (wrapper.querySelector('a'));
    expect(getComputedStyle(link).color).to.equal('rgb(18, 52, 86)');
  });

  it('wins over a later link rule with four class-level selectors', async () => {
    const wrapper = await fixture(html`
      <div class="link-container">
        <scoped-el></scoped-el>
        <style>
          .link-container.link-container.link-container a:link {
            color: #654321;
          }
        </style>
      </div>
    `);
    const link = /** @type {HTMLAnchorElement} */ (wrapper.querySelector('a'));
    expect(getComputedStyle(link).color).to.equal('rgb(18, 52, 86)');
  });

  it('preserves a predefined host ID and scopes styles to it', async () => {
    const el = /** @type {Scoped} */ (await fixture(html`<scoped-el id="my-id"></scoped-el>`));
    const style = /** @type {HTMLStyleElement} */ (el.querySelector('style'));
    const idRule = /** @type {CSSStyleRule} */ (style.sheet?.cssRules[1]);
    const link = /** @type {HTMLAnchorElement} */ (el.querySelector('a'));
    expect(el.id).to.equal('my-id');
    expect(idRule.selectorText).to.equal('#my-id a');
    expect(getComputedStyle(link).color).to.equal('rgb(18, 52, 86)');
  });

  it('escapes special characters in a predefined host ID', async () => {
    const el = /** @type {Scoped} */ (await fixture(html`<scoped-el id="first:host"></scoped-el>`));
    const style = /** @type {HTMLStyleElement} */ (el.querySelector('style'));
    const idRule = /** @type {CSSStyleRule} */ (style.sheet?.cssRules[1]);
    const link = /** @type {HTMLAnchorElement} */ (el.querySelector('a'));
    expect(el.id).to.equal('first:host');
    expect(idRule.selectorText).to.equal(`#${CSS.escape(el.id)} a`);
    expect(getComputedStyle(link).color).to.equal('rgb(18, 52, 86)');
  });

  it('does not apply one host ID selector to another host', async () => {
    const wrapper = await fixture(html`
      <div>
        <scoped-el id="first-host"></scoped-el>
        <scoped-el id="second-host"></scoped-el>
      </div>
    `);
    const [first, second] = wrapper.querySelectorAll('scoped-el');
    const firstStyle = /** @type {HTMLStyleElement} */ (first.querySelector('style'));
    const firstLinkRule = /** @type {CSSStyleRule} */ (firstStyle.sheet?.cssRules[1]);
    expect(
      /** @type {HTMLAnchorElement} */ (first.querySelector('a')).matches(
        firstLinkRule.selectorText,
      ),
    ).to.be.true;
    expect(
      /** @type {HTMLAnchorElement} */ (second.querySelector('a')).matches(
        firstLinkRule.selectorText,
      ),
    ).to.be.false;
  });

  it('assigns the generated scope as the ID when the host ID is empty', async () => {
    const el = /** @type {Scoped} */ (await fixture(html`<scoped-el id=""></scoped-el>`));
    expect(el.id).to.equal(el.scopedStylesController.scopedClass);
    const link = /** @type {HTMLAnchorElement} */ (el.querySelector('a'));
    expect(getComputedStyle(link).color).to.equal('rgb(18, 52, 86)');
  });

  it('does cleanup of the style tag when moving or deleting the el', async () => {
    const wrapper = await fixture(`
      <div></div>
    `);
    const wrapper2 = await fixture(`
      <div></div>
    `);
    const el = document.createElement('scoped-el');
    wrapper.appendChild(el);
    const originalId = el.id;
    const style = el.firstElementChild;
    wrapper2.appendChild(el);
    expect(el.id).to.equal(originalId);
    expect(el.firstElementChild).to.equal(style);
    expect(el.children[1]).to.be.undefined;
  });

  it('falls back to the default (empty) scoped styles when the host has no static scopedStyles', async () => {
    class ScopedWithoutStyles extends LitElement {
      constructor() {
        super();
        this.scopedStylesController = new ScopedStylesController(this);
      }

      createRenderRoot() {
        return this;
      }
    }
    customElements.define('scoped-without-styles-el', ScopedWithoutStyles);

    const el = /** @type {ScopedWithoutStyles} */ (
      await fixture(html`<scoped-without-styles-el></scoped-without-styles-el>`)
    );
    expect(el.classList.contains(el.scopedStylesController.scopedClass)).to.be.true;
    expect(el.children[0].tagName).to.equal('STYLE');
    expect(el.children[0].textContent).to.equal('');
  });
});
