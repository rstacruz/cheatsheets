---
title: How to fetch data with an async atom in Jotai
link_title: Jotai async atoms
subtitle: Fetch with Suspense
logo: { set: icon-park-outline, name: refresh }
category: JavaScript frameworks
layout: snippet
parent: /jotai
description: 'Fetch inside `atom(async (get, { signal }) => ...)` and read with `useAtomValue` under `<Suspense>`; changes refetch.'
created_at: 2026-12-13
updated: 2026-12-13
last_verified_with: "Jotai 3.1.0."
links:
  - title: Async guide
    url: https://jotai.org/docs/guides/async
  - title: Jotai cheatsheet
    url: /jotai
---

## Async atoms
<!-- {: .-snippets} -->

### Fetch from a dependency atom
<!-- {: .-snippet} -->

```ts
const userIdAtom = atom(1)

const userAtom = atom(
  async (get, { signal }) => {
    const id = get(userIdAtom)
    const res = await fetch(
      `/api/users/${id}`,
      { signal },
    )
    return res.json()
  },
)
```
<!-- {: data-highlight="async (get, { signal })"} -->

**Fetches when dependencies change.** Passing `signal` to `fetch` aborts the stale request when the id changes mid-flight. See [async guide](https://jotai.org/docs/guides/async).

### Read it under Suspense
<!-- {: .-snippet} -->

```tsx
import { Suspense } from 'react'

function UserName() {
  const user = useAtomValue(userAtom)
  return <p>{user.name}</p>
}

function Section() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <UserName />
    </Suspense>
  )
}
```
<!-- {: data-highlight="<Suspense"} -->

**Suspends until resolved.** The reader shows the fallback while pending; pair it with an error boundary, because a rejected fetch throws on read. See [async guide](https://jotai.org/docs/guides/async).

### Read a sync fallback with unwrap
<!-- {: .-snippet} -->

```ts
import { unwrap } from 'jotai/utils'

const nameAtom = unwrap(
  userAtom,
  (prev) => prev?.name ?? '…',
)
```
<!-- {: data-highlight="unwrap("} -->

**Keeps the previous value.** `unwrap` returns the fallback while pending and the last resolved name during refetches, so the UI never suspends. See [unwrap](https://jotai.org/docs/utilities/async).
