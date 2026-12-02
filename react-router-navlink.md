---
title: How to style active links in React Router
link_title: React Router active links
subtitle: NavLink states
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Use `<NavLink>` with a `className` callback and `end` to mark only the exact URL as active.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Navigating
    url: https://reactrouter.com/start/framework/navigating
  - title: React Router cheatsheet
    url: /react-router
---

## Style active links
<!-- {: .-snippets} -->

### Class callback
<!-- {: .-snippet} -->

```tsx
<NavLink
  to='/teams'
  className={({ isActive }) => (
    isActive ? 'active' : ''
  )}
>
  Teams
</NavLink>
```
<!-- {: data-highlight="isActive"} -->

**Applies a class when matched.** Without a callback, `NavLink` adds `active` automatically. See [NavLink](https://reactrouter.com/start/framework/navigating#navlink).

### Exact match
<!-- {: .-snippet} -->

```tsx
<NavLink to='/teams' end>Teams</NavLink>
```
<!-- {: data-highlight="end"} -->

**Matches one URL only.** Without `end`, `/teams` also matches `/teams/42`. See [NavLink](https://reactrouter.com/api/components/NavLink).

### Pending state
<!-- {: .-snippet} -->

```tsx
<NavLink
  to='/teams'
  className={({ isPending }) => (
    isPending ? 'pending' : ''
  )}
>
  Teams
</NavLink>
```
<!-- {: data-highlight="isPending"} -->

**Shows in-flight navigation.** `isPending` is available in Data and Framework modes. See [NavLink](https://reactrouter.com/api/components/NavLink).

### Prefetch a route
<!-- {: .-snippet} -->

```tsx
<Link to='/reports' prefetch='intent'>
  Reports
</Link>
```
<!-- {: data-highlight="prefetch='intent'"} -->

**Loads before the click.** `prefetch` is a Framework mode feature. See [prefetch](https://reactrouter.com/api/components/Link).
