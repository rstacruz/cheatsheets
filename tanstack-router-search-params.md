---
title: How to validate TanStack Router search params
link_title: TanStack Router search params
subtitle: Type-safe URL state
logo: { set: simple-icons, name: tanstack }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-router
description: "Use `validateSearch: Search` to parse URL state, read it with `Route.useSearch()`, and write it with `search={{ page: 2, q: 'router' }}`."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Search params
    url: https://tanstack.com/router/latest/docs/framework/react/guide/search-params
  - title: TanStack Router cheatsheet
    url: /tanstack-router
---

## Validate search params
<!-- {: .-snippets} -->

### Define a schema
<!-- {: .-snippet} -->

```ts
import { z } from 'zod'

const Search = z.object({
  page: z.number().catch(1),
  q: z.string().catch(''),
})

export const Route = createFileRoute('/search')({
  validateSearch: Search,
})
```
<!-- {: data-highlight="validateSearch"} -->

**Parses the query string.** Zod v4 schemas work directly; Zod v3 needs `@tanstack/zod-adapter`. See [Search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params).

### Read typed values
<!-- {: .-snippet} -->

```tsx
function Results() {
  const { page, q } = Route.useSearch()
  return <p>Page {page}: {q}</p>
}
```
<!-- {: data-highlight="Route.useSearch("} -->

**Returns parsed values.** Numbers survive a URL round trip. See [useSearch](https://tanstack.com/router/latest/docs/framework/react/api/router/useSearchHook).

### Write from a link
<!-- {: .-snippet} -->

```tsx
<Link
  to="/search"
  search={{ page: 2, q: 'router' }}
>
  Page 2
</Link>
```
<!-- {: data-highlight="search={{"} -->

**Writes search state.** `Link` accepts a value or a function of the previous search. See [Navigation](https://tanstack.com/router/latest/docs/framework/react/guide/navigation).

### Increment with the previous value
<!-- {: .-snippet} -->

```tsx
<Link
  to="/search"
  search={(prev) => ({
    ...prev,
    page: (prev.page ?? 1) + 1,
    q: prev.q ?? '',
  })}
>
  Next
</Link>
```
<!-- {: data-highlight="search={("} -->

**Updates one field.** Spread `prev`, but default optional values before doing arithmetic. See [Search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params).

### Read outside the route
<!-- {: .-snippet} -->

```tsx
const { page } = useSearch({
  from: '/search',
})
```
<!-- {: data-highlight="useSearch("} -->

**Targets a route by id.** `from` is required when the hook is outside the route file. See [useSearch](https://tanstack.com/router/latest/docs/framework/react/api/router/useSearchHook).
