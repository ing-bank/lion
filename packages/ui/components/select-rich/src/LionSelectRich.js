import { LionListbox } from '@lion/ui/listbox.js';
import { css, html } from 'lit';
import { SlotMixin, browserDetection } from '@lion/ui/core.js';
import { OverlayMixin, withDropdownConfig } from '@lion/ui/overlays.js';
import { ScopedElementsMixin } from '../../core/src/ScopedElementsMixin.js';
import { LionSelectInvoker } from './LionSelectInvoker.js';

/**
 * @typedef {import('../../listbox/src/LionOptions.js').LionOptions} LionOptions
 * @typedef {import('../../listbox/src/LionOption.js').LionOption} LionOption
 * @typedef {import('../../form-core/types/registration/FormRegisteringMixinTypes.js').FormRegisteringHost} FormRegisteringHost
 * @typedef {import('../../form-core/types/FormControlMixinTypes.js').FormControlHost} FormControlHost
 * @typedef {import('../../core/types/SlotMixinTypes.js').SlotsMap} SlotsMap
 */

function detectInteractionMode() {
  if (browserDetection.isMac) {
    return 'mac';
  }
  return 'windows/linux';
}

/**
 * LionSelectRich: wraps the <lion-listbox> element
 *
 * @customElement lion-field-with-select
 */
export class LionSelectRich extends SlotMixin(ScopedElementsMixin(OverlayMixin(LionListbox))) {
  static get styles() {
    return [
      ...(super.styles || []),
      css`
        :host([single-option]) ::slotted([slot='input']) {
          display: none;
        }
      `,
    ];
  }

  static get scopedElements() {
    return {
      // @ts-ignore [ts7-2855] TS7 rejects field access via super (the parent declares this as a field). Dot form kept deliberately: bracket access is exempt from property mangling (terser keep_quoted), which could split this property into two names. Upstream fix: declare an accessor in the parent type
      ...super.scopedElements,
      'lion-select-invoker': LionSelectInvoker,
    };
  }

  /** @type {any} */
  static get properties() {
    return {
      navigateWithinInvoker: {
        type: Boolean,
        attribute: 'navigate-within-invoker',
      },
      interactionMode: {
        type: String,
        attribute: 'interaction-mode',
      },
      singleOption: {
        type: Boolean,
        reflect: true,
        attribute: 'single-option',
      },
    };
  }

  /**
   * @enhance FormControlMixin
   * @protected
   */
  // eslint-disable-next-line class-methods-use-this
  _inputGroupInputTemplate() {
    return html`
      <div class="input-group__input">
        <slot name="invoker"></slot>
        <div id="overlay-content-node-wrapper">
          <slot name="input"></slot>
          <slot id="options-outlet"></slot>
        </div>
      </div>
    `;
  }

  /** @type {SlotsMap} */
  get slots() {
    return {
      ...super.slots,
      invoker: () => html`<lion-select-invoker></lion-select-invoker>`,
    };
  }

  /**
   * @protected
   * @type {LionSelectInvoker}
   */
  get _invokerNode() {
    return /** @type {LionSelectInvoker} */ (
      Array.from(this.children).find(child => child.slot === 'invoker')
    );
  }

  /**
   * Must remain public: narrowing the public Listbox member causes TS2415.
   * Unlike Listbox, this override was protected in Lion 0.21.1.
   * @configure FocusMixin
   */
  get _focusableNode() {
    return this._invokerNode;
  }

  get config() {
    return super.config;
  }

  set config(value) {
    if ((!this.singleOption && value?.isActivated === false) || this.singleOption) {
      this.opened = false;
    }
    super.config = value;
    this.__syncOverlayActivation();
  }

  /**
   * @configure ListboxMixin
   * @protected
   */
  get _scrollTargetNode() {
    // TODO: should this be defined here or in extension layer?
    return /** @type {HTMLElement} */ (
      /** @type {HTMLElement & {_scrollTargetNode?: HTMLElement}} */ (this._overlayContentNode)
        ._scrollTargetNode || this._overlayContentNode
    );
  }

  /**
   * @configure ListboxMixin
   * @param {HTMLElement} el
   * @param {HTMLElement} [scrollTargetEl]
   * @protected
   */
  _scrollIntoView(el, scrollTargetEl) {
    if (this.opened) {
      super._scrollIntoView(el, scrollTargetEl);
    }
  }

  /** @protected */
  _arrowWidth;

  constructor() {
    super();

    /**
     * When invoker has focus, up and down arrow keys changes active state of listbox,
     * without opening overlay.
     * @type {Boolean}
     */
    this.navigateWithinInvoker = false;
    /**
     * Aligns behavior for 'selectionFollowFocus' and 'navigateWithinInvoker' with
     * platform. When 'auto' (default), platform is automatically detected
     * @type {'windows/linux'|'mac'|'auto'}
     */
    this.interactionMode = 'auto';

    this.singleOption = false;
    this._arrowWidth = 28;

    /** @private */
    this.__onKeyUp = this.__onKeyUp.bind(this);
    /** @private */
    this.__invokerOnBlur = this.__invokerOnBlur.bind(this);
    /** @private */
    this.__overlayOnHide = this.__overlayOnHide.bind(this);
    /** @private */
    this.__overlayOnShow = this.__overlayOnShow.bind(this);
    /** @private */
    this.__invokerOnClick = this.__invokerOnClick.bind(this);
    /** @private */
    this.__overlayBeforeShow = this.__overlayBeforeShow.bind(this);
    /** @protected */
    this._listboxOnClick = this._listboxOnClick.bind(this);
  }

  connectedCallback() {
    super.connectedCallback();
    this.registrationComplete.then(() => {
      this._invokerNode.selectedElement =
        this.formElements[/**  @type {number} */ (this.checkedIndex)];
    });

    this._invokerNode.hostElement = this;

    this.__setupInvokerNode();
    this.__toggleInvokerDisabled();
    this.addEventListener('keyup', this.__onKeyUp);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.__teardownInvokerNode();
    this.removeEventListener('keyup', this.__onKeyUp);
  }

  /**
   * @param {string} [name]
   * @param {unknown} [oldValue]
   * @param {import('lit').PropertyDeclaration} [options]
   * @returns {void}
   */
  requestUpdate(name, oldValue, options) {
    super.requestUpdate(name, oldValue, options);
    if (name === 'interactionMode') {
      if (this.interactionMode === 'auto') {
        this.interactionMode = detectInteractionMode();
      } else {
        this.selectionFollowsFocus = Boolean(this.interactionMode === 'windows/linux');
        this.navigateWithinInvoker = Boolean(this.interactionMode === 'windows/linux');
      }
    }

    if (name === 'disabled' || name === 'readOnly') {
      this.__toggleInvokerDisabled();
    }
  }

  /**
   * @param {import('lit').PropertyValues } changedProperties
   */
  updated(changedProperties) {
    super.updated(changedProperties);

    if (changedProperties.has('disabled')) {
      if (this.disabled) {
        this._invokerNode.makeRequestToBeDisabled();
      } else {
        this._invokerNode.retractRequestToBeDisabled();
      }
    }

    if (changedProperties.has('singleOption')) {
      if (this.singleOption) {
        this._invokerNode.removeAttribute('role');
        this._invokerNode.removeAttribute('aria-haspopup');
        this._invokerNode.removeAttribute('aria-expanded');
      } else {
        this._invokerNode.setAttribute('role', 'button');
        this._invokerNode.setAttribute('aria-haspopup', 'listbox');
        this._invokerNode.setAttribute('aria-expanded', `${this.opened}`);
      }
      this.__syncOverlayActivation();
    }

    if (this._inputNode && this._invokerNode) {
      if (changedProperties.has('_ariaLabelledNodes')) {
        this._invokerNode.setAttribute(
          'aria-labelledby',
          `${this._inputNode.getAttribute('aria-labelledby')} ${this._invokerNode.id}`,
        );
      }

      if (changedProperties.has('_ariaDescribedNodes')) {
        this._invokerNode.setAttribute(
          'aria-describedby',
          /** @type {string} */ (this._inputNode.getAttribute('aria-describedby')),
        );
      }

      if (changedProperties.has('showsFeedbackFor')) {
        // The ValidateMixin sets aria-invalid on the inputNode, but in this component we also need it on the invoker
        this._invokerNode.setAttribute('aria-invalid', `${this._hasFeedbackVisibleFor('error')}`);
      }
    }

    if (changedProperties.has('modelValue')) {
      this.__syncInvokerElement();
    }
  }

  /**
   * @enhance FprmRegistrarMixin make sure children have specific default states when added
   * @param {LionOption & FormControlHost} child
   * @param {Number} indexToInsertAt
   */
  addFormElement(child, indexToInsertAt) {
    super.addFormElement(child, indexToInsertAt);
    // the first elements checked by default
    if (
      !this.hasNoDefaultSelected &&
      !this.__hasInitialSelectedFormElement &&
      (!child.disabled || this.disabled)
    ) {
      /* eslint-disable no-param-reassign */
      child.active = true;
      child.checked = true;
      /* eslint-enable no-param-reassign */
      this.__hasInitialSelectedFormElement = true;
    }
    this._alignInvokerWidth();

    this._onFormElementsChanged();
  }

  /**
   * @enhance FormRegistrarMixin
   * @param {FormRegisteringHost} child the child element (field)
   */
  removeFormElement(child) {
    super.removeFormElement(child);
    this._alignInvokerWidth();
    this._onFormElementsChanged();
  }

  /**
   * In the select disabled options are still going to a possible value for example
   * when prefilling or programmatically setting it.
   * @override ChoiceGroupMixin
   * @protected
   */
  _getCheckedElements() {
    return this.formElements.filter(el => el.checked);
  }

  /** @protected */
  _onFormElementsChanged() {
    super._onFormElementsChanged();
    this.singleOption = this.formElements.length === 1 && !this.hasNoDefaultSelected;
    this._invokerNode.singleOption = this.singleOption;
  }

  /** @private */
  __initInteractionStates() {
    this.initInteractionState();
  }

  /** @private */
  __toggleInvokerDisabled() {
    if (this._invokerNode) {
      this._invokerNode.disabled = this.disabled;
      this._invokerNode.readOnly = this.readOnly;
    }
  }

  /** @private */
  __syncInvokerElement() {
    // sync to invoker
    if (this._invokerNode) {
      this._invokerNode.selectedElement =
        this.formElements[/**  @type {number} */ (this.checkedIndex)];
      /**
       * Manually update this, as the node reference may be the same, but the modelValue might not.
       * This would mean that it won't pass the LitElement dirty check.
       * hasChanged in selectedElement won't work, since the oldValue and the newValue's modelValues will be the same,
       * as they are referenced through the same node reference.
       */
      this._invokerNode.requestUpdate('selectedElement');
    }
  }

  /** @private */
  __setupInvokerNode() {
    this._invokerNode.id = `invoker-${this._inputId}`;
    this._invokerNode.setAttribute('aria-haspopup', 'listbox');

    this.__setupInvokerNodeEventListener();
  }

  /** @private */
  __invokerOnClick() {
    if (!this.disabled && !this.readOnly && !this.singleOption && !this.__blockListShow) {
      this._overlayCtrl.toggle();
    }
  }

  /** @private */
  __invokerOnBlur() {
    this.dispatchEvent(new Event('blur'));
  }

  /** @private */
  __setupInvokerNodeEventListener() {
    this._invokerNode.addEventListener('click', this.__invokerOnClick);

    this._invokerNode.addEventListener('blur', this.__invokerOnBlur);
  }

  /** @private */
  __teardownInvokerNode() {
    this._invokerNode.removeEventListener('click', this.__invokerOnClick);
    this._invokerNode.removeEventListener('blur', this.__invokerOnBlur);
  }

  /**
   * @configure OverlayMixin
   * @protected
   */
  // eslint-disable-next-line class-methods-use-this
  _defineOverlayConfig() {
    return {
      ...withDropdownConfig(),
      isActivated: !this.singleOption,
      // Needs more advanced behavior (see `__invokerOnClick`)
      visibilityTriggerFunction: undefined,
    };
  }

  /** @private */
  __syncOverlayActivation() {
    const isActivated = !this.singleOption && this.config?.isActivated !== false;
    if (!this._overlayCtrl || this._overlayCtrl.config.isActivated === isActivated) return;

    this._overlayCtrl.updateConfig({ isActivated });
    if (isActivated) {
      this._alignInvokerWidth();
    }
  }

  /**
   * With no selected element, we should override the inheritsReferenceWidth in most cases.
   * By default, we will set it to 'min', and then set it back to what it was initially when
   * something is selected.
   * As a subclasser you can override this behavior.
   * @protected
   */
  _noDefaultSelectedInheritsWidth() {
    if (this.checkedIndex === -1) {
      this._overlayCtrl.updateConfig({ inheritsReferenceWidth: 'min' });
    } else {
      this._overlayCtrl.updateConfig({
        inheritsReferenceWidth: this._initialInheritsReferenceWidth,
      });
    }
  }

  /** @private */
  __overlayBeforeShow() {
    if (this.hasNoDefaultSelected) {
      this._noDefaultSelectedInheritsWidth();
    }

    // When `trapsKeyboardFocus:true` is configured in our overlay, we need to make sure
    // that our element with [role=listbox] gets focus. The `containFocus` util will look
    // for an element with [autofocus] (otherwise it sets focus to `contentNode` (the 'root' of the overlay))
    this._listboxNode.setAttribute('autofocus', '');
  }

  /** @private */
  __overlayOnShow() {
    if (this.checkedIndex != null) {
      this.activeIndex = /**  @type {number} */ (this.checkedIndex);
    }
    this._listboxNode.focus();
  }

  /** @private */
  __overlayOnHide() {
    this._invokerNode.focus();
    this._listboxNode.removeAttribute('autofocus');
  }

  /**
   * @enhance OverlayMixin
   * @protected
   */
  _setupOverlayCtrl() {
    super._setupOverlayCtrl();
    this._initialInheritsReferenceWidth = this._overlayCtrl.inheritsReferenceWidth;
    this._alignInvokerWidth();

    this._overlayCtrl.addEventListener('before-show', this.__overlayBeforeShow);
    this._overlayCtrl.addEventListener('show', this.__overlayOnShow);

    this._overlayCtrl.addEventListener('hide', this.__overlayOnHide);
    this.__syncOverlayActivation();
  }

  /**
   * @enhance OverlayMixin
   * @protected
   */
  _teardownOverlayCtrl() {
    super._teardownOverlayCtrl();

    if (!this._overlayCtrl) {
      return;
    }

    this._overlayCtrl.removeEventListener('show', this.__overlayOnShow);
    this._overlayCtrl.removeEventListener('before-show', this.__overlayBeforeShow);
    this._overlayCtrl.removeEventListener('hide', this.__overlayOnHide);
  }

  /**
   * Align invoker width with content width
   * Make sure display is not set to "none" while calculating the content width
   * @protected
   */
  async _alignInvokerWidth() {
    await this.updateComplete;

    if (!this._overlayCtrl?.content || !this._overlayCtrl.contentWrapperNode) {
      return;
    }

    const initContentDisplay = this._overlayCtrl.content.style.display;
    const initContentMinWidth = this._overlayCtrl.contentWrapperNode.style.minWidth;
    const initContentWidth = this._overlayCtrl.contentWrapperNode.style.width;
    this._overlayCtrl.content.style.display = '';
    this._overlayCtrl.contentWrapperNode.style.minWidth = 'auto';
    this._overlayCtrl.contentWrapperNode.style.width = 'auto';
    const contentWidth = this._overlayCtrl.contentWrapperNode.getBoundingClientRect().width;
    /**
     * TODO when inside an overlay the current solution doesn't work.
     * Since that dialog is still hidden, open and close the select-rich
     * doesn't have any effect so the contentWidth returns 0
     */
    if (contentWidth > 0) {
      this._invokerNode.style.width = `${contentWidth + this._arrowWidth}px`;
    }
    this._overlayCtrl.content.style.display = initContentDisplay;
    this._overlayCtrl.contentWrapperNode.style.minWidth = initContentMinWidth;
    this._overlayCtrl.contentWrapperNode.style.width = initContentWidth;
  }

  /**
   * @configure FormControlMixin
   * @protected
   */
  _onLabelClick() {
    this._invokerNode.focus();
  }

  /**
   * @configure OverlayMixin
   * @protected
   */
  get _overlayInvokerNode() {
    return this._invokerNode;
  }

  /**
   * @configure OverlayMixin
   * @protected
   */
  get _overlayContentNode() {
    return this._listboxNode;
  }

  /**
   * Like a native select, navigating within the invoker skips disabled options: they can't be
   * checked, so landing on one would clear the selection. When no checkable option follows, the
   * current index is returned, which keeps the current selection.
   * @param {1|-1} direction
   * @returns {number}
   */
  __getCheckableOption(direction) {
    const start = /** @type {number} */ (this.checkedIndex);
    let index = start;
    // Bounded by the number of options, so a (rotating) list of disabled options always ends
    for (let tries = 0; tries < this.formElements.length; tries += 1) {
      const next =
        direction === 1 ? this._getNextEnabledOption(index) : this._getPreviousEnabledOption(index);
      if (next === index || next === start) {
        break;
      }
      if (!this.formElements[next].disabled) {
        return next;
      }
      index = next;
    }
    return start;
  }

  /**
   * @param {KeyboardEvent} ev
   * @protected
   */
  // TODO: rename to #invokerOnKeyUp() (and move event listener to the invoker) in v1
  __onKeyUp(ev) {
    if (this.disabled || this.readOnly || this.singleOption) {
      return;
    }

    // @ts-ignore [ts7-2565] TS7 checks definite assignment on this inferred field; Lit reactive property: read through a typed local instead (e.g. const next = this.x ?? DEFAULT) - a class field would shadow the accessor Lit creates from static properties
    if (this.opened) {
      return;
    }

    this._isHandlingUserInput = true;
    setTimeout(() => {
      // Since we can't control when subclasses are done handling keyboard input, we
      // schedule a timeout to reset _isHandlingUserInput
      this._isHandlingUserInput = false;
    });

    const { key } = ev;
    switch (key) {
      case 'ArrowUp':
        ev.preventDefault();

        if (this.navigateWithinInvoker) {
          this.setCheckedIndex(this.__getCheckableOption(-1));
        } else {
          this.opened = true;
        }
        break;
      case 'ArrowDown':
        ev.preventDefault();
        if (this.navigateWithinInvoker) {
          this.setCheckedIndex(this.__getCheckableOption(1));
        } else {
          this.opened = true;
        }
        break;
      case 'ArrowLeft':
        ev.preventDefault();
        if (this.navigateWithinInvoker) {
          this.setCheckedIndex(this.__getCheckableOption(-1));
        }
        break;
      case 'ArrowRight':
        ev.preventDefault();
        if (this.navigateWithinInvoker) {
          this.setCheckedIndex(this.__getCheckableOption(1));
        }
        break;
      default:
        if (!this._noTypeAhead) {
          this._handleTypeAhead(ev, { setAsChecked: true });
        }
    }
  }

  /**
   * @desc
   * Handle various keyboard controls; UP/DOWN will shift focus; SPACE selects
   * an item.
   *
   * @param {KeyboardEvent} ev - the keydown event object
   * @protected
   */
  _listboxOnKeyDown(ev) {
    super._listboxOnKeyDown(ev);

    if (this.disabled) {
      return;
    }
    const { key } = ev;

    switch (key) {
      case 'Tab':
        // Tab can only be caught in keydown
        if (this._overlayCtrl.config.trapsKeyboardFocus === true) {
          return;
        }
        this.opened = false;
        break;
      case 'Escape':
        this.opened = false;
        this.__blockListShowDuringTransition();
        break;
      case 'Enter':
      case ' ':
        this.opened = false;
        this.__blockListShowDuringTransition();
        break;
      /* no default */
    }
  }

  /** @protected */
  _listboxOnClick() {
    this.opened = false;
  }

  /** @protected */
  _setupListboxNode() {
    super._setupListboxNode();
    this._listboxNode.addEventListener('click', this._listboxOnClick);
  }

  /** @protected */
  _teardownListboxNode() {
    super._teardownListboxNode();
    if (this._listboxNode) {
      this._listboxNode.removeEventListener('click', this._listboxOnClick);
    }
  }

  /**
   * Normally, when textbox gets focus or a char is typed, it opens listbox.
   * In transition phases (like clicking option) we prevent this.
   * @private
   */
  __blockListShowDuringTransition() {
    this.__blockListShow = true;
    // We need this timeout to make sure click handler triggered by keyup (space/enter) of
    // button has been executed.
    // TODO: alternative would be to let the 'checking' party 'release' this boolean
    // Or: call 'stopPropagation' on keyup of keys that have been handled in keydown
    setTimeout(() => {
      this.__blockListShow = false;
    }, 200);
  }
}
