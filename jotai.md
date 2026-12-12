---
title: Jotai
subtitle: Atomic React state manager
logo: { set: icon-park-outline, name: ghost }
category: JavaScript frameworks
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Jotai 3.1.0, jotai-family 1.1.0."
tier: t2
fragments:
  - "atom(0)"
  - "useAtom("
  - "useAtomValue("
  - "useSetAtom("
  - "(get) => get("
  - "c => c + 1"
  - "atomWithStorage("
  - "atomFamily("
  - "createStore()"
  - "<Provider>"
  - "atom(async (g"
  - "<Suspense"
  - "RESET"
  - "useHydrateAtoms("
  - "unwrap("
keywords: [atom, useAtom, derived atom, async atom, atomFamily, Provider]
intro: |
  [Jotai](https://jotai.org/docs/) is primitive, atom-based state management for React, with derivable, async, and per-instance state.
links:
  - title: Jotai documentation
    url: https://jotai.org/docs/
  - title: GitHub repository
    url: https://github.com/pmndrs/jotai
---

## Get started
<!-- {: .-three-column} -->

### Hello world
<!-- {: .-prime} -->

```tsx
import { atom, useAtom } from 'jotai'

const countAtom = atom(0)

function Counter() {
  const [count, setCount] =
    useAtom(countAtom)
  const inc = () => setCount(c => c + 1)
  return (
    <button onClick={inc}>
      Count: {count}
    </button>
  )
}
```
<!-- {: data-highlight="useAtom(countAtom)"} -->

An atom is an immutable config; its value lives in a store, so defining one outside a component costs nothing until read.

See: [atom](https://jotai.org/docs/core/atom)

### Install

```sh
npm install jotai
```

Jotai v3 needs React 18+ and TypeScript 5.5+. Families and effects are separate packages: `jotai-family` and `jotai-effect`.

See: [Migrating to v3](https://jotai.org/docs/guides/migrating-to-v3)

### Read or write only

```tsx
function Controls() {
  const setCount = useSetAtom(countAtom)
  return (
    <button
      onClick={() => setCount(c => c + 1)}
    >
      +1
    </button>
  )
}

function Readout() {
  const count = useAtomValue(countAtom)
  return <p>{count}</p>
}
```
<!-- {: data-highlight="useAtomValue(; useSetAtom("} -->

Split the hooks when a component only reads or only writes: each half skips the other half's re-renders.

See: [useAtom](https://jotai.org/docs/core/use-atom)

## Atoms

### Primitive atoms

#### Define

```ts
const countAtom = atom(0)
const textAtom = atom('hello')
```
<!-- {: data-highlight="atom("} -->

#### Update in a component

```tsx
function Counter() {
  const [count, setCount] = useAtom(countAtom)
  return (
    <span>
      <button onClick={() => setCount(1)}>Set 1</button>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
    </span>
  )
}
```
<!-- {: data-highlight="setCount((c) => c + 1)"} -->

The setter mirrors `useState`, updater functions included. Define atoms outside render, or memoize them: a recreated atom loops forever.

See: [atom](https://jotai.org/docs/core/atom)

### Derived atoms

```ts
const priceAtom = atom(10)
const doubledAtom = atom((get) => get(priceAtom) * 2)
```
<!-- {: data-highlight="(get) => get("} -->

`get` reads a dependency and tracks it, so the read function re-runs when it changes. No cache to invalidate by hand.

See: [atom](https://jotai.org/docs/core/atom)

### Writable derived atoms

```ts
const tempAtom = atom(20)

const fahrenheitAtom = atom(
  (get) => get(tempAtom) * 9 / 5 + 32,
  (get, set, fahrenheit) => {
    set(tempAtom, (fahrenheit - 32) * 5 / 9)
  },
)
```
<!-- {: data-highlight="(get, set, fahrenheit)"} -->

The write function receives the new value and can set any number of atoms. Its `get` reads current values without subscribing, unlike read's tracked `get`.

See: [atom](https://jotai.org/docs/core/atom)

### Action atoms

```ts
const incrementAtom = atom(null, (get, set) =>
  set(countAtom, (c) => c + 1),
)
```
<!-- {: data-highlight="atom(null,"} -->

Write-only atoms pass `null` as the read function, by convention. Call one with `useSetAtom(incrementAtom)` in a handler; nobody reads its value.

See: [atom](https://jotai.org/docs/core/atom)

### Resettable atoms

```tsx
import { RESET, atomWithReset } from 'jotai/utils'

const countAtom = atomWithReset(0)

function ResetButton() {
  const setCount = useSetAtom(countAtom)
  return <button onClick={() => setCount(RESET)}>Reset</button>
}
```
<!-- {: data-highlight="atomWithReset("} -->

Setting `RESET` restores the initial value. `useResetAtom` is the setter-free form; storage and default atoms accept `RESET` too.

See: [atomWithReset](https://jotai.org/docs/utilities/resettable)

## Async atoms

### Fetch in an atom

#### Read

```ts
const userIdAtom = atom(1)

const userAtom = atom(async (get, { signal }) => {
  const res = await fetch(
    `/api/users/${get(userIdAtom)}`,
    { signal },
  )
  return res.json()
})
```
<!-- {: data-highlight="async (get, { signal })"} -->

#### Suspend in a component

```tsx
import { Suspense } from 'react'

function UserName() {
  const user = useAtomValue(userAtom)
  return <p>{user.name}</p>
}

function UserSection() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <UserName />
    </Suspense>
  )
}
```
<!-- {: data-highlight="<Suspense"} -->

The promise suspends the reader; `signal` aborts the stale fetch when a dependency changes. Async write functions work the same way.

See: [async guide](https://jotai.org/docs/guides/async)

### Read without suspending

```tsx
import { unwrap } from 'jotai/utils'

const nameAtom = unwrap(userAtom, (prev) => prev?.name)

function Name() {
  const [name] = useAtom(nameAtom)
  return <p>{name}</p>
}
```
<!-- {: data-highlight="unwrap("} -->

`unwrap` swaps the promise for a sync value or fallback (`undefined` while pending with no fallback), keeping the previous result between refetches. Errors still throw; `useAtomValueRaw` exposes the raw promise.

See: [unwrap](https://jotai.org/docs/utilities/async)

### Refresh async data

```tsx
import { atomWithRefresh } from 'jotai/utils'

const postsAtom = atomWithRefresh(() =>
  fetch('/api/posts').then((r) => r.json()),
)

function PostsList() {
  const [posts, refreshPosts] = useAtom(postsAtom)
  return <button onClick={() => refreshPosts()}>Refresh</button>
}
```
<!-- {: data-highlight="atomWithRefresh("} -->

Calling the setter with no arguments re-runs the read function. Add a write function and arguments are passed to it instead.

See: [atomWithRefresh](https://jotai.org/docs/utilities/resettable)

## Scope and stores

### No Provider needed

```tsx
export default function App() {
  return (
    <main>
      <Counter />
      <Controls />
    </main>
  )
}
```

Provider-less mode uses one default store for the tree. Add a `Provider` only to isolate, reset, or seed values.

See: [Provider](https://jotai.org/docs/core/provider)

### Isolate with a store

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

Each store holds its own atom values: per-request on the server, per test, or per embedded widget. A fresh store is a full reset.

See: [createStore](https://jotai.org/docs/core/store)

### Use the store imperatively

```ts
const store = createStore()
const unsub = store.sub(countAtom, () => {
  console.log(store.get(countAtom))
})

store.set(countAtom, (c) => c + 1)
unsub()
```
<!-- {: data-highlight="store.sub(; store.set("} -->

`get`, `set`, and `sub` work outside React, no DOM needed. Inside atom write functions, use the `get`/`set` parameters instead of store methods.

See: [using store outside React](https://jotai.org/docs/guides/using-store-outside-react)

### Seed initial values

```tsx
import { useHydrateAtoms } from 'jotai/utils'

function Page({ countFromServer }) {
  useHydrateAtoms([[countAtom, countFromServer]])
  const count = useAtomValue(countAtom)
  return <p>{count}</p>
}
```
<!-- {: data-highlight="useHydrateAtoms("} -->

Hydration runs once per store, so later prop changes are ignored. It is a client hook: keep it behind `'use client'` in server-component apps.

See: [useHydrateAtoms](https://jotai.org/docs/utilities/ssr)

## Families, persistence, and defaults

### Atoms per id

```ts
import { atomFamily } from 'jotai-family'

const userAtom = atomFamily((id: number) => atom({ id }))
```
<!-- {: data-highlight="atomFamily("} -->

Each param gets a cached atom with its own value. Params compare with `Object.is`; pass an equality function for objects. Call `remove(param)` to prune ids you no longer need.

See: [atomFamily](https://jotai.org/docs/utilities/family)

### Persist to storage

```tsx
import { atomWithStorage } from 'jotai/utils'

const darkAtom = atomWithStorage('dark-mode', false)

function ThemeToggle() {
  const [dark, setDark] = useAtom(darkAtom)
  return <button onClick={() => setDark(!dark)}>Toggle</button>
}
```
<!-- {: data-highlight="atomWithStorage("} -->

Defaults to JSON in `localStorage`, synced across tabs. `getOnInit: true` in options reads the stored value immediately; `setDark(RESET)` deletes the key.

See: [atomWithStorage](https://jotai.org/docs/utilities/storage)

### Custom storage

```ts
import {
  atomWithStorage,
  createJSONStorage,
} from 'jotai/utils'

const storage = createJSONStorage(() =>
  typeof window !== 'undefined'
    ? window.sessionStorage
    : undefined,
)

const tokenAtom = atomWithStorage('token', '', storage)
```
<!-- {: data-highlight="createJSONStorage("} -->

Swap the backing store for `sessionStorage`, cookies, or React Native's `AsyncStorage`. `JSON.parse` is untyped, so validate shapes you depend on.

See: [createJSONStorage](https://jotai.org/docs/utilities/storage)

### Computed defaults

```ts
import { atomWithDefault } from 'jotai/utils'

const baseAtom = atom(1)
const doubledAtom = atomWithDefault((get) => get(baseAtom) * 2)
```
<!-- {: data-highlight="atomWithDefault("} -->

The atom derives until something sets it; dependencies then stop mattering. Setting `RESET` discards the override and re-derives.

See: [atomWithDefault](https://jotai.org/docs/utilities/resettable)

## Utilities

### Utility atoms
<!-- {: .-full-width} -->

| Utility | Purpose |
| --- | --- |
| `atomWithDefault(read)` | Derived until set; RESET restores |
| `atomWithReset(init)` | Resettable primitive atom |
| `atomWithRefresh(read)` | Re-run read on empty set |
| --- | --- |
| `atomWithLazy(init)` | Initial value on first use |
| `unwrap(atom, fallback?)` | Sync value from async atom |
| `selectAtom(atom, selector)` | Slice with custom equality |
| --- | --- |
| `splitAtom(listAtom, key)` | Per-item atoms for a list |
| `atomWithReducer(init, reducer)` | Reducer-driven updates |
| `atomWithObservable(factory)` | Atom from an Observable |
<!-- {: .-headers} -->

All live in `jotai/utils` (or `jotai/vanilla/utils` without React). Reach for the plain `atom()` forms first; these cover the gaps.

See: [utilities](https://jotai.org/docs/utilities/async)

### Select a slice

```ts
import { selectAtom } from 'jotai/utils'

const personAtom = atom({ name: 'Ada', age: 36 })
const nameAtom = selectAtom(personAtom, (p) => p.name)
```
<!-- {: data-highlight="selectAtom("} -->

The derived atom updates only when the slice changes, by `Object.is` or your equality function. Prefer a plain derived atom when its result is already stable.

See: [selectAtom](https://jotai.org/docs/utilities/select)

### Split a list atom

```ts
import { splitAtom } from 'jotai/utils'

const todosAtom = atom([{ id: 1, task: 'write' }])
const todoAtomsAtom = splitAtom(todosAtom, (t) => t.id)
```
<!-- {: data-highlight="splitAtom("} -->

Each item gets a writable atom that writes back to the list. A key extractor, unique per item, keeps atoms stable when the list reorders.

See: [splitAtom](https://jotai.org/docs/utilities/split)

### React to changes with effects

```ts
import { atomEffect } from 'jotai-effect'

const themeAtom = atom('dark')

export const logEffectAtom = atomEffect((get) => {
  console.log('theme is', get(themeAtom))
})
```
<!-- {: data-highlight="atomEffect("} -->

Effects run on mount and whenever a `get` dependency changes, with cleanup on unmount. Mount one by reading it; `observe()` runs effects on a store outside React.

See: [jotai-effect](https://jotai.org/docs/extensions/effect)

## Testing

### Test through the UI

```tsx
import { Provider } from 'jotai'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

test('increments', async () => {
  render(
    <Provider>
      <Counter />
    </Provider>,
  )
  await userEvent.click(screen.getByRole('button'))
  expect(screen.getByRole('button'))
    .toHaveTextContent('Count: 1')
})
```
<!-- {: data-highlight="userEvent.click("} -->

Treat atoms as an implementation detail and assert on the UI. Wrap each test in a fresh `Provider` so the shared default store cannot leak state between tests.

See: [testing guide](https://jotai.org/docs/guides/testing)

### Seed atoms in tests

```tsx
import { createStore, Provider } from 'jotai'

test('starts at the seeded value', () => {
  const store = createStore()
  store.set(countAtom, 100)

  render(
    <Provider store={store}>
      <Counter />
    </Provider>,
  )
  expect(screen.getByRole('button'))
    .toHaveTextContent('Count: 100')
})
```
<!-- {: data-highlight="store.set(countAtom, 100)"} -->

Seeding a store before render sets the exact starting state. `useHydrateAtoms` accepts the same pairs when a component owns the store.

See: [testing guide](https://jotai.org/docs/guides/testing)

### Test atoms without React

```ts
import { createStore } from 'jotai/vanilla'
import { countAtom, doubledAtom } from './atoms'

test('doubles the count', () => {
  const store = createStore()
  store.set(countAtom, 21)
  expect(store.get(doubledAtom)).toBe(42)
})
```
<!-- {: data-highlight="store.get("} -->

A vanilla store exercises derived and write logic with no DOM. Reserve rendered tests for behavior a user can see.

See: [using store outside React](https://jotai.org/docs/guides/using-store-outside-react)

## Also see

- [React cheatsheet](react) — components, props, and hooks
- [React hooks cheatsheet](react-hooks) — `useState`, effects, and `useContext`
