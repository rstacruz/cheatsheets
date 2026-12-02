---
title: How to navigate programmatically in React Router
link_title: React Router navigation
subtitle: useNavigate recipes
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Call `useNavigate()` after an event; use `navigate(-1)` to go back and `{ replace: true }` to skip a history entry.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: useNavigate
    url: https://reactrouter.com/api/hooks/useNavigate
  - title: React Router cheatsheet
    url: /react-router
---

## Navigate from code
<!-- {: .-snippets} -->

### Go to a route
<!-- {: .-snippet} -->

```tsx
const navigate = useNavigate()

navigate('/dashboard')
```
<!-- {: data-highlight="navigate("} -->

**Moves after an event.** Reserve `useNavigate` for actions the user did not click a link for. See [useNavigate](https://reactrouter.com/api/hooks/useNavigate).

### Replace history
<!-- {: .-snippet} -->

```tsx
navigate('/login', { replace: true })
```
<!-- {: data-highlight="replace: true"} -->

**Drops the old entry.** Back will return to the page before `/login`, not to the form. See [useNavigate](https://reactrouter.com/api/hooks/useNavigate).

### Go back
<!-- {: .-snippet} -->

```tsx
navigate(-1)
```
<!-- {: data-highlight="navigate(-1)"} -->

**Steps through history.** Negative numbers move back; positive numbers move forward. See [useNavigate](https://reactrouter.com/api/hooks/useNavigate).

### Pass state
<!-- {: .-snippet} -->

```tsx
navigate('/settings', {
  state: { from: 'header' }
})
```
<!-- {: data-highlight="state:"} -->

**Carries context.** Read it on the destination with `useLocation().state`. See [useLocation](https://reactrouter.com/api/hooks/useLocation).

### Redirect during loading
<!-- {: .-snippet} -->

```tsx
import { redirect } from 'react-router'

return redirect('/login')
```
<!-- {: data-highlight="redirect("} -->

**Stops the request.** Use `redirect()` inside loaders and actions, not inside a component. See [Navigating](https://reactrouter.com/start/framework/navigating#redirect).
