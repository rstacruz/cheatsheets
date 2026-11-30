---
title: How to structure TanStack Query keys
link_title: TanStack Query keys
subtitle: Name cached queries reliably
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-query
description: "Use `queryKey: ['todo', todoId]` so each item caches separately and `['todos']` still invalidates by prefix."
last_verified_with: "TanStack Query 5.108.4."
tier: t3
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Query keys
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-keys
---

## Query keys
<!-- {: .-snippets} -->

### List keys
<!-- {: .-snippet} -->

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
})
```
<!-- {: data-highlight="['todos']"} -->

**Names a resource.** A flat key suits lists and indexes. See [query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys).

### With variables
<!-- {: .-snippet} -->

```tsx
useQuery({
  queryKey: ['todo', todoId],
  queryFn: () => getTodo(todoId),
})
```
<!-- {: data-highlight="todoId"} -->

**Separates each item.** Changing `todoId` fetches a new cache entry. See [query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys).

### Key factory
<!-- {: .-snippet} -->

```tsx
const todoKeys = {
  all: ['todos'] as const,
  detail: (id: number) => ['todos', id] as const,
}
```
<!-- {: data-highlight="todoKeys"} -->

**Shares one pattern.** Reuse the factory in queries and invalidations. See [query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys).

### Object options
<!-- {: .-snippet} -->

```tsx
useQuery({
  queryKey: ['todos', { page, status }],
  queryFn: () => getTodos({ page, status }),
})
```
<!-- {: data-highlight="{ page, status }"} -->

**Hashes deterministically.** Object key order is ignored; array order is not. See [query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys).
