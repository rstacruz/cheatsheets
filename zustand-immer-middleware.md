---
title: How to use Immer middleware in Zustand
link_title: Mutate drafts with Immer
subtitle: Mutate drafts, stay immutable
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /zustand
description: 'Wrap the creator with `immer` from `zustand/middleware/immer` so `set` receives a draft you can mutate instead of copying nested state by hand.'
last_verified_with: "Zustand 5.1.0."
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
links:
  - title: immer
    url: https://zustand.docs.pmnd.rs/reference/middlewares/immer
  - title: Zustand cheatsheet
    url: ./zustand
---

## Immer drafts
<!-- {: .-snippets} -->

### Mutate a nested draft
<!-- {: .-snippet} -->

```ts
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

interface ArticleState {
  article: { views: number }
  recordView: () => void
}

export const useArticleStore =
  create<ArticleState>()(
    immer((set) => ({
      article: { views: 0 },
      recordView: () =>
        set((s) => {
          s.article.views += 1
        }),
    })),
  )
```
<!-- {: data-highlight="immer("} -->

**Mutates the draft.** Install `immer` with zustand first. See [immer](https://zustand.docs.pmnd.rs/reference/middlewares/immer).

### Update a draft after await
<!-- {: .-snippet} -->

```ts
recordViewAsync: async () => {
  const res = await fetch('/api/views')
  const data = await res.json()
  set((s) => {
    s.article.views = data.views
  })
},
```
<!-- {: data-highlight="s.article.views = data.views"} -->

**Writes after `await`.** The draft is created when `set` runs, so fetched values can mutate it directly. See [Immer middleware](https://zustand.docs.pmnd.rs/reference/integrations/immer-middleware).
