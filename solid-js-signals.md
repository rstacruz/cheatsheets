---
title: How to use signals in Solid
link_title: Solid signals
subtitle: Reactive values
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
layout: snippet
parent: /solid
description: "Call `createSignal(0)` for a getter and setter; read with `count()` and write with `setCount(c => c + 1)` in Solid."
last_verified_with: "Solid 2.0.4."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: createSignal
    url: https://docs.solidjs.com/reference/solid-js/reactivity/create-signal
  - title: flush
    url: https://docs.solidjs.com/reference/solid-js/reactivity/flush
---

## Signals
<!-- {: .-snippets} -->

### Read and write
<!-- {: .-snippet} -->

```js
const [count, setCount] = createSignal(0)

count() // 0
setCount(1)
setCount(c => c + 1)
```
<!-- {: data-highlight="createSignal"} -->

**Creates a reactive value.** Reads track in JSX, memos, and effects; writes queue until the next microtask. See [createSignal](https://docs.solidjs.com/reference/solid-js/reactivity/create-signal).

### Apply writes now
<!-- {: .-snippet} -->

```js
setCount(2)
flush()
count() // 2
```
<!-- {: data-highlight="flush()"} -->

**Flushes the queue.** A read right after a setter returns the last committed value until the queue drains. See [flush](https://docs.solidjs.com/reference/solid-js/reactivity/flush).

### Derive a value
<!-- {: .-snippet} -->

```js
const doubled = createMemo(
  () => count() * 2
)
```
<!-- {: data-highlight="createMemo("} -->

**Caches a computation.** The memo recomputes only when `count()` changes. See [createMemo](https://docs.solidjs.com/reference/solid-js/reactivity/create-memo).

### Override a derivation
<!-- {: .-snippet} -->

```js
const [name, setName] = createSignal(
  () => user().name
)
setName('Ada')
```
<!-- {: data-highlight="setName("} -->

**Writes over a derived default.** A local write lasts until the source recomputes. See [createSignal](https://docs.solidjs.com/reference/solid-js/reactivity/create-signal).

