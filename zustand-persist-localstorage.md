---
title: How to persist Zustand state to localStorage
link_title: Persist state to localStorage
subtitle: Save state across reloads
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /zustand
description: 'Wrap the store creator with `persist` and a unique `name` to save state to localStorage and rehydrate it on load.'
last_verified_with: "Zustand 5.1.0."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: Persisting store data
    url: https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data
  - title: Zustand cheatsheet
    url: ./zustand
---

## Persisting state
<!-- {: .-snippets} -->

### Persist a store
<!-- {: .-snippet} -->

```ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type BearStore = { bears: number }

export const useBearStore =
  create<BearStore>()(
    persist(() => ({ bears: 0 }), {
      name: 'bear-store',
    }),
  )
```
<!-- {: data-highlight="persist("} -->

**Saves to localStorage.** The `name` option is the storage key, and saved state merges back on load. See [Persisting store data](https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data).

### Persist selected fields
<!-- {: .-snippet} -->

```ts
persist(
  (set) => ({
    bears: 0,
    loading: false,
  }),
  {
    name: 'bear-store',
    partialize: (state) => ({
      bears: state.bears,
    }),
  },
)
```
<!-- {: data-highlight="partialize:"} -->

**Stores only `bears`.** `partialize` picks the fields to serialize, so transient state like `loading` is never saved. See [persist](https://zustand.docs.pmnd.rs/reference/middlewares/persist).

### Clear or rehydrate storage
<!-- {: .-snippet} -->

```ts
await useBearStore.persist.rehydrate()

useBearStore.persist.clearStorage()
```
<!-- {: data-highlight="persist.rehydrate(; persist.clearStorage("} -->

**Replays stored state.** `rehydrate()` reloads from storage; `clearStorage()` removes the saved value. See [persist](https://zustand.docs.pmnd.rs/reference/middlewares/persist).
