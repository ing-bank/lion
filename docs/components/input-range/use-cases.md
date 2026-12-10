---
title: 'Use Cases'
parts:
  - Input Range
  - Use Cases
eleventyNavigation:
  key: 'Input Range: Use Cases'
  order: 20
  parent: Input Range
  title: Use Cases
---

# Use Cases

```js script
import { html } from '@mdjs/mdjs-preview';
import '@lion/ui/define/lion-input-range.js';
```

## Units

```html preview-story
<style>
  lion-input-range {
    max-width: 400px;
  }
</style>
<lion-input-range
  min="0"
  max="100"
  .modelValue="${50}"
  unit="%"
  label="Percentage"
></lion-input-range>
```

## Steps

```html preview-story
<lion-input-range
  style="max-width: 400px;"
  min="200"
  max="500"
  step="50"
  .modelValue="${300}"
  label="Input range"
  help-text="This slider uses increments of 50"
></lion-input-range>
```

## Without Min Max Labels

```html preview-story
<lion-input-range
  style="max-width: 400px;"
  no-min-max-labels
  min="0"
  max="100"
  label="Input range"
></lion-input-range>
```

## Custom Min Max Labels

```html preview-story
<lion-input-range
  min="0"
  max="11"
  min-label="less than 1 item"
  max-label="more than 10 items"
  .modelValue="${4}"
  unit="Items"
  label="Items"
></lion-input-range>
```

## Disabled

```html preview-story
<lion-input-range
  style="max-width: 400px;"
  disabled
  min="200"
  max="500"
  .modelValue="${300}"
  label="Input range"
></lion-input-range>
```

## Range Styles

Often, you will style your own range input by changing the pseudo-elements for the slider track and thumb.

These pseudo-elements do not play nice with `::slotted`.

As per [specification](https://drafts.csswg.org/css-scoping/#slotted-pseudo):

> The ::slotted() pseudo-element can be followed by a tree-abiding pseudo-element,
> like ::slotted()::before, representing the appropriate pseudo-element of the elements
> represented by the ::slotted() pseudo-element.

The pseudo-elements associated with the slider track/thumb are not tree-abiding, so you can't do:

```css
::slotted(.form-control)::-webkit-slider-runnable-track
```

This means you will need to style the slotted native input from the LightDOM.
`LionInputRange` uses `ScopedStylesController` to insert a `<style>` element scoped to the host.
The controller passes the host's ID as the second argument to `scopedStyles`; if the host has
no ID, it assigns its generated scope name as the ID. Prefer this ID for scoping because
its specificity is higher than class-based selectors. Keep the host ID unchanged after connection.

To use it when extending, override `static scopedStyles(scope, scopeId)`:

```js
class MyInputRange extends LionInputRange {
  static scopedStyles(scope, scopeId) {
    return css`
      #${scopeId} .form-control::-webkit-slider-runnable-track {
        background-color: lightgreen;
      }
    `;
  }
}
```

Class-based scoping through the first argument is deprecated, but remains supported for existing
selectors: `.${scope}` expands to the generated class repeated three times. ID selectors can still
be overridden by stronger selectors or other cascade rules.
