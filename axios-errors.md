---
title: How to handle axios errors
link_title: Handle axios errors
subtitle: Read status, code and cause
logo: { set: icon-park-outline, name: bug }
category: JavaScript libraries
layout: snippet
parent: /axios
description: 'Use `axios.isAxiosError(error)` to read `error.response.status` and `error.code`; network failures have no response object to inspect.'
last_verified_with: "axios 1.21.1."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Error handling
    url: https://axios.rest/pages/advanced/error-handling
  - title: API reference
    url: https://axios.rest/pages/advanced/api-reference#axioserror
  - title: Axios cheatsheet
    url: ./axios
---

## Errors
<!-- {: .-snippets} -->

### Catch an HTTP error
<!-- {: .-snippet} -->

```js
try {
  await axios.get('/users/1')
} catch (error) {
  if (axios.isAxiosError(error) &&
      error.response) {
    console.log(error.response.status) // 404
    console.log(error.response.data)
  } else {
    throw error
  }
}
```
<!-- {: data-highlight="axios.isAxiosError("} -->

**Inspects the response.** Axios rejects non-2xx statuses by default. See [Error handling](https://axios.rest/pages/advanced/error-handling).

### Read error codes
<!-- {: .-snippet} -->

```js
try {
  await axios.get('/users')
} catch (error) {
  if (axios.isAxiosError(error)) {
    console.log(error.code) // 'ERR_NETWORK'
  }
}
```
<!-- {: data-highlight="error.code"} -->

#### Common codes

```js
// 4xx: ERR_BAD_REQUEST; 5xx: ERR_BAD_RESPONSE
// network: ERR_NETWORK; aborted: ERR_CANCELED
// timeout: ECONNABORTED in http/xhr
// timeout: ETIMEDOUT in fetch adapter
```

**Checks `error.code`.** Network errors have no `error.response`. See [Error handling](https://axios.rest/pages/advanced/error-handling).

### Accept error statuses
<!-- {: .-snippet} -->

```js
const res = await axios.get('/missing', {
  validateStatus: (status) => status < 500,
})
res.status // 404
```
<!-- {: data-highlight="validateStatus:"} -->

**Resolves 4xx responses.** Change `validateStatus` when a status is not a failure. See [Error handling](https://axios.rest/pages/advanced/error-handling).
