---
title: How to fetch data with a Zustand async action
link_title: Fetch data with Zustand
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

### Fetch data into the store
<!-- {: .-snippet} -->

```js
export const useArticleStore = create((set) => ({
  articles: [],
  loading: false,
  fetchArticles: async () => {
    set({ loading: true })
    const res = await fetch('/api/articles')
    const articles = await res.json()
    set({ articles, loading: false })
  },
}))
```
<!-- {: data-highlight="fetchArticles: async"} -->

**Loads on demand.** Trigger it from an event handler for user actions, or an effect on mount. See [create](https://zustand.docs.pmnd.rs/reference/apis/create).

### Handle fetch errors
<!-- {: .-snippet} -->

```ts
fetchArticles: async () => {
  set({ loading: true, error: null })
  try {
    const res = await fetch('/api/articles')
    if (!res.ok) throw new Error('fail')
    set({ articles: await res.json() })
  } catch (error) {
    set({ error })
  } finally {
    set({ loading: false })
  }
},
```
<!-- {: data-highlight="set({ error })"} -->

**Records failures.** Put the error in state and clear `loading` in `finally` so the UI never stalls. See [create](https://zustand.docs.pmnd.rs/reference/apis/create).

### Type the fetch action
<!-- {: .-snippet} -->

```ts
type Article = { title: string }

type ArticleState = {
  articles: Article[]
  loading: boolean
  error: unknown
  fetchArticles: () => Promise<void>
}

export const useArticleStore =
  create<ArticleState>()((set) => ({
    articles: [],
    loading: false,
    error: null,
    fetchArticles: async () => {
      set({ loading: true })
      const res = await fetch('/api/articles')
      const articles = await res.json()
      set({ articles, loading: false })
    },
  }))
```
<!-- {: data-highlight="create<ArticleState>()("} -->

**Types every field.** The curried form checks each `set` call against the interface. See [Beginner TypeScript](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript).
