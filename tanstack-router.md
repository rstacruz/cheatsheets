---
title: TanStack Router
subtitle: Type-safe React routing
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
last_verified_with: "@tanstack/react-router 1.170.46, @tanstack/router-plugin 1.170.0."
tier: t2
fragments:
  - "createRouter"
  - "createFileRoute"
  - "RouterProvider"
  - "routeTree.gen.ts"
  - "<Link to="
  - "activeProps"
  - "params={{"
  - "useNavigate()"
  - "validateSearch"
  - "Route.useSearch"
  - "Route.useParams"
  - "loader: async"
  - "useLoaderData"
  - "beforeLoad"
  - "throw redirect"
  - "<Outlet />"
  - "createRootRoute"
  - "TanStackRouter"
keywords:
  - TanStack Router
  - createFileRoute
  - createRootRouteWithContext
  - loader
  - typed params
  - search params
  - redirect
  - devtools
  - React Router
intro: |
  [TanStack Router](https://tanstack.com/router/latest) is a type-safe router for React with file-based routes, typed params and search, and route loaders.
links:
  - title: Documentation
    url: https://tanstack.com/router/latest/docs/framework/react/overview
  - title: React cheatsheet
    url: /react
  - title: TanStack Query
    url: https://tanstack.com/query/latest
---

## Quick start

### Install

```sh
npm i @tanstack/react-router @tanstack/react-router-devtools
npm i -D @tanstack/router-plugin
```
<!-- {: data-highlight="npm i"} -->

The devtools package is optional; the plugin generates the route tree from files. See: [Installation with Vite](https://tanstack.com/router/latest/docs/framework/react/installation/with-vite)

### Configure Vite

#### vite.config.ts

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

export default defineConfig({
  plugins: [
    tanstackRouter({ autoCodeSplitting: true }),
    react(),
  ],
})
```
<!-- {: data-highlight="tanstackRouter("} -->

The router plugin must come before `react()`. See: [Installation with Vite](https://tanstack.com/router/latest/docs/framework/react/installation/with-vite)

### Create the router

```tsx
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { createRoot } from 'react-dom/client'
import { routeTree } from './routeTree.gen'

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const root = createRoot(document.getElementById('root')!)
root.render(<RouterProvider router={router} />)
```
<!-- {: data-highlight="createRouter("} -->

`Register` makes route paths and params type-safe everywhere. See: [Creating a router](https://tanstack.com/router/latest/docs/framework/react/guide/creating-a-router)

## Route tree

### Root route

#### src/routes/__root.tsx

```tsx
import { createRootRoute, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => (
    <>
      <header>My app</header>
      <Outlet />
    </>
  ),
})
```
<!-- {: data-highlight="createRootRoute("} -->

`<Outlet />` renders the next matching child. See: [Outlets](https://tanstack.com/router/latest/docs/framework/react/guide/outlets)

### Index route

#### src/routes/index.tsx

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: () => <h1>Home</h1>,
})
```
<!-- {: data-highlight="createFileRoute("} -->

Every route file exports a value named `Route`. See: [File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing)

### File names

| File                           | Route id           |
| ------------------------------ | ------------------ |
| `src/routes/index.tsx`         | `/`                |
| `src/routes/posts.tsx`         | `/posts`           |
| `src/routes/posts/$postId.tsx` | `/posts/$postId`   |
| `src/routes/posts/route.tsx`   | `/posts`           |
| `src/routes/_layout.tsx`       | `/_layout`         |
<!-- {: .-headers} -->

The filename supplies the route id; `route.tsx` wraps child routes. See: [File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing)

### Path param files

#### src/routes/posts/$postId.tsx

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/posts/$postId')({
  component: () => <h1>A post</h1>,
})
```
<!-- {: data-highlight="'/posts/$postId'"} -->

`$postId` reads one URL segment into `params.postId`. See: [Path params](https://tanstack.com/router/latest/docs/framework/react/guide/path-params)

### Generated tree

![The root, posts layout, and post route render as three nested regions for /posts/42](/assets/illustrations/tanstack-router-tree.svg "Each route file owns one layer; Outlet marks the seam")
<!-- {: .-figure } -->

```text
src/
├── routeTree.gen.ts   (generated)
└── routes/
    ├── __root.tsx
    ├── index.tsx
    └── posts/
        └── $postId.tsx
```

The plugin writes `routeTree.gen.ts`; do not edit it by hand. See: [File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing)

## Navigation

### Link and params

```tsx
<Link to="/posts">Posts</Link>
<Link to="/posts/$postId" params={{ postId: '42' }}>
  Post 42
</Link>
```
<!-- {: data-highlight="<Link"} -->

Pass params in `params`, never inside `to`. See: [Navigation](https://tanstack.com/router/latest/docs/framework/react/guide/navigation)

### Link with search params

```tsx
<Link to="/search" search={{ q: 'router', page: 2 }}>
  Search
</Link>
```
<!-- {: data-highlight="search={{"} -->

`search` accepts an object or an updater from the previous value. See: [Search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params)

### Active links

```tsx
<Link to="/posts" activeProps={{ className: 'is-active' }}>
  Posts
</Link>
```
<!-- {: data-highlight="activeProps"} -->

`activeProps` applies while the route matches; use `activeOptions={{ exact: true }}` for exact matches. See: [Navigation](https://tanstack.com/router/latest/docs/framework/react/guide/navigation)

### Navigate in code

```tsx
const navigate = useNavigate({ from: '/posts/$postId' })

navigate({ to: '/posts', search: { page: 2 }, replace: true })
```
<!-- {: data-highlight="useNavigate("} -->

`useNavigate({ from })` resolves relative paths; `from` is the route navigation is relative to. Prefer `Link` for clicks. See: [Navigation](https://tanstack.com/router/latest/docs/framework/react/guide/navigation)

## Params and search

### Path params

```tsx
export const Route = createFileRoute('/posts/$postId')({
  component: Post,
})

function Post() {
  const { postId } = Route.useParams()
  return <h1>Post {postId}</h1>
}
```
<!-- {: data-highlight="Route.useParams("} -->

Outside the route file, call `useParams({ from: '/posts/$postId' })`. See: [Path params](https://tanstack.com/router/latest/docs/framework/react/guide/path-params)

### Validate search

```ts
import { z } from 'zod'

const Search = z.object({
  page: z.number().catch(1),
  q: z.string().catch(''),
})

export const Route = createFileRoute('/search')({
  validateSearch: Search,
})
```
<!-- {: data-highlight="validateSearch"} -->

Zod v4 schemas work directly; Zod v3 needs `@tanstack/zod-adapter`. See: [Search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params)

### Read search

```tsx
function Results() {
  const { page, q } = Route.useSearch()
  return <p>Page {page}: {q}</p>
}
```
<!-- {: data-highlight="Route.useSearch("} -->

`Route.useSearch()` returns typed, parsed values. See: [useSearch](https://tanstack.com/router/latest/docs/framework/react/api/router/useSearchHook)

### Update search

```tsx
<Link
  to="/search"
  search={(prev) => ({
    ...prev,
    page: (prev.page ?? 1) + 1,
    q: prev.q ?? '',
  })}
>
  Next
</Link>
```
<!-- {: data-highlight="search={("} -->

Spread `prev`, then default each field before computing the next value. See: [Search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params)

### Splat and optional params

#### Splat

```tsx
export const Route = createFileRoute('/files/$')({
  component: () => <p>Files</p>,
})
```
<!-- {: data-highlight="$"} -->

#### Optional segment

```tsx
export const Route = createFileRoute('/shop/{-$category}')({
  component: () => <p>Shop</p>,
})
```
<!-- {: data-highlight="{-$category}"} -->

`$` matches the rest of the path; `{-$name}` is optional. See: [Path params](https://tanstack.com/router/latest/docs/framework/react/guide/path-params)

## Data loading

### Loader

```tsx
export const Route = createFileRoute('/posts/$postId')({
  loader: async ({ params }) => fetchPost(params.postId),
  component: Post,
})
```
<!-- {: data-highlight="loader: async"} -->

Loaders run before the component renders and cache their result. See: [Data loading](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading)

### Read loader data

```tsx
function Post() {
  const post = Route.useLoaderData()
  return <h1>{post.title}</h1>
}
```
<!-- {: data-highlight="Route.useLoaderData("} -->

The return type follows the loader automatically. See: [useLoaderData](https://tanstack.com/router/latest/docs/framework/react/api/router/useLoaderDataHook)

### Loader deps

```tsx
export const Route = createFileRoute('/posts')({
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: ({ deps }) => listPosts(deps.page),
})
```
<!-- {: data-highlight="loaderDeps"} -->

Declare only the search values the loader reads; including all of `search` re-runs the loader on unrelated changes. See: [Data loading](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading)

### Avoid circular imports

```tsx
import { getRouteApi } from '@tanstack/react-router'

const route = getRouteApi('/posts/$postId')
const post = route.useLoaderData()
```
<!-- {: data-highlight="getRouteApi("} -->

Use `getRouteApi()` in split components so the loader hook does not import the route module. See: [getRouteApi](https://tanstack.com/router/latest/docs/framework/react/api/router/getRouteApiFunction)

### Preload

```tsx
<Link to="/posts/$postId" params={{ postId }} preload="intent">
  Post
</Link>
```
<!-- {: data-highlight="preload"} -->

`preload="intent"` fetches on hover or focus. See: [Preloading](https://tanstack.com/router/latest/docs/framework/react/guide/preloading)

## Guards and redirects

### Protect a layout

#### src/routes/_authenticated.tsx

```tsx
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: ({ context, location }) => {
    if (!context.auth) {
      throw redirect({
        to: '/login',
        search: { redirect: location.href },
      })
    }
  },
})
```
<!-- {: data-highlight="throw redirect"} -->

Give the layout at least one child, and make `/login` validate a `redirect` string. `beforeLoad` runs before child loaders. See: [Authenticated routes](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes)

### Typed context

#### Context type

```tsx
export const Route = createRootRouteWithContext<{
  auth: AuthState | undefined
}>()({
  component: () => <Outlet />,
})
```
<!-- {: data-highlight="createRootRouteWithContext"} -->

#### createRouter

```tsx
const router = createRouter({
  routeTree,
  context: { auth: undefined },
})
```
<!-- {: data-highlight="context"} -->

#### RouterProvider

```tsx
<RouterProvider router={router} context={{ auth }} />
```
<!-- {: data-highlight="context={{ auth }}"} -->

`AuthState` is your own auth type. Hooks cannot run inside `beforeLoad`; pass auth state through context. See: [Router context](https://tanstack.com/router/latest/docs/framework/react/guide/router-context)

### Not found

```tsx
import { createFileRoute, notFound }
  from '@tanstack/react-router'

export const Route = createFileRoute(
  '/posts/$postId',
)({
  loader: async ({ params }) => {
    const post = await fetchPost(params.postId)
    if (!post) throw notFound()
    return post
  },
})
```
<!-- {: data-highlight="throw notFound()"} -->

`notFound()` renders the nearest not-found component. See: [Not found](https://tanstack.com/router/latest/docs/framework/react/guide/not-found-errors)

### Redirect off-site

```tsx
throw redirect({ href: 'https://example.com' })
```
<!-- {: data-highlight="href"} -->

Use `href` for external URLs and `to` for internal routes. See: [redirect](https://tanstack.com/router/latest/docs/framework/react/api/router/redirectFunction)

### Server-side checks

> A route guard hides UI; APIs must still authorize the request on the server.

See: [Authenticated routes](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes)

## Devtools

### Mount in the root route

```tsx
import { TanStackRouterDevtools }
  from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
})
```
<!-- {: data-highlight="<TanStackRouterDevtools"} -->

The root route supplies its router instance to the panel. See: [Devtools](https://tanstack.com/router/latest/docs/framework/react/devtools)

### Move the panel

```tsx
<TanStackRouterDevtools position="bottom-right" />
```
<!-- {: data-highlight="position"} -->

Devtools are dev-only; use `TanStackRouterDevtoolsInProd` to show them in production. See: [Devtools](https://tanstack.com/router/latest/docs/framework/react/devtools)

## Coming from React Router

### API mapping

| React Router             | TanStack Router                  |
| ------------------------ | -------------------------------- |
| `createBrowserRouter()`  | `createRouter({ routeTree })`    |
| `<Outlet />`             | `<Outlet />`                     |
| `useLoaderData()`        | `Route.useLoaderData()`          |
| `useSearchParams()`      | `Route.useSearch()`              |
| `<NavLink>`              | `<Link activeProps={…}>`         |
| `redirect()` in a loader | `throw redirect()` in `loader` or `beforeLoad` |
<!-- {: .-headers} -->

The route tree replaces the JSX `Route` tree. See: [Migrate from React Router](https://tanstack.com/router/latest/docs/framework/react/how-to/migrate-from-react-router)

### Route file mapping

```text
app/routes/posts.$postId.tsx
→ src/routes/posts/$postId.tsx
```

Dots become folders; `$` segments keep their name. See: [File-based routing](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing)

### No direct equivalent

- `action` and `<Form>` have no built-in TanStack Router API.
- Use your mutation layer, then `router.invalidate()`.

Forms and mutations stay outside the router. See: [Comparison](https://tanstack.com/router/latest/docs/framework/react/comparison)

## Also see

### Snippets

- [File routes](./tanstack-router-file-based-routing)
- [Links](./tanstack-router-link)
- [Loaders](./tanstack-router-loader)
- [Search params](./tanstack-router-search-params)
- [Redirects](./tanstack-router-redirect)
- [Nested layouts](./tanstack-router-nested-layouts)
- [Devtools](./tanstack-router-devtools)
- [vs React Router](./tanstack-router-vs-react-router)

### Related

- [React cheatsheet](./react)
- [TanStack Query documentation](https://tanstack.com/query/latest)
