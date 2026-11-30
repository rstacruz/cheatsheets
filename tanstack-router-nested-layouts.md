---
title: How to build nested layouts in TanStack Router
link_title: TanStack Router nested layouts
subtitle: Shared layouts
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-router
description: "Wrap child routes in a `route.tsx` file and render `<Outlet />`; pathless layouts use an underscore prefix, like `_authenticated.tsx`."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Outlets
    url: https://tanstack.com/router/latest/docs/framework/react/guide/outlets
  - title: TanStack Router cheatsheet
    url: /tanstack-router
---

## Build layouts
<!-- {: .-snippets} -->

### Wrap sibling routes
<!-- {: .-snippet} -->

#### src/routes/posts/route.tsx

```tsx
import { createFileRoute, Outlet }
  from '@tanstack/react-router'

export const Route = createFileRoute('/posts')({
  component: () => (
    <div>
      <h1>Posts</h1>
      <Outlet />
    </div>
  ),
})
```
<!-- {: data-highlight="<Outlet"} -->

**Wraps child routes.** A `route.tsx` file is the layout for child route files. See [Outlets](https://tanstack.com/router/latest/docs/framework/react/guide/outlets).

### Add a child route
<!-- {: .-snippet} -->

#### src/routes/posts/$postId.tsx

```tsx
export const Route = createFileRoute(
  '/posts/$postId',
)({
  component: () => <h1>Post</h1>,
})
```
<!-- {: data-highlight="$postId"} -->

**Renders inside the layout.** The route path is `/posts/$postId`, so URLs use a real post id. See [File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing).

### Add a pathless layout
<!-- {: .-snippet} -->

#### src/routes/_authenticated.tsx

```tsx
import { createFileRoute, Outlet }
  from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated',
)({
  component: () => <Outlet />,
})
```
<!-- {: data-highlight="_authenticated"} -->

**Keeps the URL unchanged.** Pathless layouts group routes; add at least one child so the plugin generates a tree. See [File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing).
