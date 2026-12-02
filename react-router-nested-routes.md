---
title: How to nest routes with Outlet in React Router
link_title: React Router nested routes
subtitle: Layouts and child routes
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Add `children` to a route and render `<Outlet />` in the parent; use `index: true` for the parent URL.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Routing
    url: https://reactrouter.com/start/data/routing
  - title: React Router cheatsheet
    url: /react-router
---

## Nest routes
<!-- {: .-snippets} -->

### Add child routes
<!-- {: .-snippet} -->

```tsx
createBrowserRouter([
  {
    path: 'dashboard',
    Component: Dashboard,
    children: [
      { path: 'settings',
        Component: Settings }
    ]
  }
])
```
<!-- {: data-highlight="children"} -->

**Extends the parent path.** This config matches `/dashboard/settings`. See [Nested routes](https://reactrouter.com/start/data/routing#nested-routes).

### Render the parent
<!-- {: .-snippet} -->

```tsx
export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Outlet />
    </div>
  )
}
```
<!-- {: data-highlight="<Outlet />"} -->

**Places the child.** The matched child renders where `<Outlet />` sits. See [Outlet](https://reactrouter.com/api/components/Outlet).

### Default child
<!-- {: .-snippet} -->

```tsx
{ index: true, Component: Home }
```
<!-- {: data-highlight="index: true"} -->

**Renders at the parent URL.** Index routes cannot have children of their own. See [Index routes](https://reactrouter.com/start/data/routing#index-routes).

### Pathless layout
<!-- {: .-snippet} -->

```tsx
{
  Component: MarketingLayout,
  children: [
    { path: 'contact',
      Component: Contact }
  ]
}
```
<!-- {: data-highlight="Component: MarketingLayout"} -->

**Groups routes without a path.** Omit `path` on a layout route. See [Layout routes](https://reactrouter.com/start/data/routing#layout-routes).

### Framework config
<!-- {: .-snippet} -->

```ts
layout('./marketing.tsx', [
  index('./home.tsx'),
  route('contact', './contact.tsx')
])
```
<!-- {: data-highlight="layout("} -->

**Uses route helpers.** `layout()` nests children without changing their paths. See [Framework routing](https://reactrouter.com/start/framework/routing#layout-routes).
