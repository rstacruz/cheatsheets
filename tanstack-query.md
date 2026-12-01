---
title: TanStack Query
subtitle: Async state and cache management
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
last_verified_with: "TanStack Query 5.108.4."
tier: t2
fragments:
  - "useQuery"
  - "queryKey:"
  - "useMutation"
  - "queryFn:"
  - "staleTime:"
  - "gcTime:"
  - "enabled:"
  - "retry: 3"
  - "retryDelay:"
  - "['todos']"
  - "mutate("
  - "setQueryData"
  - "onMutate:"
  - "dehydrate("
  - "exact: true"
  - "cancelQueries("
keywords: [React Query, TanStack Query, useQuery, useMutation, query keys]
intro: |
  [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview) manages server state in React: fetching, caching, retries and invalidation. This reference targets v5.
links:
  - title: TanStack Query documentation
    url: https://tanstack.com/query/latest/docs/framework/react/overview
  - title: Important defaults
    url: https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults
---

## Quick start
<!-- {: .-three-column} -->

### Install

```sh
pnpm add @tanstack/react-query
```
<!-- {: data-highlight="pnpm add @tanstack/react-query"} -->

Installs the React package; see the [quick start](https://tanstack.com/query/latest/docs/framework/react/quick-start).

### Provide the client

```tsx
const queryClient = new QueryClient()

<QueryClientProvider
  client={queryClient}
>
  <Todos />
</QueryClientProvider>
```
<!-- {: data-highlight="QueryClientProvider"} -->

One client per app, shared through context. See the [quick start](https://tanstack.com/query/latest/docs/framework/react/quick-start).

### Fetch data

```tsx
const { data, isPending } = useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
})
```
<!-- {: data-highlight="useQuery"} -->

Caches by key and refetches stale data. See the [quick start](https://tanstack.com/query/latest/docs/framework/react/quick-start).

## Fetching

### Query keys

```tsx
useQuery({ queryKey: ['todo', 5], queryFn: () => getTodo(5) })
```
<!-- {: data-highlight="queryKey"} -->

Keys are arrays and must include every variable the query function uses. See [query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys).

### Variables in keys

```tsx
useQuery({
  queryKey: ['todos', { page, status }],
  queryFn: () => getTodos({ page, status }),
})
```
<!-- {: data-highlight="{ page, status }"} -->

Object key order is ignored; array order matters. See [query keys](https://tanstack.com/query/latest/docs/framework/react/guides/query-keys).

### Conditional queries

```tsx
useQuery({
  queryKey: ['todo', todoId],
  queryFn: () => getTodo(todoId),
  enabled: Boolean(todoId),
})
```
<!-- {: data-highlight="enabled:"} -->

A disabled query does not fetch automatically. See [disabling queries](https://tanstack.com/query/latest/docs/framework/react/guides/disabling-queries).

### Loading and error states

```tsx
const { data, error, isPending, isFetching } =
  useQuery({ queryKey: ['todos'], queryFn: getTodos })
```
<!-- {: data-highlight="isFetching"} -->

`isPending` means no cached data yet; `isFetching` includes background refetches. See the [useQuery reference](https://tanstack.com/query/latest/docs/framework/react/reference/useQuery).

## Mutations

### useMutation

```tsx
const mutation = useMutation({ mutationFn: addTodo })

mutation.mutate({ title: 'Do Laundry' })
```
<!-- {: data-highlight="useMutation"} -->

Pass variables to `mutate` as one value or object. See [mutations](https://tanstack.com/query/latest/docs/framework/react/guides/mutations).

### Invalidate after success

```tsx
const queryClient = useQueryClient()

useMutation({
  mutationFn: addTodo,
  onSuccess: () =>
    queryClient.invalidateQueries({ queryKey: ['todos'] }),
})
```
<!-- {: data-highlight="invalidateQueries"} -->

Returning the promise keeps the mutation pending until the refetch finishes. See [invalidations from mutations](https://tanstack.com/query/latest/docs/framework/react/guides/invalidations-from-mutations).

### Optimistic updates

```tsx
const queryClient = useQueryClient()

useMutation({
  mutationFn: updateTodo,
  onMutate: async (todo) => {
    await queryClient.cancelQueries({ queryKey: ['todos'] })
    const previous = queryClient.getQueryData(['todos'])
    queryClient.setQueryData(['todos'], (old) =>
      old.map((t) => (t.id === todo.id ? todo : t)))
    return { previous }
  },
  onError: (_err, _todo, ctx) =>
    queryClient.setQueryData(['todos'], ctx.previous),
  onSettled: () =>
    queryClient.invalidateQueries({ queryKey: ['todos'] }),
})
```
<!-- {: data-highlight="onMutate; onError; onSettled"} -->

Cancel refetches, snapshot the cache, then roll back on error. See [optimistic updates](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates).

## Query invalidation

### Prefix matching

```tsx
queryClient.invalidateQueries({ queryKey: ['todos'] })
```
<!-- {: data-highlight="['todos']"} -->

Matches `['todos']` and `['todos', { page: 1 }]`, but not `['todo', 5]`. See [query invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

### Exact matches

```tsx
queryClient.invalidateQueries({
  queryKey: ['todos'],
  exact: true,
})
```
<!-- {: data-highlight="exact: true"} -->

`exact: true` skips queries with extra key segments. See [query invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

### Predicate filters

```tsx
queryClient.invalidateQueries({
  predicate: (query) =>
    query.queryKey[0] === 'todos' && query.state.dataUpdatedAt > 0,
})
```
<!-- {: data-highlight="predicate:"} -->

A predicate selects queries a key prefix cannot express. See [query invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation).

## Caching
<!-- {: .-three-column} -->

### staleTime

![A stale query refetches on mount or focus, while inactive data is collected when gcTime expires](/assets/illustrations/tanstack-query-cache.svg "Freshness and cache lifetime run on separate clocks")
<!-- {: .-figure } -->

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
  staleTime: 60_000,
})
```
<!-- {: data-highlight="staleTime:"} -->

Data stays fresh for 60 seconds; invalidation still refetches it. See [important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults).

### gcTime

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
  gcTime: 5 * 60_000,
})
```
<!-- {: data-highlight="gcTime:"} -->

Unused entries are removed after five minutes by default. See [important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults).

### Global defaults

```tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 2,
    },
  },
})
```
<!-- {: data-highlight="defaultOptions:"} -->

Per-query options override these defaults. See [important defaults](https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults).

## Retries

### Retry counts

```tsx
useQuery({ queryKey: ['todos'], queryFn: getTodos, retry: 3 })
```
<!-- {: data-highlight="retry: 3"} -->

Queries retry three times by default; mutations never retry unless configured. See [query retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries).

### Disable retries

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
  retry: false,
})
```
<!-- {: data-highlight="retry: false"} -->

Disable built-in retries for non-idempotent or fast-failing requests. See [query retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries).

### Retry delay

```tsx
useQuery({
  queryKey: ['todos'],
  queryFn: getTodos,
  retryDelay: (attempt) =>
    Math.min(1000 * 2 ** attempt, 30_000),
})
```
<!-- {: data-highlight="retryDelay:"} -->

The default delay doubles from one second and caps at 30 seconds. See [query retries](https://tanstack.com/query/latest/docs/framework/react/guides/query-retries).

## Server rendering

### Per-request client

```tsx
const [queryClient] = useState(
  () => new QueryClient({
    defaultOptions: { queries: { staleTime: 60_000 } },
  }),
)
```
<!-- {: data-highlight="useState("} -->

Never share a module-level client across requests. See [server rendering](https://tanstack.com/query/latest/docs/framework/react/guides/ssr).

### Prefetch and dehydrate

```tsx
const queryClient = new QueryClient()

await queryClient.query({
  queryKey: ['posts'],
  queryFn: getPosts,
})

const state = dehydrate(queryClient)
```
<!-- {: data-highlight="queryClient.query(; dehydrate("} -->

Prefetch on the server and serialize the cache into the response. See [server rendering](https://tanstack.com/query/latest/docs/framework/react/guides/ssr).

### Hydrate on the client

```tsx
<HydrationBoundary state={state}>
  <Posts />
</HydrationBoundary>
```
<!-- {: data-highlight="HydrationBoundary"} -->

With a non-zero `staleTime`, `useQuery` reads hydrated data without an immediate refetch. See [server rendering](https://tanstack.com/query/latest/docs/framework/react/guides/ssr).

## Devtools

### Install devtools

```sh
pnpm add -D @tanstack/react-query-devtools
```
<!-- {: data-highlight="pnpm add -D @tanstack/react-query-devtools"} -->

The package is excluded from production bundles by default. See [devtools](https://tanstack.com/query/latest/docs/framework/react/devtools).

### Floating panel

```tsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

<ReactQueryDevtools initialIsOpen={false} />
```
<!-- {: data-highlight="<ReactQueryDevtools"} -->

Mount near the app root, inside the provider. See [devtools](https://tanstack.com/query/latest/docs/framework/react/devtools).

## Also see

- [React cheatsheet](./react)
- [React hooks cheatsheet](./react-hooks)
