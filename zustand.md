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

```ts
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

See: [create](https://zustand.docs.pmnd.rs/reference/apis/create)

### Update state from anywhere

```ts
useBearStore.getState().increasePopulation()
useBearStore.setState({ bears: 5 })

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

See: [Beginner TypeScript](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

### Subscribe outside React

```ts
const unsubscribe = useBearStore.subscribe(
  (state) => console.log(state.bears),
)

unsubscribe()
```
<!-- {: data-highlight=".subscribe("} -->

The listener receives the whole state on every change; use `subscribeWithSelector` to listen to one field.

See: [subscribeWithSelector](https://zustand.docs.pmnd.rs/reference/middlewares/subscribe-with-selector)

## Actions and updates

### Define actions with set and get

```ts
export const useBearStore = create((set, get) => ({
  bears: 0,
  increase: () =>
    set((state) => ({ bears: state.bears + 1 })),
  isCrowded: () => get().bears > 10,
}))
```
<!-- {: data-highlight="set((state)"} -->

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
set((state) => ({ items: [...state.items, 'honey'] }))
```
<!-- {: data-highlight="...state.items,"} -->

`set` merges only the top level, so replace nested objects and arrays with new ones instead of mutating them.

See: [Updating state](https://zustand.docs.pmnd.rs/learn/guides/updating-state)

### Reset the store

```ts
const initialState = { bears: 0, fishes: 0 }

export const useBearStore = create((set) => ({
  ...initialState,
  reset: () => set(initialState),
}))
```
<!-- {: data-highlight="set(initialState)"} -->

Keep initial data in a constant so reset restores it without recreating the actions.

See: [How to reset state](https://zustand.docs.pmnd.rs/learn/guides/how-to-reset-state)

## Async actions

### Fetch data into the store

```ts
export const useBearStore = create<BearState>()(
  (set) => ({
    bears: [],
    loading: false,
    fetchBears: async () => {
      set({ loading: true })
      const res = await fetch('/api/bears')
      const bears = await res.json()
      set({ bears, loading: false })
    },
  }),
)
```
<!-- {: data-highlight="fetchBears: async"} -->

Async actions are ordinary actions that `await`, then `set` the result when it arrives.

See: [Beginner TypeScript](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

### Handle fetch errors

```ts
try {
  const res = await fetch('/api/bears')
  if (!res.ok) throw new Error('Request failed')
  set({ bears: await res.json() })
} catch (error) {
  set({ error })
} finally {
  set({ loading: false })
}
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

`combine` infers both types; add `ExtractState<typeof useBearStore>` when a component needs the store type as a prop.

See: [combine](https://zustand.docs.pmnd.rs/reference/middlewares/combine)

## Middleware

### Middleware at a glance
<!-- {: .-full-width} -->

| Middleware | Use it for |
| --- | --- |
| `persist` | Save to localStorage or other storage |
| `devtools` | Redux DevTools extension |
| `immer` | Mutate drafts, get immutable updates |
| `subscribeWithSelector` | Listen to one field outside React |
| `combine` | Infer types without an interface |

<!-- {: .-headers} -->

Wrap the state creator once; middleware compose by nesting calls.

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

See: [Persisting store data](https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data)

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

export const useBearStore = create<BearState>()(
  devtools((set) => ({
    bears: 0,
    increase: () =>
      set((s) => ({ bears: s.bears + 1 })),
  })),
)
```
<!-- {: data-highlight="devtools("} -->

Install `@redux-devtools/extension` first; name actions with `set(partial, false, 'bear/increase')` in development.

See: [devtools](https://zustand.docs.pmnd.rs/reference/middlewares/devtools)

### Mutate drafts with Immer

```ts
import { immer } from 'zustand/middleware/immer'

export const useBearStore = create<BearState>()(
  immer((set) => ({
    nested: { count: 0 },
    inc: () =>
      set((state) => {
        state.nested.count += 1
      }),
  })),
)
```
<!-- {: data-highlight="immer("} -->

Mutate the draft inside `set`; Immer produces the next immutable state and zustand merges it.

See: [immer](https://zustand.docs.pmnd.rs/reference/middlewares/immer)

### Listen to one field

```ts
import { subscribeWithSelector } from 'zustand/middleware'

export const useBearStore = create<BearState>()(
  subscribeWithSelector((set) => ({
    bears: 0,
    increase: () =>
      set((s) => ({ bears: s.bears + 1 })),
  })),
)

useBearStore.subscribe(
  (state) => state.bears,
  (bears) => console.log(bears),
)
```
<!-- {: data-highlight="subscribeWithSelector("} -->

The listener runs only when the selected field changes, unlike the whole-state `subscribe`.

See: [subscribeWithSelector](https://zustand.docs.pmnd.rs/reference/middlewares/subscribe-with-selector)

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

Pass `true` to replace the whole state, actions included, with the initial snapshot.

See: [Testing](https://zustand.docs.pmnd.rs/learn/guides/testing)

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
