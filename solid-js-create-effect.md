---
title: How to use createEffect in Solid
link_title: Solid createEffect
subtitle: Effects and cleanup
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
layout: snippet
parent: /solid
description: "Use `createEffect(compute, apply)` in Solid 2: read signals in compute, run side effects in apply, and return cleanup."
last_verified_with: "Solid 2.0.4."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: createEffect
    url: https://docs.solidjs.com/reference/solid-js/reactivity/create-effect
  - title: Avoid unnecessary effects
    url: https://docs.solidjs.com/guides/avoid-unnecessary-effects
---

## Effects
<!-- {: .-snippets} -->

### Run a side effect
<!-- {: .-snippet} -->

```js
createEffect(
  () => userId(),               // compute
  id => console.log('user', id) // apply
)
```
<!-- {: data-highlight="createEffect"} -->

**Tracks the compute phase.** Only reads in the first function subscribe; apply runs untracked after the flush. See [createEffect](https://docs.solidjs.com/reference/solid-js/reactivity/create-effect).

### Return cleanup
<!-- {: .-snippet} -->

```js
createEffect(
  () => roomId(),               // compute
  id => {
    const room = connect(id)
    return () => room.close()   // cleanup
  }
)
```
<!-- {: data-highlight="room.close()"} -->

**Tears down the previous run.** Returned cleanup runs before the next apply and when the owner is disposed. See [createEffect](https://docs.solidjs.com/reference/solid-js/reactivity/create-effect).

### Skip the first run
<!-- {: .-snippet} -->

```js
createEffect(
  () => count(),
  n => log(n),
  { defer: true } // skip first run
)
```
<!-- {: data-highlight="defer: true"} -->

**Defers until a change.** `defer` skips the initial apply, which replaces the old `on(...)` helper. See [EffectOptions](https://docs.solidjs.com/reference/solid-js/reactivity/create-effect).

### Handle errors
<!-- {: .-snippet} -->

```js
createEffect(
  () => loadUser(id()), // compute
  {
    effect: user => render(user), // apply
    error: err => console.error(err)
  }
)
```
<!-- {: data-highlight="error: err"} -->

**Catches compute errors.** Pass `{ effect, error }` in place of the apply function; `error` handles failures from tracked reads, not throws from `effect`. See [EffectBundle](https://docs.solidjs.com/reference/solid-js/reactivity/create-effect).

