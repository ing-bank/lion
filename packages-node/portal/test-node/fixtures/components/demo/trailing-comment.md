# Trailing comment demo

## First

```js script
import { html } from 'lit';
import './first-demo-element.js'; // @demo-only
```

```js preview-story
export const First = () => html`<first-demo-element></first-demo-element>`;
```

## Second

```js script
import { html } from 'lit';
import '@lion/ui/define/lion-tabs.js';
```

```js preview-story
export const Second = () => html`<lion-tabs></lion-tabs>`;
```
