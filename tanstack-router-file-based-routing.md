---
title: How to set up file routes in TanStack Router
link_title: TanStack Router file routes
subtitle: Routes from filenames
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-router
description: "Call `tanstackRouter()` before `react()` in Vite, then export `Route` from files under `src/routes/`."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: File-based routing
    url: https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing
  - title: TanStack Router cheatsheet
    url: /tanstack-router
---

## Set up file routes
<!-- {: .-snippets} -->

### Configure Vite
<!-- {: .-snippet} -->

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter }
  from '@tanstack/router-plugin/vite'

export default defineConfig({
  plugins: [
    tanstackRouter(),
    react(),
  ],
})
```
<!-- {: data-highlight="tanstackRouter("} -->

**Registers the plugin.** It must come before `react()` so generated routes are available. See [Installation with Vite](https://tanstack.com/router/latest/docs/framework/react/installation/with-vite).

### Add the root route
<!-- {: .-snippet} -->

#### src/routes/__root.tsx

```tsx
import { createRootRoute, Outlet }
  from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => <Outlet />,
})
```
<!-- {: data-highlight="createRootRoute("} -->

**Adds shared chrome.** The root route renders the first `<Outlet />`. See [Outlets](https://tanstack.com/router/latest/docs/framework/react/guide/outlets).

### Add an index route
<!-- {: .-snippet} -->

#### src/routes/index.tsx

```tsx
import { createFileRoute }
  from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: () => <h1>Home</h1>,
})
```
<!-- {: data-highlight="createFileRoute("} -->

**Matches the root URL.** Each route file exports a value named `Route`. See [File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing).

### Add a path param route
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

**Matches one segment.** `$postId` becomes a typed `params.postId`. See [Path params](https://tanstack.com/router/latest/docs/framework/react/guide/path-params).

### Create the router
<!-- {: .-snippet} -->

#### src/main.tsx

```tsx
import { routeTree }
  from './routeTree.gen'

const router = createRouter({ routeTree })
```
<!-- {: data-highlight="routeTree.gen"} -->

**Wires up generated routes.** The plugin writes `routeTree.gen.ts`; do not edit it by hand. See [Creating a router](https://tanstack.com/router/latest/docs/framework/react/guide/creating-a-router).
