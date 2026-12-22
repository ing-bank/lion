import { mimicUserChangingDropdown } from '@lion/ui/input-tel-dropdown-test-helpers.js';
import {
  runInputTelDropdownSuite,
  runInputTelDropdownParenthesesSuite,
} from '@lion/ui/test-suites/input-tel-dropdown.js';
import { LionInputTelDropdown } from '@lion/ui/input-tel-dropdown.js';
import { aTimeout, defineCE, expect, fixture, fixtureSync, unsafeStatic } from '@open-wc/testing';
import { LionSelectRich } from '@lion/ui/select-rich.js';
import { repeat } from 'lit/directives/repeat.js';
import { LionOption } from '@lion/ui/listbox.js';
import { getLocalizeManager } from '@lion/ui/localize-no-side-effects.js';
import { ref } from 'lit/directives/ref.js';
import { html } from 'lit';
import { html as staticHtml } from 'lit/static-html.js';
import sinon from 'sinon';

import { mockPhoneUtilManager, restorePhoneUtilManager } from '@lion/ui/input-tel-test-helpers.js';
import { isActiveElement } from '../../core/test-helpers/isActiveElement.js';
import { ScopedElementsMixin } from '../../core/src/ScopedElementsMixin.js';
import '@lion/ui/define/lion-input-tel-dropdown.js';

/**
 * @typedef {import('../types/index.js').TemplateDataForDropdownInputTel} TemplateDataForDropdownInputTel
 * @typedef {HTMLSelectElement|HTMLElement & {modelValue:string}} DropdownElement
 * @typedef {import('../types/index.js').RegionMeta} RegionMeta
 * @typedef {import('lit').TemplateResult} TemplateResult
 */

class WithFormControlInputTelDropdown extends ScopedElementsMixin(LionInputTelDropdown) {
  /**
   * @configure ScopedElementsMixin
   */
  static scopedElements = {
    // @ts-ignore [ts7-2855] TS7 rejects field access via super (the parent declares this as a field). Dot form kept deliberately: bracket access is exempt from property mangling (terser keep_quoted), which could split this property into two names. Upstream fix: declare an accessor in the parent type
    ...super.scopedElements,
    'lion-select-rich': LionSelectRich,
    'lion-option': LionOption,
  };

  static templates = {
    ...(super.templates || {}),
    /**
     * @param {TemplateDataForDropdownInputTel} templateDataForDropdown
     */
    dropdown: templateDataForDropdown => {
      const { refs, data } = templateDataForDropdown;
      // TODO: once spread directive available, use it per ref (like ref(refs?.dropdown?.ref))
      return html`
        <lion-select-rich
          ${ref(refs?.dropdown?.ref)}
          label="${refs?.dropdown?.labels?.country}"
          label-sr-only
          @model-value-changed="${refs?.dropdown?.listeners['model-value-changed']}"
          style="${refs?.dropdown?.props?.style}"
        >
          ${repeat(
            data.regionMetaList,
            regionMeta => regionMeta.regionCode,
            regionMeta => html`
              <lion-option .choiceValue="${regionMeta.regionCode}"> </lion-option>
            `,
          )}
        </lion-select-rich>
      `;
    },
  };
}

runInputTelDropdownSuite();
runInputTelDropdownSuite({
  classes: { host: LionInputTelDropdown },
  hasParentheses: true,
});
runInputTelDropdownParenthesesSuite();

describe('LionInputTelDropdown localization', () => {
  it('renders with an older singleton that has no cache check', async () => {
    const manager = getLocalizeManager();
    const cacheCheck = sinon
      .stub(Object.getPrototypeOf(manager), '_areNamespacesInCache')
      .value(undefined);
    try {
      const el = /** @type {LionInputTelDropdown} */ (
        await fixture(
          html`<lion-input-tel-dropdown .allowedRegions=${['NL']}></lion-input-tel-dropdown>`,
        )
      );
      expect(el.hasUpdated).to.be.true;
      expect(el.shadowRoot).to.exist;
    } finally {
      cacheCheck.restore();
    }
  });

  it('renders without an extra microtask when its namespaces are cached', async () => {
    await fixture(html`<lion-input-tel-dropdown></lion-input-tel-dropdown>`);
    const el = /** @type {LionInputTelDropdown} */ (
      fixtureSync(html`<lion-input-tel-dropdown></lion-input-tel-dropdown>`)
    );

    await new Promise(resolve => {
      queueMicrotask(() => resolve(undefined));
    });
    expect(el.hasUpdated).to.be.true;
  });

  it('waits for its own new-locale namespace before rendering', async () => {
    const manager = getLocalizeManager();
    const originalLocale = manager.locale;
    /** @type {(value: object) => void} */
    let resolveFrench = () => {
      throw new Error('French namespace loader was not initialized');
    };
    const frenchLoading = new Promise(resolve => {
      resolveFrench = resolve;
    });
    class LocalizedTelDropdown extends LionInputTelDropdown {
      static get localizeNamespaces() {
        return [
          ...super.localizeNamespaces,
          {
            /** @param {string} locale */
            'tel-locale-regression': locale =>
              locale === 'fr-BE' ? frenchLoading : Promise.resolve({}),
          },
        ];
      }
    }
    const tag = unsafeStatic(defineCE(LocalizedTelDropdown));
    const el = /** @type {LocalizedTelDropdown} */ (
      await fixture(staticHtml`<${tag} .allowedRegions=${['NL']}></${tag}>`)
    );
    const spy = sinon.spy(LocalizedTelDropdown.templates, 'dropdown');

    try {
      manager.locale = 'fr-BE';
      el.label = 'Updated label';
      let updated = false;
      el.updateComplete.then(() => {
        updated = true;
      });
      await aTimeout(0);
      expect(updated).to.be.false;
      resolveFrench({});
      await el.updateComplete;
      expect(spy.lastCall.firstArg.data.regionMetaList[0].nameForLocale).to.equal('Pays-Bas');
    } finally {
      resolveFrench({});
      await el.updateComplete;
      spy.restore();
      manager.locale = originalLocale;
    }
  });

  it('updates while an unrelated namespace is still loading', async () => {
    const el = /** @type {LionInputTelDropdown} */ (
      await fixture(html`<lion-input-tel-dropdown></lion-input-tel-dropdown>`)
    );
    const manager = getLocalizeManager();
    /** @type {(value: object) => void} */
    let resolveLoading = () => {
      throw new Error('Namespace loader was not initialized');
    };
    const pending = new Promise(resolve => {
      resolveLoading = resolve;
    });
    const loading = manager.loadNamespace({ 'unrelated-tel-test': () => pending });

    try {
      el.label = 'Updated label';
      const updated = await Promise.race([
        el.updateComplete.then(() => true),
        aTimeout(1000).then(() => false),
      ]);
      expect(updated).to.be.true;
      expect(el.label).to.equal('Updated label');
    } finally {
      resolveLoading({});
      await loading;
      await el.updateComplete;
    }
  });
});

describe('WithFormControlInputTelDropdown', () => {
  // Runs it for LionSelectRich, which uses .modelValue/@model-value-changed instead of .value/@change
  runInputTelDropdownSuite({
    classes: { host: WithFormControlInputTelDropdown },
  });

  it("it doesn't set the country as modelValue, only as viewValue", async () => {
    const el = /** @type {LionInputTelDropdown} */ (
      await fixture(html`
        <lion-input-tel-dropdown .allowedRegions="${['NL']}"></lion-input-tel-dropdown>
      `)
    );

    // @ts-expect-error [allow-protected-in-tests]
    expect(el._inputNode.value).to.equal('+31');
    expect(el.modelValue).to.equal('');
  });

  it('focuses the textbox right after selection if selected via opened dropdown if interaction-mode is mac', async () => {
    class InputTelDropdownMac extends LionInputTelDropdown {
      static templates = {
        ...(super.templates || {}),
        /**
         * @param {TemplateDataForDropdownInputTel} templateDataForDropdown
         */
        dropdown: templateDataForDropdown => {
          const { refs, data } = templateDataForDropdown;
          // TODO: once spread directive available, use it per ref (like ref(refs?.dropdown?.ref))
          return html`
            <lion-select-rich
              ${ref(refs?.dropdown?.ref)}
              label="${refs?.dropdown?.labels?.country}"
              label-sr-only
              @model-value-changed="${refs?.dropdown?.listeners['model-value-changed']}"
              style="${refs?.dropdown?.props?.style}"
              interaction-mode="mac"
            >
              ${repeat(
                data.regionMetaList,
                regionMeta => regionMeta.regionCode,
                regionMeta => html`
                  <lion-option .choiceValue="${regionMeta.regionCode}"> </lion-option>
                `,
              )}
            </lion-select-rich>
          `;
        },
      };
    }
    customElements.define('input-tel-dropdown-mac', InputTelDropdownMac);
    const el = /** @type {LionInputTelDropdown} */ (
      await fixture(html`
        <input-tel-dropdown-mac
          .allowedRegions="${['NL', 'BE']}"
          .modelValue="${'+31612345678'}"
        ></input-tel-dropdown-mac>
      `)
    );
    const dropdownElement = el.refs.dropdown.value;
    // @ts-expect-error [allow-protected-in-tests]
    if (dropdownElement?._overlayCtrl) {
      // @ts-expect-error [allow-protected-in-tests]
      dropdownElement._overlayCtrl.show();
      mimicUserChangingDropdown(dropdownElement, 'BE');
      await el.updateComplete;
      await aTimeout(0);
      // @ts-expect-error [allow-protected-in-tests]
      expect(isActiveElement(el._inputNode)).to.be.true;
    }
  });

  it('does not focus the textbox right after selection if selected via opened dropdown if interaction-mode is windows/linux', async () => {
    class InputTelDropdownWindows extends LionInputTelDropdown {
      static templates = {
        ...(super.templates || {}),
        /**
         * @param {TemplateDataForDropdownInputTel} templateDataForDropdown
         */
        dropdown: templateDataForDropdown => {
          const { refs, data } = templateDataForDropdown;
          // TODO: once spread directive available, use it per ref (like ref(refs?.dropdown?.ref))
          return html`
            <lion-select-rich
              ${ref(refs?.dropdown?.ref)}
              label="${refs?.dropdown?.labels?.country}"
              label-sr-only
              @model-value-changed="${refs?.dropdown?.listeners['model-value-changed']}"
              style="${refs?.dropdown?.props?.style}"
              interaction-mode="windows/linux"
            >
              ${repeat(
                data.regionMetaList,
                regionMeta => regionMeta.regionCode,
                regionMeta => html`
                  <lion-option .choiceValue="${regionMeta.regionCode}"> </lion-option>
                `,
              )}
            </lion-select-rich>
          `;
        },
      };
    }
    customElements.define('input-tel-dropdown-windows', InputTelDropdownWindows);
    const el = /** @type {LionInputTelDropdown} */ (
      await fixture(html`
        <input-tel-dropdown-windows
          .allowedRegions="${['NL', 'BE']}"
          .modelValue="${'+31612345678'}"
        ></input-tel-dropdown-windows>
      `)
    );
    const dropdownElement = el.refs.dropdown.value;
    // @ts-expect-error [allow-protected-in-tests]
    if (dropdownElement?._overlayCtrl) {
      // @ts-expect-error [allow-protected-in-tests]
      dropdownElement._overlayCtrl.show();
      mimicUserChangingDropdown(dropdownElement, 'BE');
      await el.updateComplete;
      await aTimeout(0);
      // @ts-expect-error [allow-protected-in-tests]
      expect(isActiveElement(el._inputNode)).to.be.false;
    }
  });

  describe('defaultValidators', () => {
    /** @type {(value:any) => void} */
    let resolveLoaded;
    beforeEach(() => {
      ({ resolveLoaded } = mockPhoneUtilManager());
    });

    afterEach(() => {
      restorePhoneUtilManager();
    });

    it('without interaction are not called', async () => {
      const el = /** @type {LionInputTelDropdown} */ (
        await fixture(html`
          <lion-input-tel-dropdown .allowedRegions="${['NL']}"></lion-input-tel-dropdown>
        `)
      );
      resolveLoaded(undefined);
      await aTimeout(0);
      expect(el.hasFeedbackFor).to.deep.equal([]);
    });

    it('with interaction are called', async () => {
      const el = /** @type {LionInputTelDropdown} */ (
        await fixture(html`
          <lion-input-tel-dropdown .allowedRegions="${['NL']}"></lion-input-tel-dropdown>
        `)
      );
      el.modelValue = '+31 6';

      resolveLoaded(undefined);
      await aTimeout(0);
      expect(el.hasFeedbackFor).to.deep.equal(['error']);
    });
  });
});
