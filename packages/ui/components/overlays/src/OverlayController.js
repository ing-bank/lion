import { overlays } from './singleton.js';
import { deepContains } from './utils/deep-contains.js';
import { overlayShadowDomStyle } from './overlayShadowDomStyle.js';
import { _adoptStyleUtils } from './utils/adopt-styles.js';
import { getFocusableElements } from './utils/get-focusable-elements.js';
import { isEqualConfig } from './utils/is-equal-config.js';

/**
 * @typedef {import('@lion/ui/types/overlays.js').OverlayPhase} OverlayPhase
 * @typedef {import('@lion/ui/types/overlays.js').ViewportConfig} ViewportConfig
 * @typedef {import('@lion/ui/types/overlays.js').OverlayConfig} OverlayConfig
 * @typedef {import('@popperjs/core').Options} PopperOptions
 * @typedef {import('@popperjs/core').Placement} Placement
 * @typedef {typeof import('@popperjs/core').createPopper} Popper
 * @typedef {{ createPopper: Popper }} PopperModule
 */

/**
 * From:
 * - wrappingDialogNodeL1: `<dialog role="none"/>`
 * - contentWrapperNodeL2: `<div id="content-wrapper-node"/>`
 * - contentNodeL3: `<div slot="my-content"/>`
 * To:
 * ```html
 * <dialog role="none">
 *   <div id="content-wrapper-node">
 *     <!-- this was the (slot for) original content node -->
 *     <slot name="my-content"></slot>
 *   </div>
 * </dialog>
 * ```
 *
 * `<slot name="my-content">` belonging to `<div slot="content"/>` will be wrapped with wrappingDialogNodeL1 and contentWrapperNodeL2
 * inside shadow dom. With the help of temp markers, `<slot name="my-content">`'s original position will be respected.
 *
 * @param {{
 *  wrappingDialogNodeL1: HTMLDialogElement|HTMLDivElement;
 *  contentWrapperNodeL2:Element;
 *  contentNodeL3: Element;
 * }} opts
 */
function rearrangeNodes({ wrappingDialogNodeL1, contentWrapperNodeL2, contentNodeL3 }) {
  // if contentWrapperNode is provided by the user,
  // we assume it lives in shadow dom around a slot.
  const hasLegacyMethodOfProvidingWrapperNode = Boolean(contentWrapperNodeL2.parentNode);
  // We could be initialized via a directive (in offline dom). It's important that we know about the parents,
  // as we cannot deal with single content nodes
  const hasContentNodeAttachmentPoints = Boolean(contentNodeL3.parentNode);

  if (!hasLegacyMethodOfProvidingWrapperNode && !hasContentNodeAttachmentPoints) {
    throw new Error(
      '[OverlayController] Could not find a render target, makes sure contentNode has a parent element (or contentWrapperNode is connected)',
    );
  }

  /** @type {Node} */
  let parentElement;
  const tempMarker = document.createComment('overlay-insertion-marker');
  // Moving the wrapper can change slot assignment, so capture the node we relocate up front
  // and restore that same node during cleanup.
  const contentNodeOrSlot = contentNodeL3.assignedSlot || contentNodeL3;

  if (hasLegacyMethodOfProvidingWrapperNode) {
    // This is the case when contentWrapperNode (living in shadow dom, wrapping <slot name="my-content-outlet">) is already provided via controller.
    parentElement = contentWrapperNodeL2.parentElement || contentWrapperNodeL2.getRootNode();
    parentElement.insertBefore(tempMarker, contentWrapperNodeL2);
    // Wrap...
    wrappingDialogNodeL1.appendChild(contentWrapperNodeL2);
  } else {
    parentElement = contentNodeOrSlot.parentElement || contentNodeOrSlot.getRootNode();
    parentElement.insertBefore(tempMarker, contentNodeOrSlot);
    wrappingDialogNodeL1.appendChild(contentWrapperNodeL2);
    // Important: for projected content we do not move contentNodeL3, but its assigned slot
    contentWrapperNodeL2.appendChild(contentNodeOrSlot);
  }

  /**
   * From:
   * ```html
   * #shadow-root:
   * <div>
   *   <!-- tempMarker -->
   *   <slot name="x"/>
   * </div>
   * ```
   *
   * To:
   * ```html
   * #shadow-root:
   * <div>
   *   <!-- tempMarker -->
   *   <dialog role="none">
   *     <div id="content-wrapper-node">
   *       <slot name="x"/>
   *     </div>
   *   </dialog>
   * </div>
   * ```
   */
  parentElement.insertBefore(wrappingDialogNodeL1, tempMarker);

  return function cleanup() {
    if (hasLegacyMethodOfProvidingWrapperNode) {
      parentElement?.insertBefore(contentWrapperNodeL2, tempMarker);
    } else {
      parentElement?.insertBefore(contentNodeOrSlot, tempMarker);
      if (parentElement.contains(contentWrapperNodeL2)) {
        contentWrapperNodeL2.remove();
      }
    }
    parentElement?.removeChild(tempMarker);

    if (parentElement.contains(wrappingDialogNodeL1)) {
      parentElement?.removeChild(wrappingDialogNodeL1);
    }
  };
}

/**
 * @returns {Promise<PopperModule>}
 */
async function preloadPopper() {
  // @ts-ignore [external]: import complains about untyped module, but we typecast it ourselves
  return /** @type {* & Promise<PopperModule>} */ (import('@popperjs/core/dist/esm/popper.js'));
}

const childDialogsClosedInEventLoopWeakmap = new WeakMap();

/**
 * @param {HTMLElement | null | undefined} node
 * @returns {boolean} whether node is a native `<button>`/`<summary>`, which get an implicit
 * role of `button` and thus support `aria-expanded`
 * (https://www.w3.org/TR/wai-aria-1.2/#aria-expanded "Used in Roles").
 */
function isButton(node) {
  return node !== null && node !== undefined && ['BUTTON', 'SUMMARY'].includes(node.tagName);
}

/**
 * @param {HTMLElement | null | undefined} node
 * @returns {boolean} whether node is a native `<a href>`, which gets an implicit role of
 * `link` and thus supports `aria-expanded`.
 */
function isLink(node) {
  return node !== null && node !== undefined && node.tagName === 'A' && node.hasAttribute('href');
}

/**
 * @param {HTMLElement | null | undefined} node
 * @returns {boolean} whether the node has an explicit [role] or a known implicit one that
 * supports `aria-expanded`. Not exhaustive — e.g. `<select>`, `<input type="button">` are
 * not handled — but covers the common disclosure-invoker tags.
 */
function hasRoleSupportingAriaExpanded(node) {
  if (!node) return false;
  return node.hasAttribute('role') || isButton(node) || isLink(node);
}

/**
 * @param {HTMLElement | null} el
 * @param {string} selector
 * @returns {HTMLElement | null}
 */
function deepClosest(el, selector) {
  // @ts-ignore - comparing HTMLElement to document/window for safety
  return (
    // @ts-ignore - type comparison check
    (el && el !== document && el !== window && el.closest(selector)) ||
    // @ts-ignore - host property on ShadowRoot
    deepClosest(el.getRootNode().host, selector)
  );
}

/**
 * OverlayController is the fundament for every single type of overlay. With the right
 * configuration, it can be used to build (modal) dialogs, tooltips, dropdowns, popovers,
 * bottom/top/left/right sheets etc.
 *
 */
export class OverlayController extends EventTarget {
  /** @type {Promise<PopperModule> | undefined} */
  static popperModule = undefined;

  /**
   * 'True' when Shift key is pressed, 'false' otherwise
   */
  #isShiftPressed = false;

  /** @private */
  __sharedConfig;

  /** @private */
  __hasInitializedConfig = false;

  /** @private */
  __hasIsActivatedOverride = false;

  /** @type {boolean | undefined} @private */
  __isActivatedOverride;

  /** @type {Element | null} @private */
  __activeElementRightBeforeHide;

  /**
   * @type {OverlayConfig}
   * @protected
   */
  _defaultConfig;

  /** @protected */
  _contentId;

  /** @private */
  __originalAttrs;

  /** @private */
  __hasActiveBackdrop;

  /**
   * The property is used to skip `__escKeyHandler` handler for overlays that have been closed
   * by `__escKeyHandlerCalled` previously.
   * `__escKeyHandlerCalled` is set to `false` right before overlay show up
   * `__escKeyHandlerCalled` is set to `true` when `__escKeyHandler` is called at least one time
   * after each 'show' phase
   * @private
   */
  __escKeyHandlerCalled;

  /**
   * @type {OverlayConfig | undefined}
   * @private
   */
  __prevConfig = undefined;

  /**
   * @type {HTMLElement | undefined}
   * @private
   */
  __elementToFocusAfterHide = undefined;

  /**
   * @constructor
   * @param {OverlayConfig} config initial config. Will be remembered as shared config
   * when `.updateConfig()` is called.
   */
  constructor(config = {}, manager = overlays) {
    super();
    this.manager = manager;
    this.__sharedConfig = config;

    this.__activeElementRightBeforeHide = null;

    /** @type {OverlayConfig} */
    this.config = {};

    this._defaultConfig = {
      placementMode: undefined,
      contentNode: config.contentNode,
      contentWrapperNode: config.contentWrapperNode,
      invokerNode: config.invokerNode,
      backdropNode: config.backdropNode,
      referenceNode: undefined,
      elementToFocusAfterHide: config.invokerNode,
      inheritsReferenceWidth: 'none',
      hasBackdrop: false,
      isBlocking: false,
      preventsScroll: false,
      trapsKeyboardFocus: false,
      hidesOnEsc: false,
      hidesOnOutsideEsc: false,
      hidesOnOutsideClick: false,
      isTooltip: false,
      isAlertDialog: false,
      invokerRelation: 'description',
      visibilityTriggerFunction: undefined,
      handlesAccessibility: false,
      popperConfig: {
        placement: 'top',
        strategy: 'fixed',
        modifiers: [
          {
            name: 'preventOverflow',
            enabled: true,
            options: {
              boundariesElement: 'viewport',
              padding: 8, // viewport-margin for shifting/sliding
            },
          },
          {
            name: 'flip',
            options: {
              boundariesElement: 'viewport',
              padding: 16, // viewport-margin for flipping
            },
          },
          {
            name: 'offset',
            enabled: true,
            options: {
              offset: [0, 8], // horizontal and vertical margin (distance between popper and referenceElement)
            },
          },
          {
            name: 'arrow',
            enabled: false,
          },
        ],
      },
      viewportConfig: {
        placement: 'center',
      },
      zIndex: 9999,
      isActivated: true,
      elementToFocusOnShow: false,
      // This means that content will have visually-hidden / sr-only styles. This is handy for:
      // - hidden menus that should be "indexable" by screen readers (like the Links list in VO: https://support.apple.com/en-gb/guide/voiceover/mchlp2719/mac)
      // - "more" menus that put content in a dropdown that do not fit in the current row
      // - menus that should generally open on tab.
      // @ts-ignore - hideVisually is an extension property
      hideVisually: false,
      requireConnectedNodes: true,

      // hides children overlays when parent is closed...
      syncChildrenCloseState: false,
      // // In next major, we remove this prop. Now we disable it for backwards compatibility and enable it in the places we need it internally
      // _shouldTeardownDomStructure: false,
    };

    this._contentId = `overlay-content--${Math.random().toString(36).slice(2, 10)}`;
    this.__originalAttrs = new Map();
    /** @type {ResizeObserver | undefined} */
    this.__referenceWidthResizeObserver = undefined;
    /** @type {number | undefined} */
    this.__referenceWidthAnimationFrame = undefined;
    /** @type {HTMLElement | undefined} */
    this.__observedSourceNode = undefined;
    /** @type {number | undefined} */
    this.__appliedReferenceWidth = undefined;
    /** @type {HTMLElement | undefined} */
    this.__observedTargetNode = undefined;
    /** @private */
    this.__escKeyHandler = this.__escKeyHandler.bind(this);
    this.updateConfig({});
    this.__hasActiveBackdrop = true;
    /** @private */
    this.__cancelHandler = this.__cancelHandler.bind(this);
    this.__escKeyHandlerCalled = false;
  }

  __hasSetup = false;

  /**
   * The invokerNode
   * @type {HTMLElement | undefined}
   */
  get invoker() {
    return this.invokerNode;
  }

  /**
   * The outer wrapper while set up, or the original content after teardown.
   * Keep the fallback for existing clients that remove content after teardown;
   * changing or removing it is deferred to a future breaking release.
   * @type {HTMLDialogElement | HTMLDivElement}
   */
  get content() {
    return /** @type {HTMLDialogElement | HTMLDivElement} */ (
      this.__wrappingDialogNode || this.contentNode
    );
  }

  /**
   * Determines the connection point in DOM (body vs next to invoker).
   * @type {'global' | 'local' | 'custom' | undefined}
   */
  get placementMode() {
    return this.config?.placementMode;
  }

  /**
   * The interactive element (usually a button) invoking the dialog or tooltip
   * @type {HTMLElement | undefined}
   */
  get invokerNode() {
    return this.config?.invokerNode;
  }

  /**
   * The element that is used to position the overlay content relative to. Usually,
   * this is the same element as invokerNode. Should only be provided when invokerNode should not
   * be positioned against.
   * @type {HTMLElement}
   */
  get referenceNode() {
    return /** @type {HTMLElement} */ (this.config?.referenceNode);
  }

  /**
   * The most important element: the overlay itself
   * @type {HTMLElement}
   */
  get contentNode() {
    return /** @type {HTMLElement} */ (this.config?.contentNode);
  }

  /**
   * The wrapper element of contentNode, used to supply inline positioning styles. When a Popper
   * arrow is needed, it acts as parent of the arrow node. Will be automatically created for global
   * and non projected contentNodes. Required when used in shadow dom mode or when Popper arrow is
   * supplied. Essential for allowing webcomponents to style their projected contentNodes
   * @type {HTMLElement}
   */
  get contentWrapperNode() {
    return /** @type {HTMLElement} */ (
      this.__contentWrapperNode || this.config?.contentWrapperNode
    );
  }

  /**
   * The element that is placed behind the contentNode. When not provided and `hasBackdrop` is true,
   * a backdropNode will be automatically created
   * @type {HTMLElement}
   */
  get backdropNode() {
    return /** @type {HTMLElement} */ (this.__backdropNode || this.config?.backdropNode);
  }

  /**
   * The element that should be called `.focus()` on after dialog closes
   * @type {HTMLElement}
   */
  get elementToFocusAfterHide() {
    return /** @type {HTMLElement} */ (
      this.__elementToFocusAfterHide || this.config?.elementToFocusAfterHide
    );
  }

  /**
   * Whether it should have a backdrop (currently exclusive to globalOverlayController)
   * @type {boolean}
   */
  get hasBackdrop() {
    return /** @type {boolean} */ (!!this.backdropNode || this.config?.hasBackdrop);
  }

  /**
   * Hides other overlays when mutiple are opened (currently exclusive to globalOverlayController)
   * @type {boolean}
   */
  get isBlocking() {
    return /** @type {boolean} */ (this.config?.isBlocking);
  }

  /**
   * Hides other overlays when mutiple are opened (currently exclusive to globalOverlayController)
   * @type {boolean}
   */
  get preventsScroll() {
    return /** @type {boolean} */ (this.config?.preventsScroll);
  }

  /**
   * Rotates tab, implicitly set when 'isModal'
   * @type {boolean}
   */
  get trapsKeyboardFocus() {
    return /** @type {boolean} */ (this.config?.trapsKeyboardFocus);
  }

  /**
   * Hides the overlay when pressing [ esc ]
   * @type {boolean}
   */
  get hidesOnEsc() {
    return /** @type {boolean} */ (this.config?.hidesOnEsc);
  }

  /**
   * Hides the overlay when clicking next to it, exluding invoker
   * @type {boolean}
   */
  get hidesOnOutsideClick() {
    return /** @type {boolean} */ (this.config?.hidesOnOutsideClick);
  }

  /**
   * Hides the overlay when pressing esc, even when contentNode has no focus
   * @type {boolean}
   */
  get hidesOnOutsideEsc() {
    return /** @type {boolean} */ (this.config?.hidesOnOutsideEsc);
  }

  /**
   * Will align contentNode with referenceNode (invokerNode by default) or vice versa for local overlays.
   * Usually needed for dropdowns or select-rich. 'max' will prevent target from exceeding width of
   * source, 'min' guarantees target is at least as wide as source.
   * 'full' will make sure width matches source width + widthOffset.
   * @type {import('../types/OverlayConfig.js').ReferenceWidthInheritance | undefined }
   */
  get inheritsReferenceWidth() {
    return this.config?.inheritsReferenceWidth;
  }

  /**
   * For non `isTooltip`:
   *  - sets aria-expanded="true/false" and aria-haspopup="true" on invokerNode
   *  - sets aria-controls on invokerNode
   *  - returns focus to invokerNode on hide
   *  - sets focus to overlay content(?)
   *
   * For `isTooltip`:
   *  - sets role="tooltip" and aria-labelledby/aria-describedby on the content
   *
   * @type {boolean}
   */
  get handlesAccessibility() {
    return /** @type {boolean} */ (this.config?.handlesAccessibility);
  }

  /**
   * Has a totally different interaction- and accessibility pattern from all other overlays.
   * Will behave as role="tooltip" element instead of a role="dialog" element
   * @type {boolean}
   */
  get isTooltip() {
    return /** @type {boolean} */ (this.config?.isTooltip);
  }

  /**
   * The alertdialog role is to be used on modal alert dialogs that interrupt a user's workflow
   * to communicate an important message and require a response.
   */
  get isAlertDialog() {
    return /** @type {boolean} */ (this.config?.isAlertDialog);
  }

  /**
   * By default, the tooltip content is a 'description' for the invoker (uses aria-describedby).
   * Setting this property to 'label' makes the content function as a label (via aria-labelledby)
   * @type {'label' | 'description'| undefined}
   */
  get invokerRelation() {
    return this.config?.invokerRelation;
  }

  /**
   * Popper configuration. Will be used when placementMode is 'local'
   * @type {PopperOptions}
   */
  get popperConfig() {
    return /** @type {PopperOptions} */ (this.config?.popperConfig);
  }

  /**
   * Viewport configuration. Will be used when placementMode is 'global'
   * @type {ViewportConfig}
   */
  get viewportConfig() {
    return /** @type {ViewportConfig} */ (this.config?.viewportConfig);
  }

  get visibilityTriggerFunction() {
    return /** @type {function} */ (this.config?.visibilityTriggerFunction);
  }

  /**
   * @desc The element our local overlay will be positioned relative to.
   * @type {HTMLElement | undefined}
   * @protected
   */
  get _referenceNode() {
    return this.referenceNode || this.invokerNode;
  }

  /**
   * @param {number} value
   */
  set elevation(value) {
    // @ts-expect-error find out why config would/could be undfined
    this.__wrappingDialogNode.style.zIndex = `${this.config.zIndex + value}`;
  }

  /**
   * @type {number}
   */
  get elevation() {
    return Number(this.contentWrapperNode?.style.zIndex);
  }

  /**
   * Allows to dynamically change the overlay configuration. Needed in case the
   * presentation of the overlay changes depending on screen size.
   * Note that this method is the only allowed way to update a configuration of an
   * OverlayController instance.
   * @param { OverlayConfig } cfgToAdd
   */
  updateConfig(cfgToAdd) {
    // Keep explicit activation changes across later partial config updates.
    if (
      this.__hasInitializedConfig &&
      Object.prototype.hasOwnProperty.call(cfgToAdd, 'isActivated')
    ) {
      this.__hasIsActivatedOverride = cfgToAdd.isActivated !== undefined;
      this.__isActivatedOverride = cfgToAdd.isActivated;
    }
    this.__hasInitializedConfig = true;

    /**
     * @type {OverlayConfig}
     * @private
     */
    const prevConfig = this.config;

    /** @type {OverlayConfig} */
    const newConfig = {
      ...this._defaultConfig, // our basic ingredients
      ...this.__sharedConfig, // the initial configured overlayController
      ...cfgToAdd, // the added config
      popperConfig: {
        ...(this._defaultConfig.popperConfig || {}),
        ...(this.__sharedConfig.popperConfig || {}),
        ...(cfgToAdd.popperConfig || {}),
        modifiers: [
          ...(this._defaultConfig.popperConfig?.modifiers || []),
          ...(this.__sharedConfig.popperConfig?.modifiers || []),
          ...(cfgToAdd.popperConfig?.modifiers || []),
        ],
      },
    };
    if (this.__hasIsActivatedOverride) {
      newConfig.isActivated = this.__isActivatedOverride;
    }

    const shouldUpdate = !this.__hasSetup || !isEqualConfig(prevConfig, newConfig);
    if (!shouldUpdate) return;
    // Teardown all previous configs

    this.teardown();

    this.config = newConfig;

    /** @private */
    this.__validateConfiguration(this.config);
    /** @protected */
    this._init();

    if (this.__hasSetup && !this.#isRegisteredOnManager()) {
      this.manager.add(this);
    }
  }

  #isRegisteredOnManager() {
    return Boolean(this.manager.list.find(ctrl => this === ctrl));
  }

  /**
   * @param {OverlayConfig} newConfig
   * @private
   */
  // eslint-disable-next-line class-methods-use-this
  __validateConfiguration(newConfig) {
    if (!newConfig.placementMode) {
      throw new Error(
        '[OverlayController] You need to provide a .placementMode ("global"|"local")',
      );
    }
    if (!['global', 'local', 'custom'].includes(newConfig.placementMode)) {
      throw new Error(
        `[OverlayController] "${newConfig.placementMode}" is not a valid .placementMode, use ("global"|"local")`,
      );
    }
    if (!newConfig.contentNode) {
      throw new Error('[OverlayController] You need to provide a .contentNode');
    }
    if (newConfig.isTooltip && !newConfig.handlesAccessibility) {
      throw new Error(
        '[OverlayController] .isTooltip only takes effect when .handlesAccessibility is enabled',
      );
    }
  }

  /**
   * @protected
   */
  _init() {
    if (!this.config.isActivated) return;

    // TODO: should not be behind a flag when we are fully tearing down...
    // TODO 2: When we move away from dialog (use popover to paint to top layer)
    // and popper.js, (use popover and anchor positioning and popperjs as fallback, but we can put styles on contentNode),
    // we dont need to create complex wrappers
    // if (!this.__contentHasBeenInitialized) {
    this.__initContentDomStructure();
    // this.__contentHasBeenInitialized = true;
    // }
    this.__initVisibility();

    // Reset all positioning styles (local, c.q. Popper) and classes (global)
    if (this.contentWrapperNode !== this.contentNode) {
      this.contentWrapperNode.removeAttribute('style');
      this.contentWrapperNode.removeAttribute('class');
    }

    if (this.placementMode === 'local') {
      // Lazily load Popper as soon as the first local overlay is used...
      if (!OverlayController.popperModule) {
        OverlayController.popperModule = preloadPopper();
      }
    }
    this.__handleOverlayStyles({ phase: 'init' });
    this._handleFeatures({ phase: 'init' });

    /** @private */
    this.__elementToFocusAfterHide = undefined;

    this.contentNode.dataset.content = '';

    // Use event delegation to listen for clicks on close buttons...
    this.contentNode.addEventListener('click', this.#hideOnCloseButtonClick);

    this.__hasSetup = true;
  }

  #hideOnCloseButtonClick = (/** @type {{ target: any; }} */ ev) => {
    const isOurCloseButton =
      ev.target.hasAttribute('data-close') &&
      deepClosest(ev.target, '[data-content]') === this.contentNode;
    if (!isOurCloseButton) return;

    this.hide();
  };

  /**
   * @param {{ phase: OverlayPhase }} config
   * @private
   */
  __handleOverlayStyles({ phase }) {
    const rootNode = /** @type {ShadowRoot} */ (this.contentWrapperNode?.getRootNode());
    if (phase === 'init') {
      _adoptStyleUtils.adoptStyle(rootNode, overlayShadowDomStyle);
    } else if (phase === 'teardown') {
      _adoptStyleUtils.adoptStyle(rootNode, overlayShadowDomStyle, { teardown: true });
    }
  }

  /**
   * Here we arrange our content node via:
   * 1. HTMLDialogElement: the content will always be painted to the browser's top layer
   *   - no matter what context the contentNode lives in, the overlay will be painted correctly via the <dialog> element,
   *     even if 'overflow:hidden' or a css transform is applied in its parent hierarchy.
   *   - the dialog element will be unstyled, but will span the whole screen
   *   - a backdrop element will be a child of the dialog element, so it leverages the capabilities of the parent
   *     (filling the whole screen if wanted an always painted to top layer)
   * 2. ContentWrapper: the content receives the right positioning styles in a clean/non conflicting way:
   *  - local positioning: receive inline (position) styling that can never conflict with the already existing computed styles
   *  - global positioning: receive flex (child) classes that position the content correctly relative to the viewport
   *
   * The resulting structure that will be created looks like this:
   *
   * ...
   * <dialog role="none">
   *   <div id="optional-backdrop"></div>
   *   <div id="content-wrapper-node">
   *     <!-- this was the (slot for) original content node -->
   *     <slot name="content"></slot>
   *   </div>
   * </dialog>
   * ...
   *
   * @private
   */
  __initContentDomStructure() {
    if (this.placementMode !== 'custom') {
      const wrappingDialogElement = document.createElement('dialog');
      // We use a dialog for its visual capabilities: it renders to the top layer.
      // A11y will depend on the type of overlay and is arranged on contentNode level.
      // Also see: https://www.scottohara.me/blog/2019/03/05/open-dialog.html
      //
      // The role="dialog" is set on the contentNode (or another role), so role="none"
      // is valid here, although AXE complains about this setup.
      // For now we need to add `ignoredRules: ['aria-allowed-role']` in your AXE tests.
      // see: https://lion.js.org/fundamentals/systems/overlays/rationale/#considerations
      wrappingDialogElement.setAttribute('role', 'none');
      wrappingDialogElement.setAttribute('data-overlay-outer-wrapper', '');
      // N.B. position: fixed is needed to escape out of 'overflow: hidden'
      // We give a high z-index for non-modal dialogs, so that we at least win from all siblings of our
      // parent stacking context
      // padding reset so we don't get a weird dialog visual square showing up
      wrappingDialogElement.style.cssText = `display:none; z-index: ${this.config.zIndex}; padding: 0;`;
      // @ts-ignore - 'custom' is a valid extension of placementMode
      if (this.config.placementMode === 'custom') {
        // The user should have full freedom to control the content node, so its wrapper nodes should remain neutral.
        wrappingDialogElement.style.cssText += `position: static;`;
      }
      this.__wrappingDialogNode = wrappingDialogElement;

      /**
       * Based on the configuration of the developer, multiple scenarios are accounted for
       * A. We already have a contentWrapperNode ()
       */
      if (!this.config?.contentWrapperNode) {
        this.__contentWrapperNode = document.createElement('div');
      }
      this.contentWrapperNode.setAttribute('data-id', 'content-wrapper');
      // 'hack' that makes sure popperjs (that is applied one level lower) works correctly in deeply nested shadow roots
      this.contentWrapperNode.style.transform = 'translateZ(0px)';

      this.__rearrangeNodesCleanup = rearrangeNodes({
        wrappingDialogNodeL1: wrappingDialogElement,
        contentWrapperNodeL2: this.contentWrapperNode,
        contentNodeL3: this.contentNode,
        // requireConnectedNodes: Boolean(this.config.requireConnectedNodes),
      });
      wrappingDialogElement.open = true;

      if (this.isTooltip) {
        // needed to prevent tooltip getting focus in Safari and Firefox
        wrappingDialogElement.setAttribute('tabindex', '-1');
      }
      this.contentWrapperNode.style.zIndex = '1';
      // Deferred to a rAF: reading computed style forces an UpdateLayoutTree on the
      // construction/FCP path, but this position fix only matters once the overlay is shown and
      // positioned — and the content is hidden (the wrapping dialog is display:none) at
      // construction, so a frame later is well before any user can open it.
      requestAnimationFrame(() => {
        // eslint-disable-next-line lion/no-forced-layout-reads
        if (getComputedStyle(this.contentNode).position === 'absolute') {
          // Having a _contWrapperNode and a contentNode with 'position:absolute' results in
          // computed height of 0...
          this.contentNode.style.position = 'static';
        }
      });

      // Here we prevent any interference of the native <dialog> element with the keyboard behavior
      // as defined by the OverlayController. This is needed until we can configure `closedby="none"`
      // on the native dialog for all browsers: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog#closedby
      const hasClosedBySupport = HTMLDialogElement && 'closedBy' in HTMLDialogElement.prototype;
      if (hasClosedBySupport) {
        // @ts-ignore - closedBy is a newer property not in all TypeScript versions
        wrappingDialogElement.closedBy = 'none';
      } else {
        wrappingDialogElement.addEventListener(
          'keydown',
          (/** @type {* & KeyboardEvent} */ event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
            }
          },
        );
        wrappingDialogElement.addEventListener(
          'keyup',
          (/** @type {* & KeyboardEvent} */ event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
            }
          },
        );
        wrappingDialogElement.addEventListener('cancel', event => {
          event.stopPropagation();
        });
        wrappingDialogElement.addEventListener('close', event => {
          event.stopPropagation();
        });
      }
    } else {
      // quick hack to make none-popper/global flows work...
      this.__contentWrapperNode = this.contentNode;
      this.__wrappingDialogNode = this.contentNode;
    }
  }

  __initVisibility() {
    // TODO: allow defaultOpen?
    /** @type {HTMLDialogElement} */ (this.__wrappingDialogNode).style.display = 'none';
  }

  // Clean up the DOM structure, leaving it as we found it.
  // TODO: __teardownContentDomStructure method... use Resettable (rename ro Restorable) found in VisibilitToggleCtrl
  __teardownVisibility() {
    // TODO: full structure. For now we just reset display prop...
    /** @type {HTMLDialogElement} */ (this.__wrappingDialogNode).style.display = '';
  }

  /**
   * Display local overlays on top of elements with no z-index that appear later in the DOM
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handleZIndex({ phase }) {
    if (this.placementMode !== 'local') {
      return;
    }

    if (phase === 'setup') {
      const zIndexNumber = Number(getComputedStyle(this.contentNode).zIndex);
      if (zIndexNumber < 1 || Number.isNaN(zIndexNumber)) {
        this.contentNode.style.zIndex = '1';
      }
    }
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   * @private
   */
  __setupTeardownAccessibility({ phase }) {
    if (phase === 'init') {
      this.__storeOriginalAttrs(this.contentNode, ['role', 'id']);
      const isModal = this.trapsKeyboardFocus;

      if (this.invokerNode) {
        const attributesToStore = ['aria-labelledby', 'aria-describedby'];
        if (!isModal) {
          attributesToStore.push('aria-expanded');
        }
        this.__storeOriginalAttrs(this.invokerNode, attributesToStore);
      }

      if (!this.contentNode.id) {
        this.contentNode.setAttribute('id', this._contentId);
      }
      if (this.isTooltip) {
        if (this.invokerNode) {
          this.invokerNode.setAttribute(
            this.invokerRelation === 'label' ? 'aria-labelledby' : 'aria-describedby',
            this._contentId,
          );
        }
        this.contentNode.setAttribute('role', 'tooltip');
      } else {
        if (this.invokerNode && !isModal) {
          this.invokerNode.setAttribute('aria-expanded', `${this.isShown}`);
        }
        if (this.isAlertDialog) {
          this.contentNode.setAttribute('role', 'alertdialog');
        } else if (!this.contentNode.getAttribute('role')) {
          // N.B. if we did not explicitly set `isTooltip` or `isAlertDialog`, a role potentially already provided by a user (like 'listbox') takes precedence
          this.contentNode.setAttribute('role', 'dialog');
        }
      }
    } else if (phase === 'teardown') {
      this.__restoreOriginalAttrs();
      // aria-expanded is only valid on roles that support it (button, link, etc. — see
      // https://www.w3.org/TR/wai-aria-1.2/#aria-expanded "Used in Roles"). If the invoker
      // lost its role while we were torn down, don't leave a stale aria-expanded behind
      // just because that was its value before setup.
      if (this.invokerNode && !hasRoleSupportingAriaExpanded(this.invokerNode)) {
        this.invokerNode.removeAttribute('aria-expanded');
      }
    }
  }

  /**
   * @param {HTMLElement} node
   * @param {string[]} attrs
   * @private
   */
  __storeOriginalAttrs(node, attrs) {
    /** @type {Record<string, string | null>} */
    const attrMap = {};
    attrs.forEach(attrName => {
      attrMap[attrName] = node.getAttribute(attrName);
    });
    this.__originalAttrs.set(node, attrMap);
  }

  /** @private */
  __restoreOriginalAttrs() {
    for (const [node, attrMap] of this.__originalAttrs) {
      Object.entries(attrMap).forEach(([attrName, value]) => {
        if (value !== null) {
          node.setAttribute(attrName, value);
        } else {
          node.removeAttribute(attrName);
        }
      });
    }
    this.__originalAttrs.clear();
  }

  get isShown() {
    return Boolean(this.__wrappingDialogNode && this.__wrappingDialogNode.style.display !== 'none');
  }

  /**
   * @event before-show right before the overlay shows. Used for animations and switching overlays
   * @event show right after the overlay is shown
   * @param {HTMLElement} elementToFocusAfterHide
   */
  async show(elementToFocusAfterHide = this.elementToFocusAfterHide) {
    if (!this.config.isActivated) return;

    // Subsequent shows could happen, make sure we await it first.
    // Otherwise it gets replaced before getting resolved, and places awaiting it will time out.
    if (this._showComplete) {
      await this._showComplete;
    }
    this._showComplete = new Promise(resolve => {
      this._showResolve = resolve;
    });

    // Teardown() removes the content dom structure we created (contentWrapperNode +
    // wrapping <dialog>). Make sure it exists again before the manager (which sets
    // our elevation on the wrapping node) and the show logic below touch it.
    if (!this.__wrappingDialogNode) {
      this._init();
    }

    if (this.manager) {
      this.manager.show(this);
    }

    if (this.isShown) {
      /** @type {function} */
      (this._showResolve)();
      return;
    }

    const event = new CustomEvent('before-show', { cancelable: true });
    this.dispatchEvent(event);
    if (!event.defaultPrevented) {
      if (this.inheritsReferenceWidth) {
        this._handleInheritsReferenceWidth({ phase: 'before-show' });
      }
      if ('HTMLDialogElement' in window && this.__wrappingDialogNode instanceof HTMLDialogElement) {
        this.__wrappingDialogNode.open = true;
      }

      // @ts-ignore
      this.__wrappingDialogNode.style.display = '';
      this._keepBodySize({ phase: 'before-show' });
      await this._handleFeatures({ phase: 'show' });
      this._keepBodySize({ phase: 'show' });
      await this._handlePosition({ phase: 'show' });
      this.__elementToFocusAfterHide = elementToFocusAfterHide;
      this.dispatchEvent(new Event('show'));
      await this._transitionShow({
        backdropNode: this.backdropNode,
        contentNode: this.contentNode,
      });
    }

    // a styling/debug hook for open state
    this.contentNode.setAttribute('data-open', '');

    if (this.config.elementToFocusOnShow) {
      this.contentNode.focus({ preventScroll: true });
    }

    /** @type {function} */
    (this._showResolve)();
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  async _handlePosition({ phase }) {
    if (this.placementMode === 'global') {
      const placementClass = `overlays__overlay-container--${this.viewportConfig.placement}`;

      if (phase === 'show') {
        this.contentWrapperNode.classList.add('overlays__overlay-container');
        this.contentWrapperNode.classList.add(placementClass);
        this.contentNode.classList.add('overlays__overlay');
      } else if (phase === 'hide') {
        this.contentWrapperNode.classList.remove('overlays__overlay-container');
        this.contentWrapperNode.classList.remove(placementClass);
        this.contentNode.classList.remove('overlays__overlay');
      }
    } else if (this.placementMode === 'local' && phase === 'show') {
      /**
       * Popper is weird about properly positioning the popper element when it is recreated so
       * we just recreate the popper instance to make it behave like it should.
       * Probably related to this issue: https://github.com/FezVrasta/popper.js/issues/796
       * calling just the .update() function on the popper instance sadly does not resolve this.
       * This is however necessary for initial placement.
       */
      await this.__createPopperInstance();
      /** @type {import('@popperjs/core').Instance} */ (this._popper).forceUpdate();
    }
    // N.B. leave it up to the user if placementMode === 'custom'
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _keepBodySize({ phase }) {
    if (!this.preventsScroll) return;

    this.manager.requestToKeepBodySize({ phase });
  }

  /**
   * @event before-hide right before the overlay hides. Used for animations and switching overlays
   * @event hide right after the overlay is hidden
   */
  async hide() {
    // Function like a no-op for dynamic edge cases...
    if (!this.config.isActivated) return;

    this._hideComplete = new Promise(resolve => {
      this._hideResolve = resolve;
    });

    // save the current activeElement so we know if the user set focus to another element than the invoker of the dialog
    // while the dialog was open.
    // We need this in the _restoreFocus method to determine if we should focus this.elementToFocusAfterHide when the
    // dialog is closed or keep focus on the element that the user deliberately gave focus
    this.__activeElementRightBeforeHide = /** @type {ShadowRoot} */ (
      this.contentNode.getRootNode()
    ).activeElement;

    if (this.manager && this.#isRegisteredOnManager()) {
      this.manager.hide(this);
    }

    if (!this.isShown) {
      /** @type {function} */ (this._hideResolve)();
      return;
    }

    const event = new CustomEvent('before-hide', { cancelable: true });
    this.dispatchEvent(event);
    if (!event.defaultPrevented) {
      await this._transitionHide({
        backdropNode: this.backdropNode,
        contentNode: this.contentNode,
      });

      if ('HTMLDialogElement' in window && this.__wrappingDialogNode instanceof HTMLDialogElement) {
        this.__wrappingDialogNode.close();
      }
      // @ts-ignore
      this.__wrappingDialogNode.style.display = 'none';
      this._handleFeatures({ phase: 'hide' });
      this._keepBodySize({ phase: 'hide' });
      this.dispatchEvent(new Event('hide'));
      this._restoreFocus();
    }
    /** @type {function} */ (this._hideResolve)();

    this.contentNode.removeAttribute('data-open');
  }

  /**
   * Method to be overriden by subclassers
   *
   * @param {{backdropNode:HTMLElement, contentNode:HTMLElement}} hideConfig
   */
  // @ts-ignore
  // eslint-disable-next-line class-methods-use-this, no-empty-function, no-unused-vars
  async transitionHide(hideConfig) {}

  /**
   * @param {{backdropNode:HTMLElement, contentNode:HTMLElement}} hideConfig
   * @protected
   */
  // eslint-disable-next-line class-methods-use-this, no-empty-function, no-unused-vars
  async _transitionHide({ backdropNode, contentNode }) {
    // `this.transitionHide` is a hook for our users
    await this.transitionHide({ backdropNode, contentNode });
    this._handlePosition({ phase: 'hide' });
    if (!backdropNode) {
      return;
    }
    backdropNode.classList.remove(`overlays__backdrop--animation-in`);
  }

  /**
   * To be overridden by subclassers
   *
   * @param {{backdropNode:HTMLElement; contentNode:HTMLElement}} showConfig
   */
  // @ts-ignore
  // eslint-disable-next-line class-methods-use-this, no-empty-function, no-unused-vars
  async transitionShow(showConfig) {}

  /**
   * @param {{backdropNode:HTMLElement; contentNode:HTMLElement}} showConfig
   */
  // eslint-disable-next-line class-methods-use-this, no-empty-function, no-unused-vars
  async _transitionShow(showConfig) {
    // `this.transitionShow` is a hook for our users
    await this.transitionShow({ backdropNode: this.backdropNode, contentNode: this.contentNode });

    if (showConfig.backdropNode) {
      showConfig.backdropNode.classList.add(`overlays__backdrop--animation-in`);
    }
  }

  /** @protected */
  _restoreFocus() {
    // We only are allowed to move focus if we (still) 'own' the active element.
    // Otherwise, we assume the 'outside world' has purposefully taken over
    const weStillOwnActiveElement =
      this.__activeElementRightBeforeHide instanceof HTMLElement &&
      this.contentNode.contains(this.__activeElementRightBeforeHide);

    if (!weStillOwnActiveElement) {
      return;
    }

    if (this.elementToFocusAfterHide instanceof HTMLElement) {
      this.elementToFocusAfterHide.focus();
      this.elementToFocusAfterHide.scrollIntoView({ block: 'nearest' });
    } else {
      /** @type {HTMLElement} */ (this.__activeElementRightBeforeHide).blur();
    }
  }

  async toggle() {
    return this.isShown ? this.hide() : this.show();
  }

  /**
   * All features are handled here.
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handleFeatures({ phase }) {
    this._handleZIndex({ phase });

    if (this.preventsScroll) {
      this._handlePreventsScroll({ phase });
    }
    if (this.isBlocking) {
      this._handleBlocking({ phase });
    }
    if (this.hasBackdrop) {
      this._handleBackdrop({ phase });
    }
    if (this.trapsKeyboardFocus) {
      this._handleTrapsKeyboardFocus({ phase });
    }
    if (this.hidesOnEsc) {
      this._handleHidesOnEsc({ phase });
    }
    if (this.hidesOnOutsideEsc) {
      this._handleHidesOnOutsideEsc({ phase });
    }
    if (this.hidesOnOutsideClick) {
      this._handleHidesOnOutsideClick({ phase });
    }
    if (this.handlesAccessibility) {
      this._handleAccessibility({ phase });
    }
    if (this.inheritsReferenceWidth) {
      this._handleInheritsReferenceWidth({ phase });
    }
    if (this.visibilityTriggerFunction) {
      this._handleVisibilityTriggers({ phase });
    }
    if (this.config.syncChildrenCloseState) {
      this._handleSyncChildrenCloseState({ phase });
    }
    if (this.config.elementToFocusOnShow) {
      this._handleElementToFocusOnShow({ phase });
    }
  }

  /**
   * @param {{phase: OverlayPhase}} opts
   * @returns {void}
   */
  _handleElementToFocusOnShow({ phase }) {
    if (phase === 'init') {
      this.contentNode?.setAttribute('tabindex', '-1');
    } else if (phase === 'teardown') {
      // TODO: capture initial attr, use Resettable mechanism of VisibilityToggleCtrl in whole Controller
      this.contentNode?.removeAttribute('tabindex');
    }
  }

  /**
   * @param {{phase: OverlayPhase}} opts
   * @returns {void}
   */
  _handleSyncChildrenCloseState({ phase }) {
    if (phase !== 'hide') return;

    const visibleChildren = this.manager.shownList.filter(
      ctrl => ctrl !== this && deepContains(this.contentNode, ctrl.contentNode),
    );
    visibleChildren.forEach(ctrl => ctrl.hide());
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   */
  _handleVisibilityTriggers({ phase }) {
    if (typeof this.visibilityTriggerFunction !== 'function') return;

    // Here we initialize the __visibilityTriggerHandler of our invokerNode. It's important that we ONLY do this on init,
    // otherwise we risk not being able to properly clean up listeners...
    if (phase === 'init') {
      this.__visibilityTriggerHandler = this.visibilityTriggerFunction({ controller: this });
    }
    // Here we run the appropriate lifecycle, if defined in our handler
    this.__visibilityTriggerHandler[phase]?.();
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handlePreventsScroll({ phase }) {
    switch (phase) {
      case 'show':
        this.manager.requestToPreventScroll();
        break;
      case 'hide':
        this.manager.requestToEnableScroll();
        break;
      case 'teardown':
        this.manager.requestToEnableScroll(this);
        break;
      /* no default */
    }
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handleBlocking({ phase }) {
    switch (phase) {
      case 'show':
        this.manager.requestToShowOnly(this);
        break;
      case 'hide':
        this.manager.retractRequestToShowOnly(this);
        break;
      /* no default */
    }
  }

  get hasActiveBackdrop() {
    return this.__hasActiveBackdrop;
  }

  /**
   * Sets up backdrop on the given overlay. If there was a backdrop on another element
   * it is removed. Otherwise this is the first time displaying a backdrop, so a animation-in
   * animation is played.
   * @param {{ animation?: boolean, phase: OverlayPhase }} config
   * @protected
   */
  _handleBackdrop({ phase }) {
    // eslint-disable-next-line default-case
    switch (phase) {
      case 'init': {
        if (!this.__backdropInitialized) {
          if (!this.config?.backdropNode) {
            this.__backdropNode = document.createElement('div');
            // If backdropNode existed in config, styles are applied by implementing party
            this.__backdropNode.classList.add(`overlays__backdrop`);
          }
          // @ts-ignore
          this.__wrappingDialogNode.prepend(this.backdropNode);
          this.__backdropInitialized = true;
        }
        break;
      }
      case 'show':
        if (this.config.hasBackdrop) {
          this.backdropNode.classList.add(`overlays__backdrop--visible`);
        }
        this.__hasActiveBackdrop = true;
        break;
      case 'hide':
      case 'teardown':
        this.backdropNode.classList.remove(`overlays__backdrop--visible`);
        this.__hasActiveBackdrop = false;
        break;
    }
  }

  /**
   * @param {KeyboardEvent} event
   */
  #isShiftPressedOnKeyDownHandler = event => {
    if (event.key === 'Shift') {
      this.#isShiftPressed = true;
    }
  };

  /**
   * @param {KeyboardEvent} event
   */
  #isShiftPressedOnKeyUpHandler = event => {
    if (event.key === 'Shift') {
      this.#isShiftPressed = false;
    }
  };

  #handleShiftKeyPress = () => {
    window.addEventListener('keydown', this.#isShiftPressedOnKeyDownHandler);
    window.addEventListener('keyup', this.#isShiftPressedOnKeyUpHandler);
  };

  #stopHandlingShiftKeyPress = () => {
    window.removeEventListener('keydown', this.#isShiftPressedOnKeyDownHandler);
    window.removeEventListener('keyup', this.#isShiftPressedOnKeyUpHandler);
  };

  #getInitialElementToFocus = () => {
    const focusableElements = getFocusableElements(this.contentNode);
    // Initial focus goes to first element with autofocus, or `contentNode`
    return focusableElements.find(e => e.hasAttribute('autofocus')) || this.contentNode;
  };

  /**
   * When a `dialog` element gets focused, we focus programmatically something
   * else inside dialog for better a11y. A dialog element gets focused natively in these cases:
   * 1) When called by `showModal()` first time
   * 2) When focus is rotating. That is when a user navigates using Tab key through
   * all the dialog's focusable elements, then the focus goes to the browser's URL,
   * all its tabs and then the focus goes back to the dialog element
   * 3) Same as in the point #2, but when a user navigates backward by hitting `Shift + Tab`.
   * In this case we do not intercept and let the focus pass through. Otherwise the focus
   * will never leaves the dialog
   *
   * Note, Chrome does not focus `Dialog` element when Tabbing. When dialog is opened first time,
   * it focuses the contentNode if that has `tabindex` set. But the second time when we
   * move to the dialog from URL bar, nor the dialog element, nor the `contentNode` are focused.
   * Instead the first focusable element is focused right away
   */
  #handleFocusInsideDialog = () => {
    this.__wrappingDialogNode?.addEventListener('focus', () => {
      if (!this.#isShiftPressed) {
        this.#getInitialElementToFocus().focus();
      }
    });
  };

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handleTrapsKeyboardFocus({ phase }) {
    if (phase === 'init') {
      this.contentNode.style.outline = 'none';
      this.contentNode.tabIndex = -1;

      const isContentShadowHost = Boolean(this.contentNode.shadowRoot);
      if (isContentShadowHost) {
        // eslint-disable-next-line no-console
        console.warn(
          '[overlays]: For best accessibility (compatibility with Safari + VoiceOver), provide a contentNode that is not a host for a shadow root',
        );
      }
    }
    if (phase === 'show') {
      this.#handleShiftKeyPress();
      this.#handleFocusInsideDialog();
      // @ts-ignore - HTMLDialogElement methods
      this.__wrappingDialogNode?.close();
      // @ts-ignore - HTMLDialogElement methods
      this.__wrappingDialogNode?.showModal();
      /**
       * At this moment `#handleFocusInsideDialog` should handle the focus.
       * But for some reason Firefox on the testing setup does not
       * focus the native `dialog` on showModal() and focuses the first
       * focusable element inside the dialog instead. Hence here we focus
       * contentNode explicitly
       */
      this.#getInitialElementToFocus().focus();
    }
    if (phase === 'hide') {
      this.#stopHandlingShiftKeyPress();
    }
  }

  /**
   * When the overlay is a modal dialog hidesOnEsc works out of the box, so we prevent that.
   *
   * There is currently a bug in chrome that makes the dialog close when pressing Esc the second time
   * @private
   */
  // eslint-disable-next-line class-methods-use-this
  __cancelHandler(/** @type {Event} */ ev) {
    ev.preventDefault();
  }

  /**
   * @param {KeyboardEvent} event
   * @returns {void}
   */
  __escKeyHandler(event) {
    if (
      event.key !== 'Escape' ||
      childDialogsClosedInEventLoopWeakmap.has(event) ||
      (!this.isShown && this.__escKeyHandlerCalled)
    ) {
      return;
    }

    if (this.#hasPressedInside(event)) {
      this.__escKeyHandlerCalled = true;
      this.hide();
      // We could do event.stopPropagation() here, but we don't want to hide info for
      // the outside world about user interactions. Instead, we store the event in a WeakMap
      // that will be garbage collected after the event loop.
      childDialogsClosedInEventLoopWeakmap.set(event, this);
    }
  }

  /**
   * @param {KeyboardEvent} event
   * @returns {boolean}
   */
  #hasPressedInside = event =>
    event.composedPath().includes(/** @type {EventTarget} */ (this.__wrappingDialogNode)) ||
    (this.invokerNode && event.composedPath().includes(this.invokerNode)) ||
    deepContains(this.contentNode, /** @type {HTMLElement|ShadowRoot} */ (event.target));

  /**
   * @param {KeyboardEvent} event
   * @returns {void}
   */
  #outsideEscKeyHandler = event => {
    if (event.key !== 'Escape') return;

    if (this.#hasPressedInside(event)) return;
    this.hide();
  };

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handleHidesOnEsc({ phase }) {
    if (phase === 'init') {
      // we remove previously added (if any) event listener to guarantee
      // there is only one Escape handler added here.
      // Note `init` phase triggered on every `updateConfig` call and that
      // could happen multiple times during the component life cycle
      this.contentNode.removeEventListener('keyup', this.__escKeyHandler);
      this.contentNode.addEventListener('keyup', this.__escKeyHandler);
      if (this.invokerNode) {
        this.invokerNode.addEventListener('keyup', this.__escKeyHandler);
      }
    }
    if (phase === 'show') {
      this.__escKeyHandlerCalled = false;
    }
    if (phase === 'teardown') {
      this.contentNode.removeEventListener('keyup', this.__escKeyHandler);
      if (this.invokerNode) {
        this.invokerNode.removeEventListener('keyup', this.__escKeyHandler);
      }
    }
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handleHidesOnOutsideEsc({ phase }) {
    if (phase === 'init') {
      document.removeEventListener('keyup', this.#outsideEscKeyHandler);
      document.addEventListener('keyup', this.#outsideEscKeyHandler);
    } else if (phase === 'teardown') {
      document.removeEventListener('keyup', this.#outsideEscKeyHandler);
    }
  }

  /**
   * Helper to measure the natural content width of `contentWrapperNode`,
   * unhiding the dialog wrapper temporarily if necessary.
   * @protected
   * @returns {number}
   */
  _measureContentWrapperWidth() {
    const wrapper = this.contentWrapperNode;
    if (!wrapper || !wrapper.isConnected) return 0;

    const dialog = this.__wrappingDialogNode;
    const isHidden = !this.isShown;

    const prevDialogDisplay = dialog ? dialog.style.display : '';
    const prevDialogVisibility = dialog ? dialog.style.visibility : '';
    const prevDialogPosition = dialog ? dialog.style.position : '';
    const prevWrapperMinWidth = wrapper.style.minWidth;
    const prevWrapperWidth = wrapper.style.width;

    if (isHidden && dialog) {
      dialog.style.visibility = 'hidden';
      dialog.style.position = 'absolute';
      dialog.style.display = 'block';
    }
    wrapper.style.minWidth = 'auto';
    wrapper.style.width = 'auto';

    // eslint-disable-next-line lion/no-forced-layout-reads
    const { width } = wrapper.getBoundingClientRect();

    if (isHidden && dialog) {
      dialog.style.display = prevDialogDisplay;
      dialog.style.position = prevDialogPosition;
      dialog.style.visibility = prevDialogVisibility;
    }
    wrapper.style.minWidth = prevWrapperMinWidth;
    wrapper.style.width = prevWrapperWidth;

    return width;
  }

  /**
   * Helper to normalize `inheritsReferenceWidth` config into a structured object.
   * @protected
   * @returns {{ mode: 'max' | 'full' | 'min' | 'none', source?: 'reference' | 'content', widthOffset: number }}
   */
  _getNormalizedReferenceWidthConfig() {
    const raw = this.config?.inheritsReferenceWidth;
    if (!raw || raw === 'none') {
      return { mode: 'none', widthOffset: 0 };
    }
    if (typeof raw === 'string') {
      return { mode: raw, widthOffset: 0 };
    }
    if (typeof raw === 'object') {
      return /** @type {{ mode: 'max' | 'full' | 'min' | 'none', source?: 'reference' | 'content', widthOffset: number }} */ ({
        mode: raw.mode || 'full',
        source: raw.source,
        widthOffset: raw.widthOffset ?? raw.offset ?? 0,
      });
    }
    return { mode: 'none', widthOffset: 0 };
  }

  /**
   * @param {{ phase?: OverlayPhase }} [options]
   * @protected
   */
  _handleInheritsReferenceWidth(options = {}) {
    const { phase } = options;
    const norm = this._getNormalizedReferenceWidthConfig();

    if (phase === 'teardown' || norm.mode === 'none' || this.placementMode === 'global') {
      this.__referenceWidthResizeObserver?.disconnect();
      this.__referenceWidthResizeObserver = undefined;
      this.__observedSourceNode = undefined;
      this.__appliedReferenceWidth = undefined;
      this.__observedTargetNode = undefined;
      if (this.__referenceWidthAnimationFrame !== undefined) {
        cancelAnimationFrame(this.__referenceWidthAnimationFrame);
        this.__referenceWidthAnimationFrame = undefined;
      }
      return;
    }

    const sourceNode = norm.source === 'content' ? this.contentWrapperNode : this._referenceNode;
    const targetNode =
      norm.source === 'content' ? this._referenceNode || this.invokerNode : this.contentWrapperNode;

    if (!sourceNode || !targetNode) {
      this.__referenceWidthResizeObserver?.disconnect();
      this.__referenceWidthResizeObserver = undefined;
      this.__observedSourceNode = undefined;
      this.__appliedReferenceWidth = undefined;
      this.__observedTargetNode = undefined;
      if (this.__referenceWidthAnimationFrame !== undefined) {
        cancelAnimationFrame(this.__referenceWidthAnimationFrame);
        this.__referenceWidthAnimationFrame = undefined;
      }
      return;
    }

    /**
     * Maps the configured mode onto the matching CSS property of `node`.
     * @param {HTMLElement} node
     * @param {string} widthValue
     */
    const applyWidth = (node, widthValue) => {
      const { style } = node;
      switch (norm.mode) {
        case 'max':
          style.maxWidth = widthValue;
          break;
        case 'full':
          style.width = widthValue;
          break;
        case 'min':
          style.minWidth = widthValue;
          style.width = 'auto';
          break;
        /* no default */
      }
    };

    /**
     * @param {number} width
     */
    const updateWidth = width => {
      if (width <= 0) return;
      const finalWidth = `${width + norm.widthOffset}px`;
      applyWidth(targetNode, finalWidth);
      this.__appliedReferenceWidth = width + norm.widthOffset;
      /**
       * When the content is the source, the wrapper it was measured on has to be sized along with
       * the reference node, otherwise the dropdown drifts away from its invoker by `widthOffset`
       * (28px for select-rich). A min-width is used here: the resolved width is derived from the
       * wrapper itself, so it can only be a lower bound, and it keeps the rendered box identical
       * to an auto-width wrapper grown to the invoker width.
       */
      if (norm.source === 'content' && norm.mode !== 'max' && sourceNode !== targetNode) {
        sourceNode.style.minWidth = finalWidth;
        sourceNode.style.width = 'auto';
      }
    };

    const getSourceWidth = () => {
      if (norm.source === 'content') {
        return this._measureContentWrapperWidth();
      }
      return sourceNode.getBoundingClientRect().width;
    };

    updateWidth(getSourceWidth());

    /**
     * For a content source the wrapper is sized by us, so the observed node is the (untouched)
     * content node: a resize of the styled wrapper would only ever report our own write back.
     */
    const observedNode = norm.source === 'content' ? this.contentNode || sourceNode : sourceNode;

    if (
      !this.__referenceWidthResizeObserver ||
      this.__observedSourceNode !== observedNode ||
      this.__observedTargetNode !== targetNode
    ) {
      this.__referenceWidthResizeObserver?.disconnect();
      this.__observedSourceNode = observedNode;
      this.__observedTargetNode = targetNode;
      this.__referenceWidthResizeObserver = new ResizeObserver(([entry]) => {
        const borderBox = Array.isArray(entry.borderBoxSize)
          ? entry.borderBoxSize[0]
          : entry.borderBoxSize;
        const width = borderBox?.inlineSize ?? entry.contentRect.width;
        if (norm.source === 'content') {
          // The content fills the wrapper we size, so a resize that matches the width we applied
          // is our own write and not a change of the content itself. The observed node is the
          // (untouched) content node, so its reported box is the measurement — no re-read needed,
          // and re-reading the wrapper would force a layout for no added information.
          if (
            this.__appliedReferenceWidth !== undefined &&
            Math.abs(width - this.__appliedReferenceWidth) < 0.5
          ) {
            return;
          }
        }
        if (width <= 0) {
          return;
        }
        if (this.__referenceWidthAnimationFrame !== undefined) {
          cancelAnimationFrame(this.__referenceWidthAnimationFrame);
        }
        this.__referenceWidthAnimationFrame = requestAnimationFrame(() => {
          this.__referenceWidthAnimationFrame = undefined;
          updateWidth(width);
        });
      });
      this.__referenceWidthResizeObserver.observe(sourceNode);
    }
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handleHidesOnOutsideClick({ phase }) {
    const addOrRemoveListener = phase === 'show' ? 'addEventListener' : 'removeEventListener';

    if (phase === 'show') {
      /**
       * We listen to click (more specifically mouseup and mousedown) events
       * in their capture phase (see our tests about 3rd parties stopping event propagation).
       * We define an outside click as follows:
       * - both mousedown and mouseup occur outside of content or invoker
       *
       * This means we have the following flow:
       * [1]. (optional) mousedown is triggered on content/invoker
       * [2]. mouseup is triggered on document (logic will be scheduled to step 4)
       * [3]. (optional) mouseup is triggered on content/invoker
       * [4]. mouseup logic is executed on document (its logic is inside a timeout and is thus
       * executed after 3)
       * [5]. Reset all helper variables that were considered in step [4]
       *
       */

      /** @type {boolean} */
      let wasMouseDownInside = false;
      /** @type {boolean} */
      let wasMouseUpInside = false;

      /** @type {EventListenerOrEventListenerObject} */
      this.__onInsideMouseDown = () => {
        // [1]. was mousedown inside content or invoker
        wasMouseDownInside = true;
      };

      this.__onInsideMouseUp = () => {
        // [3]. was mouseup inside content or invoker
        wasMouseUpInside = true;
      };

      /** @type {EventListenerOrEventListenerObject} */
      this.__onDocumentMouseUp = () => {
        // [2]. The captured mouseup goes from top of the document to bottom. We add a timeout,
        // so that [3] can be executed before [4]
        setTimeout(() => {
          // [4]. Keep open if step 1 (mousedown) or 3 (mouseup) was inside
          if (!wasMouseDownInside && !wasMouseUpInside) {
            this.hide();
          }
          // [5]. Reset...
          wasMouseDownInside = false;
          wasMouseUpInside = false;
        });
      };

      /** @type {EventListenerOrEventListenerObject} */
      this.__onWindowBlur = () => {
        // When the current window loses the focus (clicking outside iframe) the overlay gets hidden
        setTimeout(() => {
          this.hide();
        });
      };
    }

    this.contentWrapperNode[addOrRemoveListener](
      'mousedown',
      /** @type {EventListenerOrEventListenerObject} */
      // @ts-ignore [ts7-2565] TS7 checks definite assignment on this inferred field; handler created inside a branch but read outside it: create the handlers unconditionally, moving the was*Inside locals with them
      this.__onInsideMouseDown,
      true,
    );
    this.contentWrapperNode[addOrRemoveListener](
      'mouseup',
      /** @type {EventListenerOrEventListenerObject} */
      (this.__onInsideMouseUp),
      true,
    );
    if (this.invokerNode) {
      // An invoker click (usually resulting in toggle) should be left to a different part of
      // the code
      this.invokerNode[addOrRemoveListener](
        'mousedown',
        /** @type {EventListenerOrEventListenerObject} */
        // @ts-ignore [ts7-2565] TS7 checks definite assignment on this inferred field; handler created inside a branch but read outside it: create the handlers unconditionally, moving the was*Inside locals with them
        this.__onInsideMouseDown,
        true,
      );
      this.invokerNode[addOrRemoveListener](
        'mouseup',
        /** @type {EventListenerOrEventListenerObject} */
        (this.__onInsideMouseUp),
        true,
      );
    }
    document.documentElement[addOrRemoveListener](
      'mouseup',
      /** @type {EventListenerOrEventListenerObject} */
      // @ts-ignore [ts7-2565] TS7 checks definite assignment on this inferred field; handler created inside a branch but read outside it: create the handlers unconditionally, moving the was*Inside locals with them
      this.__onDocumentMouseUp,
      true,
    );
    window[addOrRemoveListener](
      'blur',
      /** @type {EventListenerOrEventListenerObject} */
      // @ts-ignore [ts7-2565] TS7 checks definite assignment on this inferred field; handler created inside a branch but read outside it: create the handlers unconditionally, moving the was*Inside locals with them
      this.__onWindowBlur,
    );
  }

  /**
   * @param {{ phase: OverlayPhase }} config
   * @protected
   */
  _handleAccessibility({ phase }) {
    if (phase === 'init' || phase === 'teardown') {
      this.__setupTeardownAccessibility({ phase });
    }
    if (phase === 'teardown') return;

    const isModal = this.trapsKeyboardFocus;
    if (this.invokerNode && !this.isTooltip && !isModal) {
      this.invokerNode.setAttribute('aria-expanded', `${phase === 'show'}`);
    }
  }

  teardown() {
    if (!this.__hasSetup) return;
    this.__handleOverlayStyles({ phase: 'teardown' });
    if (this.isShown) {
      this._keepBodySize({ phase: 'teardown' });
    }
    this._handleFeatures({ phase: 'teardown' });
    if (this.#isRegisteredOnManager()) {
      this.manager.remove(this);
    }

    this.contentNode?.removeEventListener('click', this.#hideOnCloseButtonClick);

    // if (this.config._shouldTeardownDomStructure) {
    this.__rearrangeNodesCleanup?.();
    this.__rearrangeNodesCleanup = undefined;
    // }
    this.__teardownVisibility();

    // When we created the contentWrapperNode/wrapping <dialog> ourselves, restore the
    // original dom structure and drop the (now detached) references, so that a
    // subsequent setup recreates them and `contentWrapperNode`/`content` no longer
    // expose stale nodes.
    if (this.contentWrapperNode !== this.contentNode) {
      this.contentWrapperNode?.removeAttribute('style');
      this.contentWrapperNode?.removeAttribute('class');
      this.__contentWrapperNode = undefined;
      this.__wrappingDialogNode = undefined;
    }

    this.__hasSetup = false;
  }

  /** @private */
  async __createPopperInstance() {
    if (this._popper) {
      this._popper.destroy();
      this._popper = undefined;
    }

    if (OverlayController.popperModule !== undefined) {
      const { createPopper } = await OverlayController.popperModule;
      this._popper = createPopper(
        /** @type {HTMLElement} */ (this._referenceNode),
        this.contentWrapperNode,
        {
          ...this.config?.popperConfig,
        },
      );
    }
  }

  _hasDisabledInvoker() {
    if (this.invokerNode) {
      return (
        /** @type {HTMLElement & { disabled: boolean }} */ (this.invokerNode).disabled ||
        this.invokerNode.getAttribute('aria-disabled') === 'true'
      );
    }
    return false;
  }
}
