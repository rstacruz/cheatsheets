---
title: How to use axios interceptors
link_title: Use axios interceptors
subtitle: Change requests and responses
logo: { set: icon-park-outline, name: link }
category: JavaScript libraries
layout: snippet
parent: /axios
description: 'Register `api.interceptors.request.use()` to change config before sending and `api.interceptors.response.use()` to handle results or errors.'
last_verified_with: "axios 1.21.1."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Interceptors
    url: https://axios.rest/pages/advanced/interceptors
  - title: Request config
    url: https://axios.rest/pages/advanced/request-config
  - title: Axios cheatsheet
    url: ./axios
---

## Interceptors
<!-- {: .-snippets} -->

### Add a header to requests
<!-- {: .-snippet} -->

```js
const api = axios.create()

api.interceptors.request.use((config) => {
  const value = `Bearer ${token}`
  config.headers.set('Authorization', value)
  return config
})
```
<!-- {: data-highlight="config.headers.set("} -->

**Sets the header each time.** Return the config to send the request. See [Interceptors](https://axios.rest/pages/advanced/interceptors).

### Retry after a 401
<!-- {: .-snippet} -->

```js
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const config = error.config
    if (error.response?.status === 401 &&
        !config._retried) {
      config._retried = true
      const fresh = await refreshToken()
      const auth = `Bearer ${fresh}`
      config.headers.set('Authorization', auth)
      return api(config)
    }
    return Promise.reject(error)
  },
)
```
<!-- {: data-highlight="error.response?.status"} -->

**Refreshes the token once.** The `_retried` flag stops an endless retry loop. See [Interceptors](https://axios.rest/pages/advanced/interceptors).

### Remove an interceptor
<!-- {: .-snippet} -->

```js
const id = api.interceptors.request.use(
  logRequest,
)

api.interceptors.request.eject(id)
```
<!-- {: data-highlight=".eject("} -->

**Ejects by ID.** `use()` returns an opaque ID, not an array index. See [Removing interceptors](https://axios.rest/pages/advanced/interceptors#removing-interceptors).
