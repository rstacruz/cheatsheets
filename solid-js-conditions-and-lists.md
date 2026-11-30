---
title: How to render lists and conditions in Solid
link_title: Solid lists and conditions
subtitle: JSX control flow
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
layout: snippet
parent: /solid
description: "Use `<Show when={user()}>` for a condition and `<For each={items()}>` for a list; read narrowed values inside JSX."
last_verified_with: "Solid 2.0.4."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Show
    url: https://docs.solidjs.com/reference/solid-js/components-jsx/show
  - title: For
    url: https://docs.solidjs.com/reference/solid-js/components-jsx/for
---

## Control flow
<!-- {: .-snippets} -->

### Show a condition
<!-- {: .-snippet} -->

```jsx
<Show when={user()} fallback={<Login />}>
  {u => <Greeting name={u().name} />}
</Show>
```
<!-- {: data-highlight="Show"} -->

**Renders a truthy branch.** The function child gets an accessor; `keyed` passes the value and remounts on identity changes. See [Show](https://docs.solidjs.com/reference/solid-js/components-jsx/show).

### Key a list by id
<!-- {: .-snippet} -->

```jsx
<For
  each={todos()}
  keyed={t => t.id}
  fallback={<p>Empty</p>}
>
  {todo => <li>{todo().text}</li>}
</For>
```
<!-- {: data-highlight="keyed={t => t.id}"} -->

**Keeps rows across refetches.** A key function matches new objects to existing rows by `id`. See [For](https://docs.solidjs.com/reference/solid-js/components-jsx/for).

### Key a list by position
<!-- {: .-snippet} -->

```jsx
<For each={rows()} keyed={false}>
  {(row, i) => <li>{i}: {row().name}</li>}
</For>
```
<!-- {: data-highlight="keyed={false}"} -->

**Reuses rows by index.** `keyed={false}` replaces `Index`: the item is an accessor and the index is a number. See [For](https://docs.solidjs.com/reference/solid-js/components-jsx/for).

### Branch on a value
<!-- {: .-snippet} -->

```jsx
<Switch fallback={<NotFound />}>
  <Match when={state() === 'loading'}>
    <Spinner />
  </Match>
  <Match when={state() === 'ready'}>
    <Page />
  </Match>
</Switch>
```
<!-- {: data-highlight="Switch; Match"} -->

**Renders the first match.** The fallback appears when no `Match` is truthy. See [Switch](https://docs.solidjs.com/reference/solid-js/components-jsx/switch-and-match).

