import { MaxNumber, MinMaxNumber, MinNumber, Required } from '@lion/ui/form-core.js';
import { mimicUserChangingDropdown } from '@lion/ui/input-amount-dropdown-test-helpers.js';
import { LionInputAmountDropdown } from '@lion/ui/input-amount-dropdown.js';
import { LionOption } from '@lion/ui/listbox.js';
import { getLocalizeManager } from '@lion/ui/localize-no-side-effects.js';
import { localizeTearDown } from '@lion/ui/localize-test-helpers.js';
import { LionSelectRich } from '@lion/ui/select-rich.js';
import { runInputAmountDropdownSuite } from '@lion/ui/test-suites/input-amount-dropdown.js';
import { aTimeout, expect, fixture } from '@open-wc/testing';
import { html } from 'lit';
import { ref } from 'lit/directives/ref.js';
import { repeat } from 'lit/directives/repeat.js';

import '@lion/ui/define/lion-input-amount-dropdown.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { ScopedElementsMixin } from '../../core/src/ScopedElementsMixin.js';
import { isActiveElement } from '../../core/test-helpers/isActiveElement.js';
import { localizeNamespaceLoader } from '../src/localizeNamespaceLoader.js';

/**
 * @typedef {import('../types/index.js').TemplateDataForDropdownInputAmount} TemplateDataForDropdownInputAmount
 * @typedef {HTMLSelectElement|HTMLElement & {modelValue:string}} DropdownElement
 * @typedef {import('../types/index.js').RegionMeta} RegionMeta
 * @typedef {import('lit').TemplateResult} TemplateResult
 */

class WithFormControlInputAmountDropdown extends ScopedElementsMixin(LionInputAmountDropdown) {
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
     * @param {TemplateDataForDropdownInputAmount} templateDataForDropdown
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
          style="${ifDefined(refs?.dropdown?.props?.style)}"
        >
          ${repeat(
            data.regionMetaList,
            regionMeta => regionMeta.currencyCode,
            regionMeta => html`
              <lion-option .choiceValue="${regionMeta.currencyCode}"> </lion-option>
            `,
          )}
        </lion-select-rich>
      `;
    },
  };
}

runInputAmountDropdownSuite();

describe('WithFormControlInputAmountDropdown', () => {
  // Runs it for LionSelectRich, which uses .modelValue/@model-value-changed instead of .value/@change
  runInputAmountDropdownSuite({
    classes: { host: WithFormControlInputAmountDropdown },
  });

  it('focuses the textbox right after selection if selected via opened dropdown if interaction-mode is mac', async () => {
    class InputAmountDropdownMac extends LionInputAmountDropdown {
      static templates = {
        ...(super.templates || {}),
        /**
         * @param {TemplateDataForDropdownInputAmount} templateDataForDropdown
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
              style="${ifDefined(refs?.dropdown?.props?.style)}"
              interaction-mode="mac"
            >
              ${repeat(
                data.regionMetaList,
                regionMeta => regionMeta.currencyCode,
                regionMeta => html`
                  <lion-option .choiceValue="${regionMeta.currencyCode}"> </lion-option>
                `,
              )}
            </lion-select-rich>
          `;
        },
      };
    }
    customElements.define('input-amount-dropdown-mac', InputAmountDropdownMac);
    const el = /** @type {LionInputAmountDropdown} */ (
      await fixture(html`
        <input-amount-dropdown-mac
          .allowedCurrencies="${['GBP', 'EUR']}"
          .modelValue="{ currency: 'GBP', amount: '123' }"
        ></input-amount-dropdown-mac>
      `)
    );
    const dropdownElement = el.refs.dropdown.value;
    // @ts-expect-error [allow-protected-in-tests]
    if (dropdownElement?._overlayCtrl) {
      // @ts-expect-error [allow-protected-in-tests]
      dropdownElement._overlayCtrl.show();
      mimicUserChangingDropdown(dropdownElement, 'EUR');
      await el.updateComplete;
      await aTimeout(0);
      // @ts-expect-error [allow-protected-in-tests]
      expect(isActiveElement(el._inputNode)).to.be.true;
    }
  });

  it('does not focus the textbox right after selection if selected via opened dropdown if interaction-mode is windows/linux', async () => {
    class InputAmountDropdownWindows extends LionInputAmountDropdown {
      static templates = {
        ...(super.templates || {}),
        /**
         * @param {TemplateDataForDropdownInputAmount} templateDataForDropdown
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
              style="${ifDefined(refs?.dropdown?.props?.style)}"
              interaction-mode="windows/linux"
            >
              ${repeat(
                data.regionMetaList,
                regionMeta => regionMeta.currencyCode,
                regionMeta => html`
                  <lion-option .choiceValue="${regionMeta.currencyCode}"> </lion-option>
                `,
              )}
            </lion-select-rich>
          `;
        },
      };
    }
    customElements.define('input-amount-dropdown-windows', InputAmountDropdownWindows);
    const el = /** @type {LionInputAmountDropdown} */ (
      await fixture(html`
        <input-amount-dropdown-windows
          .allowedCurrencies="${['GBP', 'EUR']}"
          .modelValue="{ currency: 'GBP', amount: '123' }"
        ></input-amount-dropdown-windows>
      `)
    );
    const dropdownElement = el.refs.dropdown.value;
    // @ts-expect-error [allow-protected-in-tests]
    if (dropdownElement?._overlayCtrl) {
      // @ts-expect-error [allow-protected-in-tests]
      dropdownElement._overlayCtrl.show();
      mimicUserChangingDropdown(dropdownElement, 'EUR');
      await el.updateComplete;
      await aTimeout(0);
      // @ts-expect-error [allow-protected-in-tests]
      expect(isActiveElement(el._inputNode)).to.be.false;
    }
  });

  describe('defaultValidators', () => {
    it('without interaction are not called', async () => {
      const el = /** @type {LionInputAmountDropdown} */ (
        await fixture(html`
          <lion-input-amount-dropdown .allowedCurrencies="${['EUR']}"></lion-input-amount-dropdown>
        `)
      );
      await aTimeout(0);
      expect(el.hasFeedbackFor).to.deep.equal([]);
    });

    it('with interaction are called', async () => {
      const el = /** @type {LionInputAmountDropdown} */ (
        await fixture(html`
          <lion-input-amount-dropdown
            .allowedCurrencies="${['GBP', 'EUR']}"
          ></lion-input-amount-dropdown>
        `)
      );
      el.modelValue = { currency: 'EUR' };
      await aTimeout(0);
      el.modelValue = { currency: 'EUR', amount: '' };
      expect(el.hasFeedbackFor).to.deep.equal([]);
    });
  });

  [
    { validator: new MinNumber(10), amounts: [9, 10, 11], invalidAmounts: [9] },
    { validator: new MaxNumber(20), amounts: [21, 20, 19], invalidAmounts: [21] },
    {
      validator: new MinMaxNumber({ min: 10, max: 20 }),
      amounts: [9, 10, 15, 20, 21, 15],
      invalidAmounts: [9, 21],
    },
  ].forEach(({ validator, amounts, invalidAmounts }) => {
    it(`validates the amount with ${validator.constructor.name}`, async () => {
      const el = /** @type {LionInputAmountDropdown} */ (
        await fixture(html`
          <lion-input-amount-dropdown
            .allowedCurrencies="${['EUR']}"
            .validators="${[validator]}"
          ></lion-input-amount-dropdown>
        `)
      );

      for (const amount of amounts) {
        el.modelValue = { currency: 'EUR', amount };
        await el.updateComplete;
        await el.validate();
        expect(Boolean(el.validationStates.error[validator.constructor.name])).to.equal(
          invalidAmounts.includes(amount),
        );
      }
    });
  });

  it('includes error in showsFeedbackFor when required, empty, and touched & dirty', async () => {
    const el = /** @type {LionInputAmountDropdown} */ (
      await fixture(html`
        <lion-input-amount-dropdown
          .allowedCurrencies="${['GBP', 'EUR']}"
          .validators="${[new Required()]}"
        ></lion-input-amount-dropdown>
      `)
    );
    await el.updateComplete;
    el.touched = true;
    el.dirty = true;
    await el.updateComplete;
    await el.feedbackComplete;
    expect(el.hasFeedbackFor).to.include('error', 'hasFeedbackFor');
    expect(el.showsFeedbackFor).to.include('error', 'showsFeedbackFor');
  });
});

describe('locale support', () => {
  const localizeManager = getLocalizeManager();

  afterEach(localizeTearDown);

  [
    { locale: 'fr-FR', currency: 'EUR' },
    { locale: 'en-GB', currency: 'GBP' },
    { locale: 'nl-NL', currency: 'EUR' },
    { locale: 'nl-BE', currency: 'EUR' },
    { locale: 'fr-BE', currency: 'EUR' },
  ].forEach(({ locale, currency }) => {
    it(`uses ${locale} for currency labels and region-based currency selection`, async () => {
      localizeManager.locale = locale;
      const el = /** @type {LionInputAmountDropdown} */ (
        await fixture(html`
          <lion-input-amount-dropdown
            .allowedCurrencies="${['EUR', 'GBP']}"
          ></lion-input-amount-dropdown>
        `)
      );
      await el.updateComplete;

      const expectedName = new Intl.DisplayNames([locale], { type: 'currency' }).of('EUR');
      const expectedSymbol = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'EUR',
      })
        .formatToParts(1)
        .find(part => part.type === 'currency')?.value;
      const euroOption = el.refs.dropdown.value?.querySelector('option[value="EUR"]');

      expect(el.currency).to.equal(currency);
      expect(euroOption?.getAttribute('aria-label')).to.equal(`${expectedName}, ${expectedSymbol}`);
    });
  });
});

describe('lion-input-amount-dropdown localizeNamespaceLoader', () => {
  const supportedLocales = [
    'bg-BG',
    'bg',
    'cs-CZ',
    'cs',
    'de-DE',
    'de',
    'en-AU',
    'en-GB',
    'en-US',
    'en-PH',
    'en',
    'es-ES',
    'es',
    'fr-FR',
    'fr-BE',
    'fr',
    'hu-HU',
    'hu',
    'id-ID',
    'id',
    'it-IT',
    'it',
    'nl-BE',
    'nl-NL',
    'nl',
    'pl-PL',
    'pl',
    'ro-RO',
    'ro',
    'ru-RU',
    'ru',
    'sk-SK',
    'sk',
    'uk-UA',
    'uk',
    'zh-CN',
    'zh',
    'xx-XX', // falls back to English
  ];

  const expectedKeys = /** @type {const} */ ([
    'allCurrencies',
    'selectCurrency',
    'suggestedCurrencies',
  ]);

  for (const locale of supportedLocales) {
    it(`provides the currency dropdown labels for "${locale}"`, async () => {
      const { default: namespace } = await localizeNamespaceLoader(locale);
      for (const key of expectedKeys) {
        expect(namespace[key], key).to.be.a('string').that.is.not.empty;
      }
    });
  }

  it('falls back to English for an unknown locale', async () => {
    const { default: fallback } = await localizeNamespaceLoader('xx-XX');
    const { default: english } = await localizeNamespaceLoader('en');
    expect(fallback).to.deep.equal(english);
  });
});
