---
title: How to disable retries in TanStack Query
link_title: TanStack Query retries
subtitle: Control failed query retries
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-query
description: 'Set `retry: false` on `useQuery` to stop automatic retries; queries retry three times by default.'
last_verified_with: "TanStack Query 5.108.4."
tier: t3
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Query retries
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-retries
  - title: Mutations
    url: https://tanstack.com/query/latest/docs/framework/react/guides/mutations
---

## Retries
<!-- {: .-snippets} -->

### Disable
<!-- {: .-snippet} -->

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
  retry: false,
})
```
<!-- {: data-highlight="retry: false"} -->

**Stops retries.** The query goes straight to its error state. See [query retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries).

### Custom count
<!-- {: .-snippet} -->

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
  retry: (count, error) => {
    const status =
      (error as { status?: number }).status
    return status !== 404 && count < 2
  },
})
```
<!-- {: data-highlight="count < 2"} -->

**Retries selectively.** `count` starts at zero on the first retry. See [query retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries).

### Delay
<!-- {: .-snippet} -->

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
  retryDelay: (attempt) =>
    Math.min(1000 * 2 ** attempt, 30_000),
})
```
<!-- {: data-highlight="retryDelay:"} -->

**Spaces out attempts.** The default doubles from one second, capped at 30 seconds. See [query retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries).

### Mutation retries
<!-- {: .-snippet} -->

```tsx
useMutation({
  mutationFn: addTodo,
  retry: 3,
})
```
<!-- {: data-highlight="retry: 3"} -->

**Retries mutations too.** Mutations never retry by default; `retry` opts in. See [mutations](https://tanstack.com/query/latest/docs/framework/react/guides/mutations).
