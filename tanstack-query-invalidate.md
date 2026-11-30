---
title: How to invalidate queries in TanStack Query
link_title: TanStack Query invalidation
subtitle: Refresh stale cached data
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-query
description: "Call `queryClient.invalidateQueries({ queryKey: ['todos'] })` to mark matching queries stale and refetch active ones."
last_verified_with: "TanStack Query 5.108.4."
tier: t3
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Query invalidation
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
  - title: QueryClient reference
    url: https://tanstack.com/query/latest/docs/framework/react/reference/classes/QueryClient
---

## Invalidation
<!-- {: .-snippets} -->

### By prefix
<!-- {: .-snippet} -->

```tsx
queryClient.invalidateQueries({
  queryKey: ['todos'],
})
```
<!-- {: data-highlight="['todos']"} -->

**Matches a prefix.** `['todos']` also invalidates `['todos', { page: 1 }]`. See [query invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

### Exact key
<!-- {: .-snippet} -->

```tsx
queryClient.invalidateQueries({
  queryKey: ['todos'],
  exact: true,
})
```
<!-- {: data-highlight="exact: true"} -->

**Limits the match.** Only the `['todos']` key is invalidated. See [query invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

### Skip the refetch
<!-- {: .-snippet} -->

```tsx
queryClient.invalidateQueries({
  queryKey: ['todos'],
  refetchType: 'none',
})
```
<!-- {: data-highlight="refetchType: 'none'"} -->

**Marks data stale only.** Active queries keep their current data until something else refetches them. See the [QueryClient reference](https://tanstack.com/query/latest/docs/framework/react/reference/classes/QueryClient).
