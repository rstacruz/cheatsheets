---
title: How to redirect in React Router
link_title: React Router redirects
subtitle: Loaders and actions
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Return `redirect("/login")` from a loader or action to send a 302; use `useNavigate()` for event-driven redirects.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Navigating
    url: https://reactrouter.com/start/framework/navigating
  - title: React Router cheatsheet
    url: /react-router
---

## Redirect requests
<!-- {: .-snippets} -->

### Guard a loader
<!-- {: .-snippet} -->

```tsx
export async function loader({
  request
}) {
  const user = await getUser(request)

  if (!user) return redirect('/login')

  return { user }
}
```
<!-- {: data-highlight="return redirect("} -->

**Stops the load.** A redirect response skips the route component entirely. See [redirect](https://reactrouter.com/api/utils/redirect).

### Redirect after create
<!-- {: .-snippet} -->

```tsx
export async function action({
  request
}) {
  const project = await createProject(request)

  return redirect(`/projects/${project.id}`)
}
```
<!-- {: data-highlight="redirect(`/projects/${project.id}`)"} -->

**Opens the new record.** Actions commonly redirect after a successful write. See [Actions](https://reactrouter.com/start/data/actions).

### Choose a status
<!-- {: .-snippet} -->

```tsx
return redirect('/new', { status: 301 })
```
<!-- {: data-highlight="status: 301"} -->

**Marks a permanent move.** The default status is 302. See [redirect](https://reactrouter.com/api/utils/redirect).

### Navigate from a component
<!-- {: .-snippet} -->

```tsx
const navigate = useNavigate()

navigate('/dashboard', { replace: true })
```
<!-- {: data-highlight="useNavigate("} -->

**Handles client-side events.** `redirect()` belongs in loaders and actions; components use `navigate`. See [useNavigate](https://reactrouter.com/api/hooks/useNavigate).
