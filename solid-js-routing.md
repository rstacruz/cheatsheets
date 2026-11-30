---
title: How to set up routing in Solid
link_title: Solid routing
subtitle: Pages and navigation
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
layout: snippet
parent: /solid
description: "Create routes with `createRouter`, use plain `<a>` links, and read `props.params.id` inside JSX in Solid Router 2."
last_verified_with: "@solidjs/router 2.0.1."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Solid Router
    url: https://docs.solidjs.com/routing/solid-router/
  - title: Navigation
    url: https://docs.solidjs.com/routing/solid-router/navigation
---

## Routing
<!-- {: .-snippets} -->

### Define routes
<!-- {: .-snippet} -->

```jsx
export const Router = createRouter({
  routes: [
    { path: '/', component: Home },
    { path: '/users/:id', component: User }
  ]
})
export const { paths } = Router
```
<!-- {: data-highlight="createRouter"} -->

**Creates the tree once.** Build every URL with `paths`, so a renamed route becomes a type error. See [Solid Router](https://docs.solidjs.com/routing/solid-router/).

### Mount the app
<!-- {: .-snippet} -->

```jsx
<Router>
  {props => <main>{props.children}</main>}
</Router>
```
<!-- {: data-highlight="<Router>"} -->

**Keeps the shell mounted.** The function child is the layout; pages change inside `props.children`. See [Solid Router](https://docs.solidjs.com/routing/solid-router/#mount-it-and-add-a-layout).

### Link between pages
<!-- {: .-snippet} -->

```jsx
<a href={paths.users(1)}>User</a>
```
<!-- {: data-highlight="paths.users(1)"} -->

**Navigates without a reload.** Same-origin anchors inside the router switch pages client-side; `paths` types the URL. See [Navigation](https://docs.solidjs.com/routing/solid-router/navigation).

### Read a param
<!-- {: .-snippet} -->

```jsx
function User(props) {
  return <h1>{props.params.id}</h1>
}
```
<!-- {: data-highlight="props.params.id"} -->

**Reads where used.** Components run once, so a param read in the body stays at its first value. See [Read the URL](https://docs.solidjs.com/routing/solid-router/#read-the-url-in-a-page).

### Preload route data
<!-- {: .-snippet} -->

#### Query

```js
const getUser = query(
  id => fetch(`/api/users/${id}`)
    .then(r => r.json()),
  'user'
)
```
<!-- {: data-highlight="query("} -->

#### Preload

```jsx
{
  path: '/users/:id',
  component: User,
  preload: ({ params }) =>
    void getUser(params.id)
}
```
<!-- {: data-highlight="preload:"} -->

**Preloads at route match.** `preloadLinks: intentPreload()` also starts the request on hover. See [Data loading](https://docs.solidjs.com/routing/solid-router/data).
