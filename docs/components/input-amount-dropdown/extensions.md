---
title: 'Extensions'
parts:
  - Input Amount Dropdown
  - Extensions
eleventyNavigation:
  key: 'Input Amount Dropdown: Extensions'
  order: 30
  parent: Input Amount Dropdown
  title: Extensions
---

# Extensions

This page is the **extension surface**: subclassing the component to change how it is built. An app
developer composing `lion-input-amount-dropdown` in the regular consumption flow does not need any of it.

```js script
import { html } from '@mdjs/mdjs-preview';
import { loadDefaultFeedbackMessages } from '@lion/ui/validate-messages.js';
import { LionInputAmountDropdown } from '@lion/ui/input-amount-dropdown.js';
import '@lion/ui/define/lion-input-amount-dropdown.js';
```

## Suffix or prefix

Subclassers can decide the dropdown location via `_dropdownSlot`, this can be set to either `suffix` or `prefix`.

```js preview-story
class DemoAmountDropdown extends LionInputAmountDropdown {
  constructor() {
    super();

    this._dropdownSlot = 'suffix';
  }
}

customElements.define('demo-amount-dropdown', DemoAmountDropdown);

export const suffixSlot = () => {
  loadDefaultFeedbackMessages();
  return html`
    <demo-amount-dropdown
      label="Select region via dropdown"
      help-text="the dropdown shows in the suffix slot"
      name="amount"
    ></demo-amount-dropdown>
  `;
};
```
