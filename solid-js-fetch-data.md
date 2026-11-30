---
title: How to fetch data in Solid
link_title: Fetch data in Solid
subtitle: Async reads
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
layout: snippet
parent: /solid
description: "Fetch in `createMemo(() => fetchUser(id()))`, read under `<Loading>`, and use `isPending` for held updates in Solid 2."
last_verified_with: "Solid 2.0.4."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Async reactivity
    url: https://docs.solidjs.com/concepts/async-reactivity
  - title: Boundaries
    url: https://docs.solidjs.com/concepts/boundaries
---

## Async data
<!-- {: .-snippets} -->

### Fetch in a memo
<!-- {: .-snippet} -->

```jsx
const user = createMemo(
  () => fetchUser(id())
)

<Loading fallback={<Spinner />}>
  <Profile user={user()} />
</Loading>
```
<!-- {: data-highlight="fetchUser(id())"} -->

**Suspends on first read.** A memo may return a promise; `Loading` shows its fallback until the first answer arrives. See [Async reactivity](https://docs.solidjs.com/concepts/async-reactivity).

### Show a pending update
<!-- {: .-snippet} -->

```jsx
<p class={{ stale: isPending(user) }}>
  {user().name}
</p>
```
<!-- {: data-highlight="isPending(user)"} -->

**Reports a held change.** After the first load, the old value stays visible while the new one loads. See [isPending](https://docs.solidjs.com/reference/solid-js/reactivity/is-pending).

### Handle a failed read
<!-- {: .-snippet} -->

```jsx
<Errored
  fallback={err => <p>{String(err())}</p>}
>
  <Profile user={user()} />
</Errored>
```
<!-- {: data-highlight="Errored"} -->

**Keeps errors local.** The fallback receives an error accessor and a `reset` function for retries. See [Boundaries](https://docs.solidjs.com/concepts/boundaries).

### Refetch after a write
<!-- {: .-snippet} -->

```js
const save = action(function* (name) {
  yield api.save(name)
  refresh(user)
})
```
<!-- {: data-highlight="refresh(user)"} -->

**Re-asks the same question.** A bare refresh is quiet; call `affects(user)` first to show pending state. See [refresh](https://docs.solidjs.com/reference/solid-js/lifecycle-actions/refresh).

### Replace createResource
<!-- {: .-snippet} -->

#### Solid 1

```js
const [user] = createResource(userId, fetchUser)
```
<!-- {: data-highlight="createResource"} -->

#### Solid 2

```js
const user = createMemo(
  () => fetchUser(userId())
)
```
<!-- {: data-highlight="createMemo("} -->

**Moves async into computations.** Replace `.loading` with `<Loading>` for first load and `isPending` for refetch, `.error` with `<Errored>`, and `refetch()` with `refresh()`. See [From Solid 1.x](https://docs.solidjs.com/migration/from-solid-1).
