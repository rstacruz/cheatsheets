---
title: Zustand
subtitle: Small React state manager
logo: { src: /assets/logos/zustand.svg, mono: true }
category: JavaScript frameworks
created_at: 2026-12-13
updated: 2026-12-13
last_verified_at: 2026-12-13
last_verified_with: "Zustand 5.1.0."
tier: t2
fragments:
  - "create"
  - "useArticleStore"
  - "state.articles"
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

export const useArticleStore = create((set) => ({
  articles: 0,
  publish: () =>
    set((state) => ({ articles: state.articles + 1 })),
  unpublishAll: () => set({ articles: 0 }),
}))
```
<!-- {: data-highlight="create((set)"} -->

`create` returns a hook; `set` shallow-merges the partial state you return into the store.

See: [create](https://zustand.docs.pmnd.rs/reference/apis/create)

### Read state in a component

```tsx
function ArticleCounter() {
  const articles = useArticleStore((state) => state.articles)
  return <h1>{articles} articles published</h1>
}
```
<!-- {: data-highlight="useArticleStore((state)"} -->

The component re-renders only when the selected `articles` value changes.

See: [Introduction](https://zustand.docs.pmnd.rs/learn/getting-started/introduction)

### Update state from anywhere

```ts
useArticleStore.getState().publish()
useArticleStore.setState({ articles: 5 })

// one-off snapshot, not reactive
const articles = useArticleStore.getState().articles
```
<!-- {: data-highlight="useArticleStore.setState("} -->

Actions are plain functions on the state, so they work in event handlers, async code, and tests.

See: [useStore](https://zustand.docs.pmnd.rs/reference/hooks/use-store)

## Selectors and rendering

### Select multiple fields

```tsx
import { useShallow } from 'zustand/react/shallow'

const { articles, comments } = useArticleStore(
  useShallow((state) => ({
    articles: state.articles,
    comments: state.comments,
  })),
)
```
<!-- {: data-highlight="useShallow("} -->

Wrap selectors that build a new object or array, or they re-render on every store change.

See: [useShallow](https://zustand.docs.pmnd.rs/reference/hooks/use-shallow)

### Derive values in selectors

```tsx
function TotalComments() {
  const totalComments = useArticleStore(
    (state) => state.articles * state.commentsPerArticle,
  )
  return <div>{totalComments} comments in total</div>
}
```
<!-- {: data-highlight="state.articles * state.commentsPerArticle"} -->

Compute derived values in the selector instead of storing duplicates that can drift.

See: [Derived state](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

## Actions and updates
<!-- {: .-three-column} -->

### Define actions with set and get

```js
export const useArticleStore = create(
  (set, get) => ({
    articles: 0,
    publish: () =>
      set((state) => ({
        articles: state.articles + 1,
      })),
    isPopular: () => get().articles > 10,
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
  tags: [...state.tags, 'draft'],
}))
```
<!-- {: data-highlight="...state.tags,"} -->

`set` merges only the top level, so replace nested objects and arrays with new ones instead of mutating them.

See: [Updating state](https://zustand.docs.pmnd.rs/learn/guides/updating-state)

### Add a reset action

```js
const initialState = {
  articles: 0,
  comments: 0,
}

export const useArticleStore = create(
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
  useArticleStore.subscribe(
    (state) =>
      console.log(state.articles),
  )

unsubscribe()
```
<!-- {: data-highlight=".subscribe("} -->

The listener receives the whole state on every change; use `subscribeWithSelector` to listen to one field.

See: [subscribeWithSelector](https://zustand.docs.pmnd.rs/reference/middlewares/subscribe-with-selector)

## Async actions

### Fetch data into the store

```ts
interface ArticleListState {
  articles: { title: string }[]
  loading: boolean
  error: unknown
  fetchArticles: () => Promise<void>
}

export const useArticleListStore =
  create<ArticleListState>()((set) => ({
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
<!-- {: data-highlight="fetchArticles: async"} -->

Trigger this action from an event handler or an effect; the store holds `loading`, the result, and any error.

See: [create](https://zustand.docs.pmnd.rs/reference/apis/create), [fetch data into a store](./zustand-async-store)

### Handle fetch errors

```ts
fetchArticles: async () => {
  set({ loading: true, error: null })
  try {
    const res = await fetch('/api/articles')
    if (!res.ok) throw new Error('Request failed')
    set({ articles: await res.json() })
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
interface ArticleState {
  articles: number
  publish: () => void
}

export const useArticleStore = create<ArticleState>()((set) => ({
  articles: 0,
  publish: () =>
    set((state) => ({ articles: state.articles + 1 })),
}))
```
<!-- {: data-highlight="create<ArticleState>()("} -->

The curried `create<T>()(...)` form lets TypeScript infer `set` and the selector types.

See: [Beginner TypeScript](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

### Extract the store type

```ts
import type { ExtractState } from 'zustand'
import { useArticleStore } from './store'

type ArticleState = ExtractState<
  typeof useArticleStore
>
```
<!-- {: data-highlight="ExtractState<"} -->

Use the extracted type for props, tests, or helpers that read the store without importing its creator.

See: [Beginner TypeScript](https://zustand.docs.pmnd.rs/learn/guides/beginner-typescript)

## Middleware

### Middleware at a glance
<!-- {: .-full-width} -->

```ts
export const useArticleStore = create<ArticleState>()(
  persist((set) => ({ articles: 0 }), {
    name: 'article-store',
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

export const useArticleStore = create<ArticleState>()(
  persist(
    (set) => ({
      articles: 0,
      publish: () =>
        set((s) => ({ articles: s.articles + 1 })),
    }),
    { name: 'article-store' },
  ),
)
```
<!-- {: data-highlight="persist("} -->

`name` is the storage key; persistence defaults to `localStorage` and rehydrates on load.

See: [Persisting store data](https://zustand.docs.pmnd.rs/reference/integrations/persisting-store-data), [persist state to localStorage](./zustand-persist-localstorage)

### Persist selected fields

```ts
{
  name: 'article-store',
  partialize: (state) => ({
    articles: state.articles,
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
  articles: 0,
  publish: () =>
    set((s) => ({ articles: s.articles + 1 })),
}))
```
<!-- {: data-highlight="devtools("} -->

Install `@redux-devtools/extension` first; devtools is on in development only. Name actions with `set(partial, false, 'article/publish')`.

See: [devtools](https://zustand.docs.pmnd.rs/reference/middlewares/devtools), [name actions in DevTools](./zustand-devtools)

### Mutate drafts with Immer

```ts
import { immer } from 'zustand/middleware/immer'

interface ArticleState {
  article: { views: number }
  recordView: () => void
}

immer((set) => ({
  article: { views: 0 },
  recordView: () =>
    set((state) => {
      state.article.views += 1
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
  articles: 0,
  publish: () =>
    set((s) => ({ articles: s.articles + 1 })),
}))

useArticleStore.subscribe(
  (state) => state.articles,
  (articles) => console.log(articles),
)
```
<!-- {: data-highlight="subscribeWithSelector("} -->

The listener runs only when the selected field changes, unlike the whole-state `subscribe`.

See: [subscribeWithSelector](https://zustand.docs.pmnd.rs/reference/middlewares/subscribe-with-selector)

### Infer types with combine

```ts
import { combine } from 'zustand/middleware'

export const useArticleStore = create(
  combine({ articles: 0 }, (set) => ({
    publish: () =>
      set((s) => ({ articles: s.articles + 1 })),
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
  useArticleStore.setState(
    useArticleStore.getInitialState(),
    true,
  )
})
```
<!-- {: data-highlight="getInitialState()"} -->

Pass `true` to replace the whole state, actions included, with the initial snapshot. For an in-app reset action, see Add a reset action.

See: [Testing](https://zustand.docs.pmnd.rs/learn/guides/testing), [reset Zustand stores in tests](./zustand-testing-reset)

### Test actions without React

```ts
import { useArticleStore } from './store'

test('publish adds one article', () => {
  useArticleStore.getState().publish()
  expect(useArticleStore.getState().articles).toBe(1)
})
```
<!-- {: data-highlight=".getState("} -->

Call actions through `getState()` and assert the next state; no rendering setup is needed.

See: [Testing](https://zustand.docs.pmnd.rs/learn/guides/testing)
