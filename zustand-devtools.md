---
title: How to use Redux DevTools with Zustand
link_title: Inspect state in DevTools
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

### Debug with Redux DevTools
<!-- {: .-snippet} -->

```ts
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

interface ArticleState {
  articles: number
  publish: () => void
}

export const useArticleStore =
  create<ArticleState>()(
    devtools((set) => ({
      articles: 0,
      publish: () =>
        set((s) => ({
          articles: s.articles + 1,
        })),
    })),
  )
```
<!-- {: data-highlight="devtools("} -->

**Shows changes in development.** Install `@redux-devtools/extension` first, then open the browser extension to inspect state. Pass `{ enabled: true }` to force it on in production builds. See [devtools](https://zustand.docs.pmnd.rs/reference/middlewares/devtools).

### Name actions in DevTools
<!-- {: .-snippet} -->

```ts
publish: () =>
  set(
    (s) => ({ articles: s.articles + 1 }),
    false,
    'article/publish',
  ),
```
<!-- {: data-highlight="'article/publish'"} -->

**Labels the entry.** Pass the action name as the third `set` argument so DevTools shows it instead of `anonymous`. See [devtools](https://zustand.docs.pmnd.rs/reference/middlewares/devtools).
