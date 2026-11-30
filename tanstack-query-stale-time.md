---
title: How to set staleTime in TanStack Query
link_title: TanStack Query staleTime
subtitle: Freshness window for queries
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-query
description: 'Use `staleTime: 60_000` to keep TanStack Query data fresh for one minute; invalidation still refetches it.'
last_verified_with: "TanStack Query 5.108.4."
tier: t3
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Important defaults
    url: https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults
---

## Freshness
<!-- {: .-snippets} -->

### Per query
<!-- {: .-snippet} -->

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
  staleTime: 60_000,
})
```
<!-- {: data-highlight="staleTime:"} -->

**Keeps data fresh.** Mounts and focus changes skip refetching for one minute. See [important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults).

### Global default
<!-- {: .-snippet} -->

```tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000 },
  },
})
```
<!-- {: data-highlight="defaultOptions:"} -->

**Applies to all queries.** A per-query `staleTime` overrides this default. See [important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults).

### Static data
<!-- {: .-snippet} -->

```tsx
useQuery({
  queryKey: ['config'],
  queryFn: getConfig,
  staleTime: 'static',
})
```
<!-- {: data-highlight="'static'"} -->

**Never refetches.** `'static'` also blocks invalidation; use `Infinity` when manual invalidation must still work. See [important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults).
