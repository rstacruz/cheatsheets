---
title: How to download a file with axios
link_title: Download a file with axios
subtitle: Save binary responses
logo: { set: icon-park-outline, name: download }
category: JavaScript libraries
layout: snippet
parent: /axios
description: 'Use `responseType: "blob"` in the browser or `"stream"` in Node.js to download binary files with axios, then save the response data.'
last_verified_with: "axios 1.21.1."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Response type
    url: https://axios.rest/pages/advanced/request-config#responsetype
  - title: Response schema
    url: https://axios.rest/pages/advanced/response-schema
  - title: Axios cheatsheet
    url: ./axios
---

## File downloads
<!-- {: .-snippets} -->

### Save in the browser
<!-- {: .-snippet} -->

```js
const res = await axios.get('/report.pdf', {
  responseType: 'blob',
})

const url = URL.createObjectURL(res.data)
const link = document.createElement('a')
link.href = url
link.download = 'report.pdf'
link.click()
setTimeout(() => URL.revokeObjectURL(url), 1000)
```
<!-- {: data-highlight="responseType: 'blob'"} -->

**Triggers a download.** `createObjectURL` wraps the Blob; revoke it after the click. See [Response type](https://axios.rest/pages/advanced/request-config#responsetype).

### Stream in Node.js
<!-- {: .-snippet} -->

```js
import { createWriteStream } from 'node:fs'

const res = await axios.get('/report.pdf', {
  responseType: 'stream',
})
res.data.pipe(createWriteStream('report.pdf'))
```
<!-- {: data-highlight="res.data.pipe("} -->

**Writes as data arrives.** Streaming avoids buffering the whole file. See [Response type](https://axios.rest/pages/advanced/request-config#responsetype).

### Read bytes in Node.js
<!-- {: .-snippet} -->

```js
const res = await axios.get('/file.bin', {
  responseType: 'arraybuffer',
})
const bytes = Buffer.from(res.data)
```
<!-- {: data-highlight="Buffer.from("} -->

**Buffers the response.** Use this when the file is small enough to hold in memory. See [Response type](https://axios.rest/pages/advanced/request-config#responsetype).
