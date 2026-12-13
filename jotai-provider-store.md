---
title: How to isolate Jotai atoms with Provider and createStore
link_title: Jotai Provider store
subtitle: Isolated atom values
logo: { set: icon-park-outline, name: layers }
category: JavaScript frameworks
layout: snippet
parent: /jotai
description: 'Pass `createStore()` to `<Provider store={store}>` to give a subtree its own atom values, apart from the default store.'
created_at: 2026-12-13
updated: 2026-12-13
last_verified_with: "Jotai 3.1.0."
links:
  - title: Provider
    url: https://jotai.org/docs/core/provider
  - title: Jotai cheatsheet
    url: /jotai
---

## Provider and stores
<!-- {: .-snippets} -->

### Create an isolated store
<!-- {: .-snippet} -->

```tsx
import { createStore, Provider } from 'jotai'

const store = createStore()

export default function App() {
  return (
    <Provider store={store}>
      <Counter />
    </Provider>
  )
}
```
<!-- {: data-highlight="createStore()"} -->

**Scopes values to a subtree.** Atoms under this `Provider` read and write this store only; nested providers can isolate further. See [Provider](https://jotai.org/docs/core/provider).

### Reset with a fresh store
<!-- {: .-snippet} -->

```tsx
import { useState } from 'react'

function App() {
  const [store, setStore] =
    useState(() => createStore())
  const reset = () =>
    setStore(createStore())

  return (
    <span>
      <button onClick={reset}>Reset</button>
      <Provider store={store}>
        <Counter />
      </Provider>
    </span>
  )
}
```
<!-- {: data-highlight="setStore(createStore())"} -->

**Drops every atom value.** Swapping in a new store resets the subtree at once; create it once with `useState`, never inline in render. See [createStore](https://jotai.org/docs/core/store).

### Use the store outside React
<!-- {: .-snippet} -->

```ts
const unsub = store.sub(countAtom, () => {
  console.log(store.get(countAtom))
})

store.set(countAtom, (c) => c + 1)
unsub()
```
<!-- {: data-highlight="store.set("} -->

**Reads and writes imperatively.** `get`, `set`, and `sub` work with no component mounted; unsubscribe when the listener is no longer needed. See [store outside React](https://jotai.org/docs/guides/using-store-outside-react).
