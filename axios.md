---
title: Axios
subtitle: Promise-based HTTP client
logo: { set: simple-icons, name: axios }
category: JavaScript libraries
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
last_verified_with: "axios 1.21.1."
tier: t2
fragments:
  - "axios.get("
  - "axios.post("
  - "params: {"
  - "axios.create("
  - "baseURL:"
  - "timeout: 5000"
  - "res.data"
  - "res.status"
  - "responseType:"
  - "isAxiosError"
  - "ERR_BAD_REQUEST"
  - "ERR_CANCELED"
  - "interceptors"
  - "controller.abort"
  - "validateStatus"
  - "onUploadProgress"
keywords:
  - axios
  - axios get
  - axios post
  - axios errors
  - HTTP client
intro: |
  Axios is a promise-based HTTP client for browsers and Node.js. This reference covers requests, instances, responses, errors, interceptors, and cancellation.
links:
  - title: Axios documentation
    url: https://axios.rest/
  - title: Request config
    url: https://axios.rest/pages/advanced/request-config
  - title: GitHub repository
    url: https://github.com/axios/axios
---

## Requests

### Make a request

```js
import axios from 'axios'

const { data } = await axios.get('https://api.example.com/users/1')
console.log(data.name)
```
<!-- {: data-highlight="axios.get("} -->

See: [Request aliases](https://axios.rest/pages/advanced/request-method-aliases)

### Query parameters

```js
const { data } = await axios.get('/users', {
  params: { page: 2, search: 'ana' },
})
// GET /users?page=2&search=ana
```
<!-- {: data-highlight="params:"} -->

`params` may be a plain object or `URLSearchParams`. See: [Request config](https://axios.rest/pages/advanced/request-config#params)

### Send JSON

```js
const { data } = await axios.post('/users', {
  name: 'Ada',
  role: 'admin',
})
// Content-Type: application/json
```
<!-- {: data-highlight="axios.post("} -->

Plain objects are serialized as JSON. See: [Request config](https://axios.rest/pages/advanced/request-config#data)

### Other methods

```js
await axios.put('/users/1', { name: 'Ada' })
await axios.patch('/users/1', { role: 'admin' })
await axios.delete('/users/1')
await axios.head('/users/1')
await axios.options('/users')
```

See: [Request aliases](https://axios.rest/pages/advanced/request-method-aliases)

### Headers and auth

```js
await axios.get('/me', {
  headers: { Authorization: `Bearer ${token}` },
})

await axios.get('/me', {
  auth: { username: 'ada', password: 'secret' },
})
```
<!-- {: data-highlight="Authorization; auth:"} -->

`auth` sets Basic auth and overwrites an existing `Authorization` header. See: [Authentication](https://axios.rest/pages/advanced/authentication)

## Instances

### Create an instance

```js
const api = axios.create({
  baseURL: 'https://api.example.com/v1',
  timeout: 5000,
  headers: { 'X-Client': 'web' },
})

const { data } = await api.get('/users')
```
<!-- {: data-highlight="axios.create("} -->

Instance options merge with `axios.defaults`. See: [API reference](https://axios.rest/pages/advanced/api-reference#axios)

### Set defaults

```js
api.defaults.headers.common.Authorization = `Bearer ${token}`
api.defaults.timeout = 5000
```
<!-- {: data-highlight="api.defaults"} -->

See: [Request config](https://axios.rest/pages/advanced/request-config#headers)

### Common options

| Option | Use |
| --- | --- |
| `baseURL` | Prefix for relative URLs |
| `params` | Query string values |
| `timeout` | Milliseconds before abort |
| `headers` | Request headers |
| --- | --- |
| `responseType` | `json`, `text`, `blob`, `stream`, `arraybuffer` |
| `signal` | `AbortSignal` used to cancel |
| `withCredentials` | Send cookies cross-site |
| `validateStatus` | Which statuses resolve |
<!-- {: .-headers} -->

Only `url` is required. See: [Request config](https://axios.rest/pages/advanced/request-config)

## Responses

### Response object

```js
const res = await axios.get('/users/1')

res.data        // { id: 1, name: 'Ada' }
res.status      // 200
res.statusText  // 'OK'
res.headers     // AxiosHeaders
res.config      // { method: 'get', ... }
res.request     // http.ClientRequest
```
<!-- {: data-highlight="res.data; res.status"} -->

See: [Response schema](https://axios.rest/pages/advanced/response-schema)

### Response types

```js
const text = await axios.get('/note.txt', {
  responseType: 'text',
})

const buffer = await axios.get('/file.bin', {
  responseType: 'arraybuffer',
})
```
<!-- {: data-highlight="responseType:"} -->

`blob` is browser-only; `stream` is Node-only. See: [Request config](https://axios.rest/pages/advanced/request-config#responsetype)

### Validate status

```js
const res = await axios.get('/missing', {
  validateStatus: (status) => status < 500,
})
res.status // 404, no rejection
```
<!-- {: data-highlight="validateStatus:"} -->

By default, non-2xx statuses reject. See: [Error handling](https://axios.rest/pages/advanced/error-handling)

### Concurrent requests

```js
const [users, posts] = await Promise.all([
  axios.get('/users'),
  axios.get('/posts'),
])
```
<!-- {: data-highlight="Promise.all("} -->

See: [Promise.all()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)

## Errors

### Catch errors

```js
try {
  await axios.get('/users/1')
} catch (error) {
  if (axios.isAxiosError(error)) {
    console.log(error.code) // 'ERR_BAD_REQUEST'
    console.log(error.response?.status) // 404
  } else {
    throw error
  }
}
```
<!-- {: data-highlight="axios.isAxiosError("} -->

See: [Error handling](https://axios.rest/pages/advanced/error-handling)

### Error codes

| Code | Meaning |
| --- | --- |
| `ERR_BAD_REQUEST` | A 4xx response |
| `ERR_BAD_RESPONSE` | A 5xx response |
| `ERR_NETWORK` | Network or CORS failure |
| `ERR_CANCELED` | Aborted with `signal` |
| `ECONNABORTED` | Timeout in `http` and `xhr` |
| `ETIMEDOUT` | Timeout in `fetch` adapter |
<!-- {: .-headers} -->

See: [Error handling](https://axios.rest/pages/advanced/error-handling)

### Timeouts

```js
const { data } = await axios.get('/slow', {
  timeout: 5000,
})
```
<!-- {: data-highlight="timeout: 5000"} -->

The value is milliseconds. See: [Request config](https://axios.rest/pages/advanced/request-config#timeout)

## Advanced

### Interceptors

```js
const api = axios.create()

api.interceptors.request.use((config) => {
  config.headers.set('X-Trace', 'abc')
  return config
})

api.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error),
)

const users = await api.get('/users')
```
<!-- {: data-highlight=".interceptors.request.use(; .interceptors.response.use("} -->

Request interceptors run last-in-first-out; response interceptors run in the order they were added. See: [Interceptors](https://axios.rest/pages/advanced/interceptors)

### Cancellation

```js
const controller = new AbortController()

axios.get('/search', { signal: controller.signal })

controller.abort() // rejects with ERR_CANCELED
```
<!-- {: data-highlight="controller.abort("} -->

`CancelToken` is deprecated. See: [Cancellation](https://axios.rest/pages/advanced/cancellation)

### Upload progress

```js
const form = new FormData()
form.append('file', file)

await axios.post('/upload', form, {
  onUploadProgress: ({ loaded, total }) => {
    console.log(loaded, total)
  },
})
```
<!-- {: data-highlight="onUploadProgress:"} -->

Leave `Content-Type` unset so the multipart boundary is added. See: [Progress capturing](https://axios.rest/pages/advanced/progress-capturing)

### Stream a download

```js
import { createWriteStream } from 'node:fs'

const res = await axios.get('/large.zip', {
  responseType: 'stream',
})
res.data.pipe(createWriteStream('large.zip'))
```
<!-- {: data-highlight="res.data.pipe("} -->

Node.js only. See: [Request config](https://axios.rest/pages/advanced/request-config#responsetype)

## References

<!-- {: .-one-column} -->

- [Axios documentation](https://axios.rest/)
- [Axios on GitHub](https://github.com/axios/axios)
