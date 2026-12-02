---
title: How to update data without navigating in React Router
link_title: React Router fetchers
subtitle: In-place mutations
logo: { set: icon-park-outline, name: router }
category: JavaScript frameworks
layout: snippet
parent: /react-router
description: 'Use `useFetcher()` with `<fetcher.Form>` to submit data and revalidate loaders without changing the URL.'
created_at: 2026-12-03
updated: 2026-12-03
links:
  - title: Fetchers
    url: https://reactrouter.com/how-to/fetchers
  - title: React Router cheatsheet
    url: /react-router
---

## Update in place
<!-- {: .-snippets} -->

### Submit from a form
<!-- {: .-snippet} -->

```tsx
const fetcher = useFetcher()

<fetcher.Form method='post'
  action='/tasks/1'>
  <input name='title' />
  <button disabled={fetcher.state !== 'idle'}>
    Save
  </button>
</fetcher.Form>
```
<!-- {: data-highlight="<fetcher.Form"} -->

**Keeps the current URL.** Fetchers call actions and revalidate without a navigation or history entry. See [Fetchers](https://reactrouter.com/how-to/fetchers).

### Submit imperatively
<!-- {: .-snippet} -->

```tsx
fetcher.submit(
  { title: 'New' },
  { action: '/tasks/1',
    method: 'post' }
)
```
<!-- {: data-highlight="fetcher.submit("} -->

**Posts from an event.** Use it when a button or timer, not a form, triggers the change. See [fetcher.submit](https://reactrouter.com/api/hooks/useFetcher#fetchersubmit).

### Load extra data
<!-- {: .-snippet} -->

```tsx
fetcher.load('/tasks/1/stats')
```
<!-- {: data-highlight="fetcher.load("} -->

**Fetches a loader on demand.** Use it for popovers and panels that open after a click. See [Fetchers](https://reactrouter.com/how-to/fetchers#loading-data).

### Read the result
<!-- {: .-snippet} -->

```tsx
fetcher.state === 'idle'

fetcher.data?.ok
```
<!-- {: data-highlight="fetcher.data"} -->

**Separates state from data.** `state` reports the request; `data` holds the returned value. See [useFetcher](https://reactrouter.com/api/hooks/useFetcher).
