---
title: How to create a link in TanStack Router
link_title: TanStack Router links
subtitle: Type-safe navigation
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-router
description: "Use `<Link to=\"/posts/$postId\" params={{ postId: '42' }}>` to build a typed URL, and `activeProps` to style the active link."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Navigation
    url: https://tanstack.com/router/latest/docs/framework/react/guide/navigation
  - title: TanStack Router cheatsheet
    url: /tanstack-router
---

## Build links
<!-- {: .-snippets} -->

### Navigate to a route
<!-- {: .-snippet} -->

```tsx
<Link to="/posts">Posts</Link>
```
<!-- {: data-highlight="<Link"} -->

**Builds an internal URL.** `to` is checked against the registered route tree. See [Navigation](https://tanstack.com/router/latest/docs/framework/react/guide/navigation).

### Pass path params
<!-- {: .-snippet} -->

```tsx
<Link
  to="/posts/$postId"
  params={{ postId: '42' }}
>
  Post 42
</Link>
```
<!-- {: data-highlight="params={{"} -->

**Fills path params.** Never interpolate params into `to`. See [Path params](https://tanstack.com/router/latest/docs/framework/react/guide/path-params).

### Pass search params
<!-- {: .-snippet} -->

```tsx
<Link to="/search" search={{ q: 'router' }}>
  Search
</Link>
```
<!-- {: data-highlight="search={{"} -->

**Adds typed query values.** `search` also accepts an updater from the previous value. See [Search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params).

### Style the active link
<!-- {: .-snippet} -->

```tsx
<Link
  to="/posts"
  activeProps={{ className: 'is-active' }}
>
  Posts
</Link>
```
<!-- {: data-highlight="activeProps"} -->

**Marks the current route.** Matching is prefix-based unless `activeOptions={{ exact: true }}`. See [Navigation](https://tanstack.com/router/latest/docs/framework/react/guide/navigation).

### Navigate in code
<!-- {: .-snippet} -->

```tsx
const navigate = useNavigate()

navigate({ to: '/posts', replace: true })
```
<!-- {: data-highlight="navigate("} -->

**Navigates from an event handler.** `replace: true` swaps the history entry instead of pushing. See [useNavigate](https://tanstack.com/router/latest/docs/framework/react/api/router/useNavigateHook).
