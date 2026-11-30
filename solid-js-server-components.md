---
title: How to use server components in Solid
link_title: Solid server components
subtitle: Server-only rendering
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
layout: snippet
parent: /solid
description: "Mark a function with `'use server'` to keep it on the server, then mount returned components with `dynamicComponent` in Solid."
last_verified_with: "Solid 2.0.4, @solidjs/web 2.0.1."
created_at: 2026-12-01
updated: 2026-12-01
links:
  - title: Server functions
    url: https://docs.solidjs.com/building-apps/server-functions/
  - title: Durable generation
    url: https://docs.solidjs.com/building-apps/server-functions/durable-generation/
  - title: dynamicComponent
    url: https://docs.solidjs.com/reference/solid-web/components/dynamic
---

## Server components
<!-- {: .-snippets} -->

### Define a server function
<!-- {: .-snippet} -->

```js
async function getUser(id) {
  'use server'
  return db.users.find(id)
}
```
<!-- {: data-highlight="'use server'"} -->

**Keeps code server-side.** Only the call and its result ship to the browser, so database clients stay on the server. See [Server functions](https://docs.solidjs.com/building-apps/server-functions/).

### Read server data
<!-- {: .-snippet} -->

```js
const user = createMemo(
  () => getUser(id())
)
```
<!-- {: data-highlight="getUser(id())"} -->

**Reads like any async value.** Put the memo where it is needed and use `<Loading>` for the first answer. See [Async reactivity](https://docs.solidjs.com/concepts/async-reactivity).

### Mount a server component
<!-- {: .-snippet} -->

```jsx
const Thread = dynamicComponent(
  () => getThread()
)

<Thread id={id()} />
```
<!-- {: data-highlight="dynamicComponent("} -->

**Keeps one mount identity.** A server function can return a component reference; Solid reuses the mount when arguments change. The API is experimental. See [Durable generation](https://docs.solidjs.com/building-apps/server-functions/durable-generation/).
