import { unsafeCSS, css } from 'lit';

/**
 * @typedef {import('lit').ReactiveControllerHost} ReactiveControllerHost
 * @typedef {import('lit').ReactiveController} ReactiveController
 * @implements {ReactiveController}
 */
export class ScopedStylesController {
  #hasConnected = false;

  /**
   * @param {import('lit').CSSResult} scope Deprecated class scope. Use scopeId instead.
   * @param {import('lit').CSSResult} scopeId Escaped host ID, for use in an ID selector.
   * @return {import('lit').CSSResultGroup}
   */
  // eslint-disable-next-line no-unused-vars
  static scopedStyles(scope, scopeId) {
    return css``;
  }

  /**
   * @param {ReactiveControllerHost & import('lit').LitElement} host
   */
  constructor(host) {
    (this.host = host).addController(this);
    // Perhaps use constructable stylesheets instead once Safari supports replace(Sync) methods
    this.__styleTag = document.createElement('style');
    this.scopedClass = `${this.host.localName}-${Math.floor(Math.random() * 10000)}`;
  }

  hostConnected() {
    if (!this.#hasConnected) {
      this.host.classList.add(this.scopedClass);
      this.host.id = this.host.id || this.scopedClass;
      this.__setupStyleTag();
      this.#hasConnected = true;
    }
  }

  __setupStyleTag() {
    const highSpecificityScope = `${this.scopedClass}.${this.scopedClass}.${this.scopedClass}`;
    const hostCtor = /** @type {Partial<typeof ScopedStylesController>} */ (this.host.constructor);
    // Hosts without their own static scopedStyles get the (empty) default of the controller.
    const scopedStyles =
      hostCtor.scopedStyles ||
      /** @type {typeof ScopedStylesController} */ (this.constructor).scopedStyles;
    this.__styleTag.textContent = scopedStyles(
      unsafeCSS(highSpecificityScope),
      unsafeCSS(CSS.escape(this.host.id)),
    ).toString();
    this.host.insertBefore(this.__styleTag, this.host.childNodes[0]);
  }
}
