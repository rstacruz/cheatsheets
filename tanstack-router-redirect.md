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
<!-- {: data-highlight="beforeLoad"} -->

**Blocks child routes.** The guard needs a child route and a `/login` route that validates `redirect`. See [Authenticated routes](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes).

### Redirect from a loader
<!-- {: .-snippet} -->

```tsx
loader: async ({ params }) => {
  const post = await fetchPost(params.postId)
  if (!post) throw redirect({ to: '/posts' })
  return post
}
```
<!-- {: data-highlight="throw redirect"} -->

**Sends users elsewhere.** Return or throw `redirect()` from a loader. See [redirect](https://tanstack.com/router/latest/docs/framework/react/api/router/redirectFunction).

### Return after login
<!-- {: .-snippet} -->

```tsx
import { useRouter }
  from '@tanstack/react-router'

const router = useRouter()
const search = Route.useSearch()

router.history.push(search.redirect)
```
<!-- {: data-highlight="router.history.push("} -->

**Resumes the original trip.** Push the saved `location.href` into history. See [Authenticated routes](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes).

### Redirect off-site
<!-- {: .-snippet} -->

```tsx
throw redirect({
  href: 'https://example.com',
})
```
<!-- {: data-highlight="href"} -->

**Leaves the app.** Use `href` for external URLs and `to` for internal routes. See [redirect](https://tanstack.com/router/latest/docs/framework/react/api/router/redirectFunction).
