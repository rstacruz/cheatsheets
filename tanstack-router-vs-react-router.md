---
title: TanStack Router vs React Router
link_title: Router vs React Router
subtitle: Routing model differences
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-router
description: "Use `createRouter({ routeTree })` for a generated typed tree, versus `createBrowserRouter(routes)` for a route object tree in React Router."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Comparison
    url: https://tanstack.com/router/latest/docs/framework/react/comparison
  - title: Migrate from React Router
    url: https://tanstack.com/router/latest/docs/framework/react/how-to/migrate-from-react-router
  - title: TanStack Router cheatsheet
    url: /tanstack-router
---

## Compare routers
<!-- {: .-snippets} -->

### Router setup
<!-- {: .-snippet} -->

#### TanStack Router

```tsx
createRouter({ routeTree })
```
<!-- {: data-highlight="createRouter("} -->

#### React Router

```tsx
createBrowserRouter(routes)
```

**Uses a typed tree.** TanStack Router generates `routeTree` from files; React Router builds a route object tree. See [Migration guide](https://tanstack.com/router/latest/docs/framework/react/how-to/migrate-from-react-router).

### Search params
<!-- {: .-snippet} -->

#### TanStack Router

```tsx
Route.useSearch()
```
<!-- {: data-highlight="Route.useSearch("} -->

#### React Router

```tsx
useSearchParams()
```

**Parses values by schema.** TanStack Router validates search params and infers their types. See [Search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params).

### Route loaders
<!-- {: .-snippet} -->

#### TanStack Router

```tsx
loader: async ({ params }) => (
  fetchPost(params.postId)
)
```
<!-- {: data-highlight="loader:"} -->

#### React Router

```tsx
loader: ({ params }) => (
  fetchPost(params.postId)
)
```

**Both load before render.** TanStack Router adds stale-time loader caching; both routers support prefetching. See [Data loading](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading).

### Forms and actions
<!-- {: .-snippet} -->

```tsx
// React Router only
<Form method="post" action="/posts" />
```
<!-- {: data-highlight="<Form"} -->

**No built-in form API.** TanStack Router leaves mutations to your data layer, then you can call `router.invalidate()`. See [Comparison](https://tanstack.com/router/latest/docs/framework/react/comparison).

### Route file layout
<!-- {: .-snippet} -->

```text
app/routes/posts.$postId.tsx
→ src/routes/posts/$postId.tsx
```
<!-- {: data-highlight="$postId"} -->

**Dots become folders.** Move route files under `src/routes/` and let the plugin generate the tree. See [File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing).
