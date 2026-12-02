---
title: How to retry failed axios requests
link_title: Retry axios requests
subtitle: Retry failed calls safely
logo: { set: icon-park-outline, name: refresh }
category: JavaScript libraries
layout: snippet
parent: /axios
description: 'Add a response interceptor that retries on 500 or network errors, using `error.config` and a retry counter stored on the request config.'
last_verified_with: "axios 1.21.1."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Interceptors
    url: https://axios.rest/pages/advanced/interceptors
  - title: Error handling
    url: https://axios.rest/pages/advanced/error-handling
  - title: Axios cheatsheet
    url: ./axios
---

## Retries
<!-- {: .-snippets} -->

### Retry once
<!-- {: .-snippet} -->

```js
const api = axios.create()

api.interceptors.response.use(
  undefined,
  (error) => {
    const config = error.config
    if ((error.response?.status === 500 ||
         error.code === 'ERR_NETWORK') &&
        !config._retried) {
      config._retried = true
      return api(config)
    }
    return Promise.reject(error)
  },
)
```
<!-- {: data-highlight="api(config)"} -->

**Repeats the failed call.** Pass the original config back to the instance. See [Interceptors](https://axios.rest/pages/advanced/interceptors).

### Retry safe methods only
<!-- {: .-snippet} -->

```js
api.interceptors.response.use(
  undefined,
  (error) => {
    const config = error.config
    const method = config.method
    const safe = ['get', 'head', 'options']
    if (!safe.includes(method) ||
        config._retried) {
      return Promise.reject(error)
    }
    config._retried = true
    return api(config)
  },
)
```
<!-- {: data-highlight="['get', 'head', 'options']"} -->

**Avoids repeating writes.** Retrying a `POST` can duplicate a side effect. See [Interceptors](https://axios.rest/pages/advanced/interceptors).

### Back off between attempts
<!-- {: .-snippet} -->

```js
const retry = async (api, config, attempt) => {
  await new Promise((resolve) => {
    setTimeout(resolve, 1000 * attempt)
  })
  return api(config)
}
```
<!-- {: data-highlight="setTimeout("} -->

**Waits before retrying.** Call `retry(api, config, attempt)` from the interceptor above; linear backoff spaces attempts. See [Interceptors](https://axios.rest/pages/advanced/interceptors).
