---
title: How to set a base URL in axios
link_title: Set an axios base URL
subtitle: Prefix API paths
logo: { set: icon-park-outline, name: lock }
category: JavaScript libraries
layout: snippet
parent: /axios
description: 'Use `axios.create({ baseURL: "https://api.example.com/v1" })` to prefix relative URLs; an absolute URL overrides it by default.'
last_verified_with: "axios 1.21.1."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Base URL config
    url: https://axios.rest/pages/advanced/request-config#baseurl
  - title: allowAbsoluteUrls
    url: https://axios.rest/pages/advanced/request-config#allowabsoluteurls
  - title: Axios cheatsheet
    url: ./axios
---

## Base URLs
<!-- {: .-snippets} -->

### Create a client
<!-- {: .-snippet} -->

```js
const api = axios.create({
  baseURL: 'https://api.example.com/v1',
})

await api.get('/users')
// GET https://api.example.com/v1/users
```
<!-- {: data-highlight="baseURL:"} -->

**Prefixes relative paths.** Absolute URLs replace `baseURL` by default. See [Base URL config](https://axios.rest/pages/advanced/request-config#baseurl).

### Override per request
<!-- {: .-snippet} -->

```js
await axios.get('/users', {
  baseURL: 'https://other.example.com',
})
```
<!-- {: data-highlight="https://other.example.com"} -->

**Changes the prefix once.** Request config takes precedence over instance defaults. See [Base URL config](https://axios.rest/pages/advanced/request-config#baseurl).

### Block absolute URLs
<!-- {: .-snippet} -->

```js
const api = axios.create({
  baseURL: 'https://api.example.com',
  allowAbsoluteUrls: false,
})

await api.get('https://x.io')
// GET https://api.example.com/https://x.io
```
<!-- {: data-highlight="allowAbsoluteUrls: false"} -->

**Keeps calls on one host.** Absolute URLs are prepended by `baseURL` instead of replacing it. See [allowAbsoluteUrls](https://axios.rest/pages/advanced/request-config#allowabsoluteurls).
