---
parts:
  - Overview
  - Core
  - Systems
title: 'Overview'
eleventyNavigation:
  key: Systems >> Core >> Overview
  title: Overview
  order: 10
  parent: Systems >> Core
---

# Overview

The core package is mostly for in-depth usage.
It handles the version of `lit-element` and `lit-html`.

To be sure a compatible version is used you should import it via this package.

```js
// DO
import { LitElement, html, render } from 'lit';

// DON'T
import { LitElement, html, render } from 'lit-element';
```

## Features

Each building block is imported from a specific module. There is no single entrypoint for them:

| Building block | Import it from |
| --- | --- |
| `dedupeMixin` | `@open-wc/dedupe-mixin` |
| `DisabledMixin` | `@lion/ui/core.js` |
| `DisabledWithTabIndexMixin` | `@lion/ui/core.js` |
| `SlotMixin` | `@lion/ui/core.js` |
| `ScopedStylesMixin` | `@lion/ui/core.js` |

```js
import { dedupeMixin } from '@open-wc/dedupe-mixin';
import { DisabledMixin, SlotMixin } from '@lion/ui/core.js';
```

Never guess a specifier from the mixin name: `@lion/ui/core.js` exports the lion mixins, and `dedupeMixin` is the one
that comes from the separate `@open-wc/dedupe-mixin` package.

## Installation

```bash
npm i --save @lion/ui
```

```js
import { dedupeMixin } from '@open-wc/dedupe-mixin';
import { LitElement } from 'lit';
```

### Example

```js
const BaseMixin = dedupeMixin((superClass) => {
  return class extends superClass { ... };
});
```

## Deduping of mixins

### Why is deduping of mixins necessary?

Imagine you are developing web components and creating ES classes for Custom Elements. You have two generic mixins (let's say `M1` and `M2`) which require independently the same even more generic mixin (`BaseMixin`). `M1` and `M2` can be used independently, that means they have to inherit from `BaseMixin` also independently. But they can be also used in combination. Sometimes `M1` and `M2` are used in the same component and can mess up the inheritance chain if `BaseMixin` is applied twice.
In other words, this may happen to the protoype chain `... -> M2 -> BaseMixin -> M1 -> BaseMixin -> ...`.

An example of this may be a `LocalizeMixin` used across different components and mixins. Some mixins may need it and many components need it too and can not rely on other mixins to have it by default, so must inherit from it independently.

The more generic the mixin is, the higher the chance of being applied more than once. As a mixin author you can't control how it is used, and can't always predict it. So as a safety measure it is always recommended to create deduping mixins.

### Usage of dedupeMixin()

This is an example of how to make a conventional ES mixin deduping.

```js
const BaseMixin = dedupeMixin((superClass) => {
  return class extends superClass { ... };
});

// inherits from BaseMixin
const M1 = dedupeMixin((superClass) => {
  return class extends BaseMixin(superClass) { ... };
});

// inherits from BaseMixin
const M2 = dedupeMixin((superClass) => {
  return class extends BaseMixin(superClass) { ... };
});

// component inherits from M1
// MyCustomElement -> M1 -> BaseMixin -> BaseCustomElement;
class MyCustomElement extends M1(BaseCustomElement) { ... }

// component inherits from M2
// MyCustomElement -> M2 -> BaseMixin -> BaseCustomElement;
class MyCustomElement extends M2(BaseCustomElement) { ... }

// component inherits from both M1 and M2
// MyCustomElement -> M2 -> M1 -> BaseMixin -> BaseCustomElement;
class MyCustomElement extends M2(M1(BaseCustomElement)) { ... }
```
