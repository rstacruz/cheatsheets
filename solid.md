---
title: Solid
seo_title: Solid cheatsheet — signals, effects, stores
description: "Solid uses fine-grained signals, memos and effects for reactivity, with JSX components, stores, control flow and router integration."
subtitle: Fine-grained reactive UI library
logo: { src: /assets/logos/solid.svg }
category: JavaScript frameworks
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
last_verified_with: "Solid 2.0.4, @solidjs/web 2.0.1, @solidjs/router 2.0.1."
tier: t2
fragments:
  - "createSignal(0)"
  - "createEffect("
  - "createMemo(fn)"
  - "setCount(c => c)"
  - "props.name"
  - "flush()"
  - "<For>"
  - "<Show>"
  - "createStore({})"
  - "draft.items"
  - "<Loading>"
  - "isPending(user)"
  - "createRouter({"
  - "paths()"
  - "prop:value"
  - "'use server'"
  - "dynamicComponent"
  - "query(fn, key)"
keywords:
  - solid js
  - solidjs
  - createSignal
  - createEffect
  - createMemo
  - signals
  - JSX
  - solid router
  - web components
  - server components
intro: |
  [Solid](https://www.solidjs.com/) builds UIs with fine-grained reactivity: components run once and signals update the DOM. Covers Solid 2; see the [1.x migration guide](https://docs.solidjs.com/migration/from-solid-1/).
links:
  - title: Solid documentation
    url: https://docs.solidjs.com/
  - title: API reference
    url: https://docs.solidjs.com/reference/
  - title: Quick start
    url: https://docs.solidjs.com/getting-started/quick-start/
---

{%raw%}

## Quick start

### Create an app

```sh
npm init solid@latest
npm run dev
```

Scaffolds a Solid 2 project with a Vite dev server.

See: [Quick start](https://docs.solidjs.com/getting-started/quick-start/)

### Render a component

```jsx
import { render } from '@solidjs/web'

const dispose = render(
  () => <App />,
  document.getElementById('root')
)
```
<!-- {: data-highlight="render("} -->

Keep the disposer that `render` returns to unmount the tree.

See: [render](https://docs.solidjs.com/reference/solid-web/rendering-ssr/render)

### A counter

```jsx
const [count, setCount] = createSignal(0)

<button onClick={() => setCount(c => c + 1)}>
  Count: {count()}
</button>
```
<!-- {: data-highlight="setCount(c => c + 1)"} -->

Each JSX expression tracks its own reads; the component does not re-run.

See: [Reactivity](https://docs.solidjs.com/concepts/reactivity)

## Reactivity
<!-- {: .-three-column} -->

### Signals

```js
const [count, setCount] = createSignal(0)
count()              // read
setCount(1)          // queue a write
setCount(c => c + 1) // updater
flush()              // apply now
```
<!-- {: data-highlight="createSignal("} -->

Writes are staged; `flush()` applies them at once, which tests often need.

See: [createSignal](https://docs.solidjs.com/reference/solid-js/reactivity/create-signal)

### Effects

```js
createEffect(
  () => userId(),
  (id) => {
    const room = connect(id)
    return () => room.close()
  }
)
```
<!-- {: data-highlight="createEffect"} -->

Only the compute function tracks reads; apply runs untracked after the flush.

See: [createEffect](https://docs.solidjs.com/reference/solid-js/reactivity/create-effect)

### Memos

```js
const total = createMemo(() =>
  items().reduce(
    (sum, x) => sum + x.price, 0
  )
)
```
<!-- {: data-highlight="createMemo"} -->

Derives a cached value that updates when its reads change.

See: [createMemo](https://docs.solidjs.com/reference/solid-js/reactivity/create-memo)

## Components and JSX

### Props

```jsx
function Greeting(props) {
  return <p>Hi {props.name}</p>
}

<Greeting name={user().name} />
```
<!-- {: data-highlight="props.name"} -->

Pass values, not accessors; destructuring props reads them once and breaks updates.

See: [Props](https://docs.solidjs.com/concepts/components-and-jsx#props)

### Conditional classes

```jsx
<button class={['btn', { active: isActive() }]}>
  Save
</button>
```
<!-- {: data-highlight="class={['btn', { active: isActive() }]}"} -->

Objects toggle names; arrays combine names and objects. No `classList` in Solid 2.

See: [Classes](https://docs.solidjs.com/concepts/components-and-jsx#classes)

### Events and refs

```jsx
let search
<input
  ref={el => (search = el)}
  onInput={e => setQuery(e.currentTarget.value)}
/>
```
<!-- {: data-highlight="ref={el => (search = el)}; onInput"} -->

Handlers are camelCase; native listener options need `addEventListener` in a ref.

See: [Events and refs](https://docs.solidjs.com/concepts/components-and-jsx#handling-events)

## Control flow
<!-- {: .-three-column} -->

### Conditions

```jsx
<Show when={user()} fallback={<Login />}>
  {u => <Greeting name={u().name} />}
</Show>
```
<!-- {: data-highlight="Show"} -->

The function child gets an accessor; `keyed` passes the value and remounts.

See: [Show](https://docs.solidjs.com/reference/solid-js/components-jsx/show)

### Branching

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

The first matching branch renders; `fallback` covers none.

See: [Switch](https://docs.solidjs.com/reference/solid-js/components-jsx/switch-and-match)

### Lists

```jsx
<For
  each={todos()}
  fallback={<p>Empty</p>}
>
  {todo => <li>{todo.text}</li>}
</For>
```
<!-- {: data-highlight="For"} -->

Rows key by identity; `keyed={false}` gives an item accessor and stable index.

See: [For](https://docs.solidjs.com/reference/solid-js/components-jsx/for)

## Stores

### Create a store

```jsx
const [cart, setCart] = createStore({
  items: []
})

setCart(draft => {
  draft.items.push({ id: 'mug', qty: 1 })
})
```
<!-- {: data-highlight="createStore"} -->

Each property tracks on its own. Read `cart.items`, not `cart.items()`.

See: [Stores](https://docs.solidjs.com/concepts/stores)

### Update one property

```js
setCart(draft => {
  const mug = draft.items.find(i => i.id === 'mug')
  if (mug) mug.qty = 2
})
```
<!-- {: data-highlight="mug.qty = 2"} -->

Mutate the setter's draft; writing to the store proxy directly is ignored.

See: [Update with a draft](https://docs.solidjs.com/concepts/stores#update-with-a-draft)

### Derived data

```js
const visible = createProjection(
  () => cart.items.filter(i => !i.saved),
  []
)
```
<!-- {: data-highlight="createProjection"} -->

Use a projection for derived objects and arrays; a memo for a single value.

See: [createProjection](https://docs.solidjs.com/reference/solid-js/stores/create-projection)

## Async data

### Fetch with a memo

![A first load shows a spinner; after an input change, the old profile stays visible while the next answer loads](/assets/illustrations/solid-async-updates.svg "A changed input keeps A on screen until B arrives.")
<!-- {: .-figure } -->

```jsx
const user = createMemo(() => fetchUser(id()))

<Loading fallback={<Spinner />}>
  <Profile user={user()} />
</Loading>
```
<!-- {: data-highlight="fetchUser(id())"} -->

Solid 2 replaced `createResource`: a memo can return a promise and reads suspend.

See: [Async reactivity](https://docs.solidjs.com/concepts/async-reactivity)

### Pending and errors

```jsx
<Errored fallback={err => <p>{String(err())}</p>}>
  <p class={{ stale: isPending(user) }}>
    {user().name}
  </p>
</Errored>
```
<!-- {: data-highlight="isPending(user); Errored"} -->

`isPending` reports a held update; `Errored` catches a rejected read.

See: [isPending](https://docs.solidjs.com/reference/solid-js/reactivity/is-pending)

### Refetch

```js
const save = action(function* (name) {
  yield api.save(name)
  refresh(user)
})
```
<!-- {: data-highlight="refresh(user)"} -->

A bare `refresh` is quiet; call `affects(user)` first to show pending state.

See: [refresh](https://docs.solidjs.com/reference/solid-js/lifecycle-actions/refresh)

## Routing

### Define routes

```jsx
export const Router = createRouter({
  routes: [
    { path: '/', component: lazy(() => import('./Home')) },
    { path: '/users/:id', component: User }
  ]
})
export const { paths } = Router
```
<!-- {: data-highlight="createRouter"} -->

Define the tree once at module scope and build URLs with `paths()`.

See: [Solid Router](https://docs.solidjs.com/routing/solid-router/)

### Read params

```jsx
function User(props) {
  return <h1>{props.params.id}</h1>
}
```
<!-- {: data-highlight="props.params.id"} -->

Read params in JSX or a memo; the component does not re-run on navigation.

See: [Read the URL](https://docs.solidjs.com/routing/solid-router/#read-the-url-in-a-page)

### Load route data

#### Query

```js
const getUser = query(
  id => fetch(`/api/users/${id}`).then(r => r.json()),
  'user'
)
```
<!-- {: data-highlight="query("} -->

#### Preload

```jsx
{
  path: '/users/:id',
  component: User,
  preload: ({ params }) => void getUser(params.id)
}
```
<!-- {: data-highlight="preload:"} -->

`preload` runs when the route matches; `preloadLinks: intentPreload()` also starts it on hover. A page memo calling `getUser(params.id)` shares that cached entry.

See: [Data loading](https://docs.solidjs.com/routing/solid-router/data)

## Integration

### Custom elements

```jsx
<date-picker
  value={date()}
  prop:disabledDates={holidays()}
  onDatechange={e => setDate(e.detail.value)}
/>
```
<!-- {: data-highlight="prop:disabledDates"} -->

Plain attributes are strings; `prop:` assigns a property, and `onXxx` listens for lowercase custom events.

See: [Web components](https://docs.solidjs.com/guides/integrate-non-solid-code/#web-components)

### Server functions

```js
async function getUser(id) {
  'use server'
  return db.users.find(id)
}
```
<!-- {: data-highlight="'use server'"} -->

The function body stays on the server; call it from a memo in a component.

See: [Server functions](https://docs.solidjs.com/building-apps/server-functions/)

### Server components (experimental)

```jsx
const Thread = dynamicComponent(() => getThread())

<Thread id={id()} />
```
<!-- {: data-highlight="dynamicComponent"} -->

A server function can return a component reference; Solid mounts it in place.

See: [Durable generation](https://docs.solidjs.com/building-apps/server-functions/durable-generation/)

## Also see

- [React cheatsheet](./react) — hooks and state
- [Svelte cheatsheet](./svelte) — runes and reactive state
- [Migration from Solid 1.x](https://docs.solidjs.com/migration/from-solid-1/)
- [Solid 2.0 cheatsheet in `solid-js`](https://docs.solidjs.com/guides/ai-tools/)

{%endraw%}
