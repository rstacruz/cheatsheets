---
title: How to cancel an axios request
link_title: Cancel an axios request
subtitle: Abort requests safely
logo: { set: icon-park-outline, name: pause }
category: JavaScript libraries
layout: snippet
parent: /axios
description: 'Pass an `AbortController` signal in the config and call `controller.abort()`; the request rejects with a `CanceledError` whose code is `ERR_CANCELED`.'
last_verified_with: "axios 1.21.1."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Cancellation
    url: https://axios.rest/pages/advanced/cancellation
  - title: isCancel()
    url: https://axios.rest/pages/advanced/api-reference#iscancel
  - title: Axios cheatsheet
    url: ./axios
---

## Cancel requests
<!-- {: .-snippets} -->

### Abort a request
<!-- {: .-snippet} -->

```js
const controller = new AbortController()

const request = axios.get('/search', {
  signal: controller.signal,
})

controller.abort()

try {
  await request
} catch (error) {
  console.log(axios.isCancel(error)) // true
}
```
<!-- {: data-highlight="controller.abort("} -->

**Stops the request.** `await request` rejects with `CanceledError`. See [Cancellation](https://axios.rest/pages/advanced/cancellation).

### Detect cancellation
<!-- {: .-snippet} -->

```js
try {
  await axios.get('/search', {
    signal: controller.signal,
  })
} catch (error) {
  if (axios.isCancel(error)) {
    console.log(error.code) // 'ERR_CANCELED'
  } else {
    throw error
  }
}
```
<!-- {: data-highlight="axios.isCancel("} -->

**Uses `isCancel()`.** Cancellations are expected failures; other errors still throw. See [isCancel()](https://axios.rest/pages/advanced/api-reference#iscancel).

### Share one signal
<!-- {: .-snippet} -->

```js
const controller = new AbortController()
const config = { signal: controller.signal }

const requests = [
  axios.get('/users', config),
  axios.get('/posts', config),
]

controller.abort()
await Promise.allSettled(requests)
```
<!-- {: data-highlight="signal: controller.signal"} -->

**Cancels both requests.** One `signal` can abort any number of calls. See [Cancellation](https://axios.rest/pages/advanced/cancellation).
