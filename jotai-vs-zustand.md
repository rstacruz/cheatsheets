---
title: Jotai vs Zustand — how to choose
link_title: Jotai vs Zustand
subtitle: Atoms vs a single store
logo: { set: icon-park-outline, name: contrast }
category: JavaScript frameworks
layout: snippet
parent: /jotai
description: 'Pick Jotai for many small derivable atoms, each read where used; pick Zustand for one flat store with actions beside the data.'
created_at: 2026-12-13
updated: 2026-12-13
last_verified_with: "Jotai 3.1.0, Zustand 5.1.0."
links:
  - title: Jotai comparison
    url: https://jotai.org/docs/basics/comparison
  - title: Jotai cheatsheet
    url: /jotai
---

## Choosing between them
<!-- {: .-snippets} -->

### Jotai: many small atoms
<!-- {: .-snippet} -->

```tsx
import { atom, useAtomValue } from 'jotai'

const countAtom = atom(0)
const doubledAtom = atom(
  (get) => get(countAtom) * 2,
)

function Counter() {
  const doubled = useAtomValue(doubledAtom)
  return <p>{doubled}</p>
}
```
<!-- {: data-highlight="(get) => get("} -->

**Derives per atom.** Each piece of state is its own atom, reads recompute from tracked dependencies, and components subscribe at atom granularity. See [atom](https://jotai.org/docs/core/atom).

### Zustand: one store with actions
<!-- {: .-snippet} -->

```tsx
import { create } from 'zustand'

interface CounterState {
  count: number
  inc: () => void
}

export const useCounterStore =
  create<CounterState>()((set) => ({
    count: 0,
    inc: () =>
      set((s) => ({ count: s.count + 1 })),
  }))
```
<!-- {: data-highlight="create<CounterState>()"} -->

**Keeps mutations in the store.** Actions live beside the data and run from anywhere, not just components holding a setter. See [Zustand docs](https://zustand.docs.pmnd.rs/).

### Read outside React
<!-- {: .-snippet} -->

#### Jotai

```ts
console.log(store.get(countAtom))
```
<!-- {: data-highlight="store.get("} -->

#### Zustand

```ts
console.log(useCounterStore.getState().count)
```
<!-- {: data-highlight="getState().count"} -->

**Both escape components.** Jotai reads through its store; Zustand reads through `getState()`. Choose on state shape first, tooling second. See [Jotai comparison](https://jotai.org/docs/basics/comparison).
