---
title: How to load route data in React Router
link_title: React Router loaders
subtitle: Fetch data before rendering
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Use `loader: ({ params }) => getTeam(params.teamId)` with `useLoaderData()` to fetch route data before rendering.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Data loading
    url: https://reactrouter.com/start/data/data-loading
  - title: React Router cheatsheet
    url: /react-router
---

## Load route data
<!-- {: .-snippets} -->

### Attach a loader
<!-- {: .-snippet} -->

```tsx
createBrowserRouter([
  {
    path: 'teams/:teamId',
    loader: ({ params }) => (
      getTeam(params.teamId)
    ),
    Component: Team
  }
])
```
<!-- {: data-highlight="loader:"} -->

**Runs before render.** The loader result is keyed to the matched route. See [Data loading](https://reactrouter.com/start/data/data-loading).

### Read in the component
<!-- {: .-snippet} -->

```tsx
const team = useLoaderData()

return <h1>{team.name}</h1>
```
<!-- {: data-highlight="useLoaderData("} -->

**Reads the nearest loader.** Data mode exposes the result through this hook. See [useLoaderData](https://reactrouter.com/api/hooks/useLoaderData).

### Use framework props
<!-- {: .-snippet} -->

```tsx
export default function Team({
  loaderData
}: Route.ComponentProps) {
  return <h1>{loaderData.name}</h1>
}
```
<!-- {: data-highlight="Route.ComponentProps"} -->

**Infers the result type.** Framework route modules pass typed `loaderData` as a prop. See [Route modules](https://reactrouter.com/start/framework/route-module).

### Throw a 404
<!-- {: .-snippet} -->

```tsx
import { data } from 'react-router'

if (!team) {
  throw data('Not Found', {
    status: 404
  })
}
```
<!-- {: data-highlight="data("} -->

**Renders the error boundary.** A thrown response reaches the nearest `errorElement`. See [Route object](https://reactrouter.com/start/data/route-object).
