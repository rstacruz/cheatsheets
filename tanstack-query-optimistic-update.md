---
title: How to do optimistic updates in TanStack Query
link_title: TanStack Query optimistic updates
subtitle: Update the cache before mutations
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
description: 'Use `onMutate` with `setQueryData` to update the cache before a mutation, then roll back in `onError`.'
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

### Via variables
<!-- {: .-snippet} -->

```tsx
const { isPending, variables } = useMutation({
  mutationFn: addTodo,
  onSettled: () =>
    queryClient.invalidateQueries({
      queryKey: ['todos'],
    }),
})
```
<!-- {: data-highlight="variables"} -->

**Shows a pending row.** Render `variables` while `isPending`; no rollback is needed. See [optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates).

### Via cache
<!-- {: .-snippet} -->

```tsx
useMutation({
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
