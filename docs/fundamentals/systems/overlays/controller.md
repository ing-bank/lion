---
title: 'Controller'
parts:
  - Controller
  - Overlays
  - Systems
eleventyNavigation:
  key: Systems >> Overlays >> Controller
  title: Controller
  order: 25
  parent: Systems >> Overlays
---

# Controller

```js script
import { html } from '@mdjs/mdjs-preview';
// @demo-only: demo-el-using-overlaymixin is a docs example element: a LitElement with OverlayMixin that renders an invoker slot and a content slot; build your own with OverlayMixin
import './assets/demo-el-using-overlaymixin.js';
import { ref, createRef } from 'lit/directives/ref.js';
```

## OverlayController

OverlayController is the single class we instantiate whenever creating an overlay instance.
Based on provided config, it will handle:

- DOM position (local vs global)
- positioning logic
- accessibility
- interaction patterns

and has the following public functions:

- **show()**, to show the overlay
- **hide()**, to hide the overlay
- **toggle()**, to toggle between show and hide

All overlays contain an invokerNode and a contentNode

- **contentNode**, the toggleable content of the overlay.
- **invokerNode**, the element toggles the visibility of the content. For local overlays, this is the relative element the content is positioned to

> Make sure you pass a DOM-connected contentNode, an offline rendered (e.g. with just `document.createElement` or `renderLitAsNode`) will not work, because then we cannot determine the renderTarget to render the content to.

For DOM position, local refers to overlays where the content is positioned next to the invokers they are related to, DOM-wise.
Global refers to overlays where the content is positioned in a global root node at the bottom of `<body>`.

## Intercepting open/close

It is possible to intercept the open/close process by calling `.preventDefault()` on
the `before-closed` or `before-opened` events.

```js preview-story
export const interceptingOpenClose = () => {
  // Application code
  let blockOverlay = true;
  const myRefs = {
    statusButton: createRef(),
    overlay: createRef(),
  };
  function intercept(ev) {
    if (blockOverlay) {
      ev.preventDefault();
    }
  }
  return html`
    Overlay blocked state:
    <button
      ${ref(myRefs.statusButton)}
      @click="${() => {
        blockOverlay = !blockOverlay;
        myRefs.statusButton.value.textContent = blockOverlay;
      }}"
    >
      ${blockOverlay}
    </button>
    <demo-el-using-overlaymixin
      ${ref(myRefs.overlay)}
      @before-closed="${intercept}"
      @before-opened="${intercept}"
    >
      <button
        slot="invoker"
        @click=${() =>
          console.log('blockOverlay', blockOverlay, 'opened', myRefs.overlay.value.opened)}
      >
        Overlay
      </button>
      <div slot="content" class="demo-overlay">
        Hello! You can close this notification here:
        <button @click="${() => (myRefs.overlay.value.opened = false)}">⨯</button>
      </div>
    </demo-el-using-overlaymixin>
  `;
};
```
