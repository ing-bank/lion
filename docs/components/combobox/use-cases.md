---
title: 'Use Cases'
parts:
  - Combobox
  - Use Cases
eleventyNavigation:
  key: 'Combobox: Use Cases'
  order: 20
  parent: Combobox
  title: Use Cases
---

# Use Cases

## Require option match

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

By default `requireOptionMatch` is set to true, which means that the listbox is leading. The textbox is a helping aid to quickly select an option/options. Unmatching input values become Unparseable, with the `MatchesOption` set as a default validator.

When `requireOptionMatch` is set to false the textbox is leading, with the listbox as an aid to supply suggestions, e.g. a search input. This means that all input values are allowed.

```js preview-story
export const optionMatch = () => html`
  <lion-combobox name="search" label="Search" .requireOptionMatch="${false}">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

## Autocomplete

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

Below you will find an overview of all possible `autocomplete` behaviors and how they correspond
to the configurable values `none`, `list`, `inline` and `both`.

|        | list | filter | focus | check | complete |
| -----: | :--: | :----: | :---: | :---: | :------: |
|   none |  ✓   |        |       |       |          |
|   list |  ✓   |   ✓    |   ✓   |   ✓   |          |
| inline |  ✓   |        |   ✓   |   ✓   |    ✓     |
|   both |  ✓   |   ✓    |   ✓   |   ✓   |    ✓     |

- **list** shows a list on keydown character press
- **filter** filters list of potential matches according to `matchmode` or provided `matchCondition`
- **focus** automatically focuses closest match (makes it the activedescendant)
- **check** automatically checks/selects closest match when `selection-follows-focus` is enabled (this is the default configuration)
- **complete** completes the textbox value inline (the 'missing characters' will be added as selected text)

When `autocomplete="none"` is configured, the suggested options in the overlay are not filtered
based on the characters typed in the textbox.
Selection will happen manually by the user.

```js preview-story
export const autocompleteNone = () => html`
  <lion-combobox name="combo" label="Autocomplete 'none'" autocomplete="none">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

When `autocomplete="list"` is configured, it will filter listbox suggestions based on textbox value.

```js preview-story
export const autocompleteList = () => html`
  <lion-combobox name="combo" label="Autocomplete 'list'" autocomplete="list">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

When `autocomplete="inline"` is configured, it will present a value completion prediction inside the text input itself.
It does NOT filter list of potential matches.

```js preview-story
export const autocompleteInline = () => html`
  <lion-combobox name="combo" label="Autocomplete 'inline'" autocomplete="inline">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

When `autocomplete="both"` is configured, it combines the filtered list from `'list'` with the text input value completion prediction from `'inline'`.
This is the default value for `autocomplete`.

```js preview-story
export const autocompleteBoth = () => html`
  <lion-combobox name="combo" label="Autocomplete 'both'" autocomplete="both">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

## Match Mode

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

When `match-mode="begin"` is applied, the entered text in the textbox only filters
options whose values begin with the entered text. For instance, the entered text 'ch' will match
with value 'Chard', but not with 'Artichoke'.
By default `match-mode="all"` is applied. This will also match parts of a word.
So 'ch' will both match 'Chard' and 'Artichoke'.

```js preview-story
export const matchModeBegin = () => html`
  <lion-combobox name="combo" label="Match Mode 'begin'" match-mode="begin">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

```js preview-story
export const matchModeAll = () => html`
  <lion-combobox name="combo" label="Match Mode 'all'" match-mode="all">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

When the preconfigurable `match-mode` conditions are not sufficient, a custom `matchCondition`
function decides which options match. For example, an option can match when it starts with the same
letter as the typed text and differs from it by only a few spelling mistakes, so that a typo such as
`Aple` still finds `Apple`.

## Disabled option

```js script
import { LitElement, html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import { LionCombobox } from '@lion/ui/combobox.js';
import '@lion/ui/define/lion-button.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

```js preview-story
class DemoDisabledState extends LitElement {
  static get properties() {
    return { disabled: { type: Boolean } };
  }

  constructor() {
    super();
    /** @type {string[]} */
    this.disabled = true;
  }

  get combobox() {
    return /** @type {LionCombobox} */ (this.shadowRoot?.querySelector('#combobox'));
  }

  /**
   * @param {InputEvent & {target: HTMLInputElement}} e
   */
  toggleDisabled(e) {
    this.disabled = !this.disabled;
    this.requestUpdate();
  }

  render() {
    return html`
      <lion-button @click=${this.toggleDisabled}>Toggle disabled</lion-button> Disabled state:
      ${this.disabled}
      <lion-combobox name="search" label="Search" ?disabled=${this.disabled}>
        ${lazyRender(
          listboxData.map(
            entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `,
          ),
        )}
      </lion-combobox>
    `;
  }
}
customElements.define('demo-disabled-state', DemoDisabledState);
export const disabledState = () => html`<demo-disabled-state></demo-disabled-state>`;
```

## Readonly option

```js script
import { LitElement, html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import { LionCombobox } from '@lion/ui/combobox.js';
import '@lion/ui/define/lion-button.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

```js preview-story
class DemoReadonlyState extends LitElement {
  static get properties() {
    return { readOnly: { type: Boolean } };
  }

  constructor() {
    super();
    /** @type {string[]} */
    this.readOnly = true;
  }

  get combobox() {
    return /** @type {LionCombobox} */ (this.shadowRoot?.querySelector('#combobox'));
  }

  /**
   * @param {InputEvent & {target: HTMLInputElement}} e
   */
  toggleReadonly(e) {
    this.readOnly = !this.readOnly;
    this.requestUpdate();
  }

  render() {
    return html`
      <lion-button @click=${this.toggleReadonly}>Toggle readonly</lion-button> ReadOnly state:
      ${this.readOnly}
      <lion-combobox name="search" label="Search" ?readOnly=${this.readOnly}>
        ${lazyRender(
          listboxData.map(
            entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `,
          ),
        )}
      </lion-combobox>
    `;
  }
}
customElements.define('demo-readonly-state', DemoReadonlyState);
export const readonlyState = () => html`<demo-readonly-state></demo-readonly-state>`;
```

## Options

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

```js preview-story
export const showAllOnEmpty = () => html`
  <lion-combobox
    name="combo"
    label="Show all on empty"
    help-text="Shows all (options) on empty (textbox has no value)"
    show-all-on-empty
  >
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

### Changing defaults

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

By default `selection-follows-focus` will be true (aligned with the
wai-aria examples and the native `<datalist>`).
It is possible to disable this behavior, so the active/focused and checked/selected values
will be kept track of independently.

> Note that, (just like in a listbox), selection-follows-focus will never be applicable for
> multiselect comboboxes.

```js preview-story
export const noSelectionFollowsFocus = () => html`
  <lion-combobox name="combo" label="No Selection Follows focus" .selectionFollowsFocus="${false}">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

By default `rotate-keyboard-navigation` will be true (aligned with the
wai-aria examples and the natve `<datalist>`).
It is possible to disable this behavior, see example below

```js preview-story
export const noRotateKeyboardNavigation = () => html`
  <lion-combobox
    name="combo"
    label="No Rotate Keyboard Navigation"
    .rotateKeyboardNavigation="${false}"
  >
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

## Multiple choice

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
import './src/demo-selection-display.js'; // @demo-only
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

Add `multiple-choice` flag to allow multiple values to be selected.
This will:

- keep the listbox overlay open on click of an option
- display a list of selected option representations next to the text box
- make the value of type `Array` instead of `String`

> Please note that the lion-combobox-selection-display below is not exposed and only serves
> as an example. The selection part of a multiselect combobox is not yet accessible. Please keep
> in mind that for now, as a Subclasser, you would have to take care of this part yourself.
> Also keep in mind that the combobox organizes the selected list by its original index in the option list

```js preview-story
export const multipleChoice = () => html`
  <lion-combobox name="combo" label="Multiple" multiple-choice>
    <!-- @demo-only: the docs show the chosen options with an example element; to show them, put your own element in slot="selection-display" -->
    <demo-selection-display
      slot="selection-display"
      style="display: contents;"
    ></demo-selection-display>
    ${lazyRender(
      listboxData.map(
        (entry, i) => html`
          <lion-option .choiceValue="${entry}" ?checked="${i === 0}">${entry}</lion-option>
        `,
      ),
    )}
  </lion-combobox>
`;
```

Alternatively, the multi-choice flag can be combined with .requireMultipleMatch=false to allow users to enter their own options.

> Note that the non-matching items will be displayed in the end of the list in the order that were entered. Since those have no index
> in the option list, they don't have a representing value in the checkedIndex property.

```js preview-story
export const multipleCustomizableChoice = () => html`
  <lion-combobox name="combo" label="Multiple" .requireOptionMatch="${false}" multiple-choice>
    <!-- @demo-only: the docs show the chosen options with an example element; to show them, put your own element in slot="selection-display" -->
    <demo-selection-display
      slot="selection-display"
      style="display: contents;"
    ></demo-selection-display>
    ${lazyRender(
      listboxData.map(
        (entry, i) => html`
          <lion-option .choiceValue="${entry}" ?checked="${i === 0}">${entry}</lion-option>
        `,
      ),
    )}
  </lion-combobox>
`;
```

## Validation

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import { Required } from '@lion/ui/form-core.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
import { loadDefaultFeedbackMessages } from '@lion/ui/validate-messages.js';

loadDefaultFeedbackMessages();
```

The combobox works with a `Required` validator to check if it is empty.

By default the a check is made which makes sure the value matches an option. This only works if `requireOptionMatch` is set to true.

```js preview-story
export const validation = () => html`
  <lion-combobox name="combo" label="Validation" .validators="${[new Required()]}">
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

## Invoker button

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

```js preview-story
export const invokerButton = () => html`
  <lion-combobox
    .modelValue="${listboxData[1]}"
    autocomplete="none"
    name="combo"
    label="Invoker Button"
    @click="${({ currentTarget: el }) => {
      el.opened = !el.opened;
    }}"
  >
    <button slot="suffix" type="button" tabindex="-1">▼</button>
    ${lazyRender(
      listboxData.map(entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `),
    )}
  </lion-combobox>
`;
```

## Server interaction

```js script
import { LitElement, html, repeat } from '@mdjs/mdjs-preview';
// @demo-only: listboxData is sample data, an array of option labels ('Apple', 'Artichoke', ...); use your own array
import { listboxData } from '../listbox/src/listboxData.js';
import { LionCombobox } from '@lion/ui/combobox.js';
import '@lion/ui/define/lion-combobox.js';
import '@lion/ui/define/lion-option.js';
```

It's possible to fetch data from server side. When options are rerendered into the combobox,
the autocompletion (highlighting/selecting etc.) functionality of the combobox is triggered.

```js preview-story
const comboboxData = ['lorem', 'ipsum', 'dolor', 'sit', 'amet'];
let rejectPrev;
/**
 * @param {string} val
 */
function fetchMyData(val) {
  if (rejectPrev) {
    rejectPrev();
  }
  const results = listboxData.filter(item => item.toLowerCase().includes(val.toLowerCase()));
  return new Promise((resolve, reject) => {
    rejectPrev = reject;
    setTimeout(() => {
      resolve(results);
    }, 1000);
  });
}
class DemoServerSide extends LitElement {
  static get properties() {
    return { options: { type: Array } };
  }

  constructor() {
    super();
    /** @type {string[]} */
    this.options = [];
  }

  get combobox() {
    return /** @type {LionCombobox} */ (this.shadowRoot?.querySelector('#combobox'));
  }

  /**
   * @param {InputEvent & {target: HTMLInputElement}} e
   */
  async fetchMyDataAndRender(e) {
    this.loading = true;
    this.requestUpdate();
    try {
      this.options = await fetchMyData(e.target.value);
      this.loading = false;
      this.requestUpdate();
    } catch (_) {}
  }

  render() {
    return html`
      <lion-combobox
        .showAllOnEmpty="${true}"
        id="combobox"
        @input="${this.fetchMyDataAndRender}"
        .helpText="Returned from server: [${this.options.join(', ')}]"
      >
        <label slot="label" aria-live="polite"
          >Server side completion
          ${this.loading ? html`<span style="font-style: italic;">(loading...)</span>` : ''}</label
        >
        ${repeat(
          this.options,
          entry => entry,
          entry => html` <lion-option .choiceValue="${entry}">${entry}</lion-option> `,
        )}
      </lion-combobox>
    `;
  }
}
customElements.define('demo-server-side', DemoServerSide);
export const serverSideCompletion = () => html`<demo-server-side></demo-server-side>`;
```

## Complex options

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: listboxComplexData is sample data, an array of { label, description } objects; use your own array
import { listboxComplexData } from '../listbox/src/listboxData.js';
import { LionCombobox } from '@lion/ui/combobox.js';
import '@lion/ui/define/lion-option.js';
// @demo-only: lazyRender(templates) only defers rendering of the option templates to speed up the docs page; pass the templates directly
import { lazyRender } from './src/lazyRender.js';
```

For performance reasons a complex object in the choiceValue property is unwanted. But it is possible to create more complex options.

To highlight the correct elements of the option, each element should be tagged with a `data-key` attribute. Which will be used in the `_onFilterMatch` and `_onFilterUnmatch` functions.

```js preview-story
class ComplexObjectCombobox extends LionCombobox {
  /**
   * @overridable
   * @param {LionOption & {__originalInnerHTML?:string}} option
   * @param {string} matchingString
   * @protected
   */
  _onFilterMatch(option, matchingString) {
    Array.from(option.children).forEach(child => {
      if (child.hasAttribute('data-key')) {
        this._highlightMatchedOption(child, matchingString);
      }
    });
    // Alternatively, an extension can add an animation here
    option.style.display = '';
  }

  /**
   * @overridable
   * @param {LionOption & {__originalInnerHTML?:string}} option
   * @param {string} [curValue]
   * @param {string} [prevValue]
   * @protected
   */
  _onFilterUnmatch(option, curValue, prevValue) {
    Array.from(option.children).forEach(child => {
      if (child.hasAttribute('data-key')) {
        this._unhighlightMatchedOption(child);
      }
    });
    // Alternatively, an extension can add an animation here
    option.style.display = 'none';
  }
}

customElements.define('complex-object-combobox', ComplexObjectCombobox);

const onModelValueChanged = event => {
  console.log(`event.target.modelValue: ${JSON.stringify(event.target.modelValue)}`);
};

export const complexObjectChoiceValue = () =>
  html` <complex-object-combobox
    name="combo"
    label="Display only the label once selected"
    @model-value-changed="${onModelValueChanged}"
  >
    ${lazyRender(
      listboxComplexData.map(
        entry => html`
          <lion-option .choiceValue="${entry.label}">
            <div data-key>${entry.label}</div>
            <small>${entry.description}</small>
          </lion-option>
        `,
      ),
    )}
  </complex-object-combobox>`;
```

## Listbox compatibility

All configurations that can be applied to `lion-listbox`, can be applied to `lion-combobox` as well.
See the [listbox documentation](../listbox/overview.md) for more information.
