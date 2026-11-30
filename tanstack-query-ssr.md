---
title: How to prefetch TanStack Query data in SSR
link_title: TanStack Query SSR
subtitle: Hydrate server-fetched data
logo: { set: icon-park-outline, name: database-code }
category: JavaScript frameworks
layout: snippet
parent: /tanstack-query
description: "Use `await queryClient.query({ queryKey: ['posts'], queryFn: getPosts })` on the server, then dehydrate and hydrate."
last_verified_with: "TanStack Query 5.108.4."
tier: t3
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Server rendering and hydration
    url: https://tanstack.com/query/latest/docs/framework/react/guides/ssr
---

## Server rendering
<!-- {: .-snippets} -->

### Prefetch
<!-- {: .-snippet} -->

```tsx
const queryClient = new QueryClient()

await queryClient.query({
  queryKey: ['posts'],
  queryFn: getPosts,
})

const state = dehydrate(queryClient)
```
<!-- {: data-highlight="queryClient.query("} -->

**Serializes prefetched data.** Pass `state` along with the rendered page. See [server rendering](https://tanstack.com/query/latest/docs/framework/react/guides/ssr).

### Per-request client
<!-- {: .-snippet} -->

```tsx
const [queryClient] = useState(
  () => new QueryClient({
    defaultOptions: {
      queries: { staleTime: 60_000 },
    },
  }),
)
```
<!-- {: data-highlight="useState("} -->

**Avoids leaking data.** Each request gets its own cache. See [server rendering](https://tanstack.com/query/latest/docs/framework/react/guides/ssr).

### Hydrate
<!-- {: .-snippet} -->

```tsx
<HydrationBoundary state={state}>
  <Posts />
</HydrationBoundary>
```
<!-- {: data-highlight="HydrationBoundary"} -->

**Reuses server data.** `useQuery` starts with prefetched results. See [server rendering](https://tanstack.com/query/latest/docs/framework/react/guides/ssr).

### Pages router
<!-- {: .-snippet} -->

```tsx
export async function getServerSideProps() {
  const queryClient = new QueryClient()
  await queryClient.query({
    queryKey: ['posts'],
    queryFn: getPosts,
  })
  return {
    props: { state: dehydrate(queryClient) },
  }
}
```
<!-- {: data-highlight="getServerSideProps"} -->

**Hydrates a route.** Pages router loaders return dehydrated state as props. See [server rendering](https://tanstack.com/query/latest/docs/framework/react/guides/ssr).
