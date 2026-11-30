---
title: How to redirect in TanStack Router
link_title: TanStack Router redirects
subtitle: Guards and redirects
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
layout: snippet
description: "Throw `redirect({ to: '/login', search: { redirect: location.href } })` from `beforeLoad` to guard a route and return after login."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Authenticated routes
    url: https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes
  - title: TanStack Router cheatsheet
    url: /tanstack-router
---

## Redirect from routes
<!-- {: .-snippets} -->

### Guard a layout
<!-- {: .-snippet} -->

```tsx
export const Route = createFileRoute(
  '/_authenticated',
)({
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

**Blocks child routes.** `beforeLoad` on a pathless layout runs before its children. See [Authenticated routes](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes).

### Redirect from a loader
<!-- {: .-snippet} -->

```tsx
loader: async ({ params }) => {
  const post = await fetchPost(params.postId)
  if (!post) throw redirect({ to: '/posts' })
  return post
}
```
<!-- {: data-highlight="to: '/posts'"} -->

**Sends users elsewhere.** The redirect must be thrown, not returned. See [redirect](https://tanstack.com/router/latest/docs/framework/react/api/router/redirectFunction).

### Return after login
<!-- {: .-snippet} -->

```tsx
const { redirect } = Route.useSearch()

navigate({ to: redirect, replace: true })
```
<!-- {: data-highlight="navigate("} -->

**Resumes the original trip.** Read the saved path from the login route's search params. See [Navigation](https://tanstack.com/router/latest/docs/framework/react/guide/navigation).

### Redirect off-site
<!-- {: .-snippet} -->

```tsx
throw redirect({
  href: 'https://example.com',
})
```
<!-- {: data-highlight="href"} -->

**Leaves the app.** Use `href` for external URLs and `to` for internal routes. See [redirect](https://tanstack.com/router/latest/docs/framework/react/api/router/redirectFunction).
