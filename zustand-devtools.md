---
title: How to use Redux DevTools with Zustand
link_title: Zustand Redux DevTools
subtitle: Inspect store changes visually
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /zustand
description: 'Wrap the creator with `devtools` from `zustand/middleware` after installing `@redux-devtools/extension` to inspect and time-travel store changes.'
last_verified_with: "Zustand 5.1.0."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: devtools
    url: https://zustand.docs.pmnd.rs/reference/middlewares/devtools
  - title: Zustand cheatsheet
    url: ./zustand
---

## Redux DevTools
<!-- {: .-snippets} -->

### Enable DevTools
<!-- {: .-snippet} -->

```ts
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export const useBearStore = create(
  devtools((set) => ({
    bears: 0,
    increase: () =>
      set((s) => ({ bears: s.bears + 1 })),
  })),
)
```
<!-- {: data-highlight="devtools("} -->

**Shows every change.** Install `@redux-devtools/extension` first, then open the browser extension to inspect state. See [devtools](https://zustand.docs.pmnd.rs/reference/middlewares/devtools).

### Name actions in DevTools
<!-- {: .-snippet} -->

```ts
increase: () =>
  set(
    (s) => ({ bears: s.bears + 1 }),
    false,
    'bear/increase',
  ),
```
<!-- {: data-highlight="'bear/increase'"} -->

**Labels the entry.** Pass the action name as the third `set` argument so DevTools shows it instead of `anonymous`. See [devtools](https://zustand.docs.pmnd.rs/reference/middlewares/devtools).
