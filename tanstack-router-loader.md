---
title: How to load route data in TanStack Router
link_title: TanStack Router loaders
subtitle: Route data loading
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-router
description: "Set `loader: async ({ params }) => fetchPost(params.postId)` on a file route, then read it with `Route.useLoaderData()`."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Data loading
    url: https://tanstack.com/router/latest/docs/framework/react/guide/data-loading
  - title: TanStack Router cheatsheet
    url: /tanstack-router
---

## Load route data
<!-- {: .-snippets} -->

### Attach a loader
<!-- {: .-snippet} -->

```tsx
export const Route = createFileRoute(
  '/posts/$postId',
)({
  loader: async ({ params }) => (
    fetchPost(params.postId)
  ),
  component: Post,
})
```
<!-- {: data-highlight="loader: async"} -->

**Fetches before render.** The loader result is cached for the route. See [Data loading](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading).

### Read in the component
<!-- {: .-snippet} -->

```tsx
function Post() {
  const post = Route.useLoaderData()
  return <h1>{post.title}</h1>
}
```
<!-- {: data-highlight="Route.useLoaderData("} -->

**Infers the result type.** `Route.useLoaderData()` matches this route's loader. See [useLoaderData](https://tanstack.com/router/latest/docs/framework/react/api/router/useLoaderDataHook).

### Depend on search
<!-- {: .-snippet} -->

```tsx
export const Route = createFileRoute('/posts')({
  loaderDeps: ({ search }) => ({
    page: search.page,
  }),
  loader: ({ deps }) => listPosts(deps.page),
})
```
<!-- {: data-highlight="loaderDeps"} -->

**Controls cache keys.** Requires a `validateSearch` that defines `page`; declare only the values the loader reads. See [Data loading](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading).

### Avoid circular imports
<!-- {: .-snippet} -->

```tsx
import { getRouteApi }
  from '@tanstack/react-router'

const route = getRouteApi('/posts/$postId')
const post = route.useLoaderData()
```
<!-- {: data-highlight="getRouteApi("} -->

**Reads data in split files.** `getRouteApi()` needs the route id, not its module. See [getRouteApi](https://tanstack.com/router/latest/docs/framework/react/api/router/getRouteApiFunction).

### Preload on intent
<!-- {: .-snippet} -->

```tsx
<Link
  to="/posts/$postId"
  params={{ postId }}
  preload="intent"
>
  Post
</Link>
```
<!-- {: data-highlight="preload"} -->

**Fetches on hover or focus.** Preloaded data is reused when the link is clicked. See [Preloading](https://tanstack.com/router/latest/docs/framework/react/guide/preloading).
