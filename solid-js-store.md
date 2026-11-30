---
title: How to update a store in Solid
link_title: Solid store updates
subtitle: Nested reactive state
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
layout: snippet
parent: /solid
description: "Use `setCart(draft => { draft.items.push({ id: 'mug', qty: 1 }) })` to change nested state; direct writes to the store proxy are ignored."
last_verified_with: "Solid 2.0.4."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Stores
    url: https://docs.solidjs.com/concepts/stores
  - title: createStore
    url: https://docs.solidjs.com/reference/solid-js/stores/create-store
---

## Stores
<!-- {: .-snippets} -->

### Create and update
<!-- {: .-snippet} -->

```js
const [cart, setCart] = createStore({
  items: []
})

setCart(draft => {
  draft.items.push({ id: 'mug', qty: 1 })
})
```
<!-- {: data-highlight="createStore("} -->

**Tracks each property.** Reads go through `cart.items`, not `cart.items()`, and every write goes through the setter's draft. See [Stores](https://docs.solidjs.com/concepts/stores).

### Change one property
<!-- {: .-snippet} -->

```js
setCart(draft => {
  const mug = draft.items[0]
  mug.qty = 2
})
```
<!-- {: data-highlight="mug.qty = 2"} -->

**Updates one subscription.** Only readers of `qty` change; the rest of the row stays put. See [Update with a draft](https://docs.solidjs.com/concepts/stores#update-with-a-draft).

### Replace a list
<!-- {: .-snippet} -->

```js
setCart(draft =>
  draft.items.filter(i => i.qty > 0)
)
```
<!-- {: data-highlight="filter("} -->

**Returns a replacement array.** Solid writes surviving entries by index, keeping their identity. See [Stores](https://docs.solidjs.com/concepts/stores).

### Derive a view
<!-- {: .-snippet} -->

```js
const visible = createProjection(
  () => cart.items.filter(i => !i.saved),
  []
)
```
<!-- {: data-highlight="createProjection("} -->

**Keeps derived rows stable.** A projection matches results by `id`; use a memo for a single value. See [createProjection](https://docs.solidjs.com/reference/solid-js/stores/create-projection).
