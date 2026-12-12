---
title: How to fetch data with a Zustand async action
link_title: Zustand async actions
subtitle: Fetch into the store
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /zustand
description: 'Define an `async` action that sets `loading`, awaits `fetch`, then `set`s the result and any error back into the store.'
last_verified_with: "Zustand 5.1.0."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: create
    url: https://zustand.docs.pmnd.rs/reference/apis/create
  - title: Zustand cheatsheet
    url: ./zustand
---

## Async actions
<!-- {: .-snippets} -->

### Load data into the store
<!-- {: .-snippet} -->

```ts
type Bear = { name: string }

type BearState = {
  bears: Bear[]
  loading: boolean
  error: unknown
  fetchBears: () => Promise<void>
}

export const useBearStore =
  create<BearState>()((set) => ({
    bears: [],
    loading: false,
    error: null,
    fetchBears: async () => {
      set({ loading: true })
      const res = await fetch('/api/bears')
      const bears = await res.json()
      set({ bears, loading: false })
    },
  }))
```
<!-- {: data-highlight="fetchBears: async"} -->

**Loads on demand.** Call `fetchBears()` from a component or effect; the store holds the result. See [create](https://zustand.docs.pmnd.rs/reference/apis/create).

### Store errors and stop loading
<!-- {: .-snippet} -->

```ts
fetchBears: async () => {
  set({ loading: true, error: null })
  try {
    const res = await fetch('/api/bears')
    if (!res.ok) throw new Error('fail')
    set({ bears: await res.json() })
  } catch (error) {
    set({ error })
  } finally {
    set({ loading: false })
  }
},
```
<!-- {: data-highlight="set({ error })"} -->

**Records failures.** Put the error in state and clear `loading` in `finally` so the UI never stalls. See [create](https://zustand.docs.pmnd.rs/reference/apis/create).
