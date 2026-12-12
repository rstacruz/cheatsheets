---
title: Zustand
subtitle: Small React state manager
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Zustand 5.1.0."
tier: t2
fragments:
  - "create"
  - "useBearStore"
  - "state.bears"
  - "setState"
  - "getState"
  - "useShallow"
  - "persist"
  - "devtools"
  - "immer"
  - "subscribe"
  - "getInitialState"
  - "partialize"
intro: |
  Zustand is a small React state manager. This sheet covers stores, selectors, actions, async updates, middleware, persistence, and testing for Zustand 5.
links:
  - title: Introduction
    url: https://zustand.docs.pmnd.rs/learn/getting-started/introduction
  - title: GitHub repository
    url: https://github.com/pmndrs/zustand
---

## Quick start

### Install

```bash
npm install zustand
```

One package, and no provider is needed to use the store hook.

See: [Introduction](https://zustand.docs.pmnd.rs/learn/getting-started/introduction)

### Create a store

```js
import { create } from 'zustand'

export const useBearStore = create((set) => ({
  bears: 0,
  increasePopulation: () =>
    set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
}))
```
<!-- {: data-highlight="create((set)"} -->

`create` returns a hook; `set` shallow-merges the partial state you return into the store.

See: [create](https://zustand.docs.pmnd.rs/reference/apis/create)

### Read state in a component

```tsx
function BearCounter() {
  const bears = useBearStore((state) => state.bears)
  return <h1>{bears} bears around here...</h1>
}
```
<!-- {: data-highlight="useBearStore((state)"} -->

The component re-renders only when the selected `bears` value changes.

See: [Introduction](https://zustand.docs.pmnd.rs/learn/getting-started/introduction)

### Update state from anywhere

```ts
useBearStore.getState().increasePopulation()
useBearStore.setState({ bears: 5 })

// one-off snapshot, not reactive
const bears = useBearStore.getState().bears
```
<!-- {: data-highlight="useBearStore.setState("} -->

Actions are plain functions on the state, so they work in event handlers, async code, and tests.

See: [useStore](https://zustand.docs.pmnd.rs/reference/hooks/use-store)

## Selectors and rendering

### Select multiple fields

```tsx
import { useShallow } from 'zustand/react/shallow'

const { bears, fishes } = useBearStore(
  useShallow((state) => ({
    bears: state.bears,
    fishes: state.fishes,
  })),
)
```
<!-- {: data-highlight="useShallow("} -->

Wrap selectors that build a new object or array, or they re-render on every store change.

See: [useShallow](https://zustand.docs.pmnd.rs/reference/hooks/use-shallow)

### Derive values in selectors

```tsx
function TotalFood() {
  const totalFood = useBearStore(
    (state) => state.bears * state.foodPerBear,
  )
  return <div>{totalFood} jars of honey</div>
}
```
<!-- {: data-highlight="state.bears * state.foodPerBear"} -->

Compute derived values in the selector instead of storing duplicates that can drift.

See: [Derived state](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

## Actions and updates
<!-- {: .-three-column} -->

### Define actions with set and get

```js
export const useBearStore = create(
  (set, get) => ({
    bears: 0,
    increase: () =>
      set((state) => ({
        bears: state.bears + 1,
      })),
    isCrowded: () => get().bears > 10,
  }),
)
```
<!-- {: data-highlight="set((state); get()."} -->

`get()` reads current state inside actions; `set` merges your partial update into it.

See: [Updating state](https://zustand.docs.pmnd.rs/learn/guides/updating-state)

### Update nested state immutably

#### Objects

```ts
set((state) => ({
  position: { ...state.position, x: 10 },
}))
```
<!-- {: data-highlight="...state.position,"} -->

#### Arrays

```ts
set((state) => ({
  items: [...state.items, 'honey'],
}))
```
<!-- {: data-highlight="...state.items,"} -->

`set` merges only the top level, so replace nested objects and arrays with new ones instead of mutating them.

See: [Updating state](https://zustand.docs.pmnd.rs/learn/guides/updating-state)

### Add a reset action

```js
const initialState = {
  bears: 0,
  fishes: 0,
}

export const useBearStore = create(
  (set) => ({
    ...initialState,
    reset: () => set(initialState),
  }),
)
```
<!-- {: data-highlight="set(initialState)"} -->

Keep initial data in a constant so reset restores it without recreating the actions. For tests, reset with `getInitialState()` instead (see Testing).

See: [How to reset state](https://zustand.docs.pmnd.rs/learn/guides/how-to-reset-state)

### Subscribe outside React

```ts
const unsubscribe =
  useBearStore.subscribe(
    (state) => console.log(state.bears),
  )

unsubscribe()
```
<!-- {: data-highlight=".subscribe("} -->

The listener receives the whole state on every change; use `subscribeWithSelector` to listen to one field.

See: [subscribeWithSelector](https://zustand.docs.pmnd.rs/reference/middlewares/subscribe-with-selector)

## Async actions

### Fetch data into the store

```ts
interface BearListState {
  list: { name: string }[]
  loading: boolean
  error: unknown
  fetchBears: () => Promise<void>
}

export const useBearListStore =
  create<BearListState>()((set) => ({
    list: [],
    loading: false,
    error: null,
    fetchBears: async () => {
      set({ loading: true })
      const res = await fetch('/api/bears')
      const list = await res.json()
      set({ list, loading: false })
    },
  }))
```
<!-- {: data-highlight="fetchBears: async"} -->

Trigger this action from an event handler or an effect; the store holds `loading`, the result, and any error.

See: [create](https://zustand.docs.pmnd.rs/reference/apis/create), [fetch data into a store](./zustand-async-store)

### Handle fetch errors

```ts
fetchBears: async () => {
  set({ loading: true, error: null })
  try {
    const res = await fetch('/api/bears')
    if (!res.ok) throw new Error('Request failed')
    set({ list: await res.json() })
  } catch (error) {
    set({ error })
  } finally {
    set({ loading: false })
  }
},
```
<!-- {: data-highlight="set({ error })"} -->

Store the error and clear `loading` in `finally`, so failed fetches never leave the UI spinning.

See: [create](https://zustand.docs.pmnd.rs/reference/apis/create)

## TypeScript

### Type a store

```ts
interface BearState {
  bears: number
  increase: () => void
}

export const useBearStore = create<BearState>()((set) => ({
  bears: 0,
  increase: () =>
    set((state) => ({ bears: state.bears + 1 })),
}))
```
<!-- {: data-highlight="create<BearState>()("} -->

The curried `create<T>()(...)` form lets TypeScript infer `set` and the selector types.

See: [Beginner TypeScript](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

### Extract the store type

```ts
import type { ExtractState } from 'zustand'
import { useBearStore } from './store'

type BearState = ExtractState<
  typeof useBearStore
>
```
<!-- {: data-highlight="ExtractState<"} -->

Use the extracted type for props, tests, or helpers that read the store without importing its creator.

See: [Beginner TypeScript](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

## Middleware

### Middleware at a glance
<!-- {: .-full-width} -->

```ts
export const useBearStore = create<BearState>()(
  persist((set) => ({ bears: 0 }), {
    name: 'bear-store',
  }),
)
```

#### Options

| Middleware | Use it for |
| --- | --- |
| `persist` | Save to localStorage or other storage |
| `devtools` | Redux DevTools extension |
| `immer` | Mutate drafts, get immutable updates |
| `subscribeWithSelector` | Listen to one field outside React |
| `combine` | Infer types without an interface |

<!-- {: .-headers} -->

Wrap the function passed to `create` once; middleware compose by nesting calls.

See: [create](https://zustand.docs.pmnd.rs/reference/apis/create)

### Persist to localStorage

```ts
import { persist } from 'zustand/middleware'

export const useBearStore = create<BearState>()(
  persist(
    (set) => ({
      bears: 0,
      increase: () =>
        set((s) => ({ bears: s.bears + 1 })),
    }),
    { name: 'bear-store' },
  ),
)
```
<!-- {: data-highlight="persist("} -->

`name` is the storage key; persistence defaults to `localStorage` and rehydrates on load.

See: [Persisting store data](https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data), [persist state to localStorage](./zustand-persist-localstorage)

### Persist selected fields

```ts
{
  name: 'bear-store',
  partialize: (state) => ({
    bears: state.bears,
  }),
},
```
<!-- {: data-highlight="partialize:"} -->

Return only the fields to save; transient fields like `loading` stay out of storage.

See: [persist](https://zustand.docs.pmnd.rs/reference/middlewares/persist)

### Debug with Redux DevTools

```ts
import { devtools } from 'zustand/middleware'

devtools((set) => ({
  bears: 0,
  increase: () =>
    set((s) => ({ bears: s.bears + 1 })),
}))
```
<!-- {: data-highlight="devtools("} -->

Install `@redux-devtools/extension` first; devtools is on in development only. Name actions with `set(partial, false, 'bear/increase')`.

See: [devtools](https://zustand.docs.pmnd.rs/reference/middlewares/devtools), [name actions in DevTools](./zustand-devtools)

### Mutate drafts with Immer

```ts
import { immer } from 'zustand/middleware/immer'

interface BearState {
  nested: { count: number }
  inc: () => void
}

immer((set) => ({
  nested: { count: 0 },
  inc: () =>
    set((state) => {
      state.nested.count += 1
    }),
}))
```
<!-- {: data-highlight="immer("} -->

Install `immer` first; mutate the draft inside `set` and Immer produces the next immutable state.

See: [immer](https://zustand.docs.pmnd.rs/reference/middlewares/immer)

### Listen to one field

```ts
import { subscribeWithSelector } from 'zustand/middleware'

subscribeWithSelector((set) => ({
  bears: 0,
  increase: () =>
    set((s) => ({ bears: s.bears + 1 })),
}))

useBearStore.subscribe(
  (state) => state.bears,
  (bears) => console.log(bears),
)
```
<!-- {: data-highlight="subscribeWithSelector("} -->

The listener runs only when the selected field changes, unlike the whole-state `subscribe`.

See: [subscribeWithSelector](https://zustand.docs.pmnd.rs/reference/middlewares/subscribe-with-selector)

### Infer types with combine

```ts
import { combine } from 'zustand/middleware'

export const useBearStore = create(
  combine({ bears: 0 }, (set) => ({
    increase: () =>
      set((s) => ({ bears: s.bears + 1 })),
  })),
)
```
<!-- {: data-highlight="combine({"} -->

`combine` separates initial state from actions and infers both types, so no interface is needed.

See: [combine](https://zustand.docs.pmnd.rs/reference/middlewares/combine)

## Testing

### Reset stores between tests

```ts
beforeEach(() => {
  useBearStore.setState(
    useBearStore.getInitialState(),
    true,
  )
})
```
<!-- {: data-highlight="getInitialState()"} -->

Pass `true` to replace the whole state, actions included, with the initial snapshot. For an in-app reset action, see Add a reset action.

See: [Testing](https://zustand.docs.pmnd.rs/learn/guides/testing), [reset Zustand stores in tests](./zustand-testing-reset)

### Test actions without React

```ts
import { useBearStore } from './store'

test('increase adds one bear', () => {
  useBearStore.getState().increase()
  expect(useBearStore.getState().bears).toBe(1)
})
```
<!-- {: data-highlight=".getState("} -->

Call actions through `getState()` and assert the next state; no rendering setup is needed.

See: [Testing](https://zustand.docs.pmnd.rs/learn/guides/testing)
