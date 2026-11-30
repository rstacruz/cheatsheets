---
title: How to roll back an optimistic update in TanStack Query
link_title: TanStack Query optimistic rollback
subtitle: Restore cached data on failure
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-query
description: 'Use `onMutate` to snapshot the cache and `onError` to restore it when a mutation fails.'
last_verified_with: "TanStack Query 5.108.4."
tier: t3
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Optimistic updates
    url: https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
---

## Optimistic updates
<!-- {: .-snippets} -->

### Snapshot and restore
<!-- {: .-snippet} -->

```tsx
useMutation({
  mutationKey: ['updateTodo'],
  mutationFn: updateTodo,
  onMutate: async (todo) => {
    await queryClient.cancelQueries({
      queryKey: ['todos'],
    })
    const previous =
      queryClient.getQueryData(['todos'])
    queryClient.setQueryData(['todos'], (old) =>
      old.map((t) =>
        t.id === todo.id ? todo : t))
    return { previous }
  },
  onError: (_err, _todo, ctx) =>
    queryClient.setQueryData(
      ['todos'], ctx.previous,
    ),
  onSettled: () =>
    queryClient.invalidateQueries({
      queryKey: ['todos'],
    }),
})
```
<!-- {: data-highlight="onMutate; onError; onSettled"} -->

**Rolls back on error.** Snapshot in `onMutate`, restore in `onError`, then refetch. See [optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates).

### Pending UI
<!-- {: .-snippet} -->

```tsx
const { isPending, variables } = useMutation({
  mutationKey: ['updateTodo'],
  mutationFn: updateTodo,
  onSettled: () =>
    queryClient.invalidateQueries({
      queryKey: ['todos'],
    }),
})
```
<!-- {: data-highlight="variables"} -->

**Shows a pending row.** Render `variables` while `isPending`; no rollback is needed. See [optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates).

### Across components
<!-- {: .-snippet} -->

```tsx
const pending = useMutationState({
  filters: {
    mutationKey: ['updateTodo'],
    status: 'pending',
  },
  select: (m) => m.state.variables,
})
```
<!-- {: data-highlight="useMutationState"} -->

**Shows pending values globally.** Other components read variables from the same mutation key. See [optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates).
