---
title: How to add TanStack Router devtools
link_title: TanStack Router devtools
subtitle: Route inspection in dev
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-router
description: "Mount `<TanStackRouterDevtools />` in the root route to inspect matches, params, search and loaders during development."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Devtools
    url: https://tanstack.com/router/latest/docs/framework/react/devtools
  - title: TanStack Router cheatsheet
    url: /tanstack-router
---

## Inspect the router
<!-- {: .-snippets} -->

### Mount in the root route
<!-- {: .-snippet} -->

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

**Connects automatically.** The root route supplies its router instance to the panel. See [Devtools](https://tanstack.com/router/latest/docs/framework/react/devtools).

### Move the panel
<!-- {: .-snippet} -->

```tsx
<TanStackRouterDevtools
  position="bottom-right"
/>
```
<!-- {: data-highlight="position"} -->

**Moves the panel.** The default position is `bottom-left`. See [Devtools](https://tanstack.com/router/latest/docs/framework/react/devtools).

### Show in production
<!-- {: .-snippet} -->

```tsx
import { TanStackRouterDevtoolsInProd }
  from '@tanstack/react-router-devtools'

// in the root route component
<TanStackRouterDevtoolsInProd />
```
<!-- {: data-highlight="<TanStackRouterDevtoolsInProd"} -->

**Opts into a production panel.** The regular devtools component only runs in development. See [Devtools](https://tanstack.com/router/latest/docs/framework/react/devtools).
