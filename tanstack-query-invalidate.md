---
title: How to invalidate queries in TanStack Query
link_title: TanStack Query invalidation
subtitle: Refresh stale cached data
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
description: 'Call `queryClient.invalidateQueries({ queryKey: ["todos"] })` to mark matching queries stale and refetch active ones.'
last_verified_with: "TanStack Query 5.108.4."
tier: t3
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Query invalidation
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
  - title: Mutations
    url: https://tanstack.com/query/latest/docs/framework/react/guides/mutations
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
<!-- {: data-highlight="queryKey:"} -->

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

### After a mutation
<!-- {: .-snippet} -->

```tsx
useMutation({
  mutationFn: addTodo,
  onSuccess: () =>
    queryClient.invalidateQueries({
      queryKey: ['todos'],
    }),
})
```
<!-- {: data-highlight="onSuccess:"} -->

**Refetches active queries.** Return the promise to keep the mutation pending. See [mutations](https://tanstack.com/query/latest/docs/framework/react/guides/mutations).
