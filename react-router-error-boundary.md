---
title: How to handle route errors in React Router
link_title: React Router error boundaries
subtitle: Catch loader failures
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Set `errorElement` on a route and read the thrown value with `useRouteError()` or `isRouteErrorResponse()`.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Route objects
    url: https://reactrouter.com/start/data/route-object
  - title: React Router cheatsheet
    url: /react-router
---

## Handle route errors
<!-- {: .-snippets} -->

### Attach a boundary
<!-- {: .-snippet} -->

```tsx
createBrowserRouter([
  {
    path: 'teams/:id',
    loader: teamLoader,
    errorElement: <TeamError />
  }
])
```
<!-- {: data-highlight="errorElement"} -->

**Catches loader failures.** Errors bubble to the nearest route with an `errorElement`. See [Route object](https://reactrouter.com/start/data/route-object).

### Render the error
<!-- {: .-snippet} -->

```tsx
export function TeamError() {
  const error = useRouteError()

  if (isRouteErrorResponse(error)) {
    return <p>{error.status}</p>
  }

  throw error
}
```
<!-- {: data-highlight="isRouteErrorResponse("} -->

**Separates responses from bugs.** Thrown responses carry `status` and `data`. See [useRouteError](https://reactrouter.com/api/hooks/useRouteError).

### Throw a 404
<!-- {: .-snippet} -->

```tsx
import { data } from 'react-router'

throw data('Not Found', { status: 404 })
```
<!-- {: data-highlight="data("} -->

**Returns an HTTP-style error.** The boundary receives the response as `error.data`. See [data](https://reactrouter.com/api/utils/data).

### Framework route modules
<!-- {: .-snippet} -->

```tsx
export function ErrorBoundary() {
  const error = useRouteError()
  return <p>{String(error)}</p>
}
```
<!-- {: data-highlight="ErrorBoundary"} -->

**Exports instead of configuring.** Framework modules name the boundary `ErrorBoundary`. See [Route module](https://reactrouter.com/start/framework/route-module).
