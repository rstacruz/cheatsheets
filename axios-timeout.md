---
title: How to set an axios timeout
link_title: Set an axios timeout
subtitle: Abort slow requests
logo: { set: icon-park-outline, name: timer }
category: JavaScript libraries
layout: snippet
parent: /axios
description: 'Pass `timeout: 5000` in the request config to abort a request after five seconds; axios rejects with `ECONNABORTED` in Node.'
last_verified_with: "axios 1.21.1."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Timeout config
    url: https://axios.rest/pages/advanced/request-config#timeout
  - title: Handling timeouts
    url: https://axios.rest/pages/advanced/error-handling#handling-timeouts
  - title: Axios cheatsheet
    url: ./axios
---

## Timeouts
<!-- {: .-snippets} -->

### Set a timeout
<!-- {: .-snippet} -->

```js
const { data } = await axios.get('/slow', {
  timeout: 5000, // 5 seconds
})
```
<!-- {: data-highlight="timeout: 5000"} -->

**Aborts after five seconds.** The value is milliseconds, not seconds. See [Timeout config](https://axios.rest/pages/advanced/request-config#timeout).

### Set a default timeout
<!-- {: .-snippet} -->

```js
const api = axios.create()

api.defaults.timeout = 5000

await api.get('/users')
await api.post('/users', { name: 'Ada' })
```
<!-- {: data-highlight="api.defaults.timeout"} -->

**Applies to every call.** A per-request `timeout` overrides the instance default. See [Timeout config](https://axios.rest/pages/advanced/request-config#timeout).

### Detect a timeout
<!-- {: .-snippet} -->

```js
try {
  await axios.get('/slow', { timeout: 5000 })
} catch (error) {
  if (axios.isAxiosError(error) &&
      (error.code === 'ECONNABORTED' ||
       error.code === 'ETIMEDOUT')) {
    console.log('Request timed out')
  } else {
    throw error
  }
}
```
<!-- {: data-highlight="ECONNABORTED"} -->

**Checks either timeout code.** `transitional.clarifyTimeoutError: true` makes http and xhr use `ETIMEDOUT`. See [Handling timeouts](https://axios.rest/pages/advanced/error-handling#handling-timeouts).
