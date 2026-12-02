---
title: How to upload a file with axios
link_title: Upload a file with axios
subtitle: Multipart uploads with progress
logo: { set: icon-park-outline, name: upload }
category: JavaScript libraries
layout: snippet
parent: /axios
description: 'Build a `FormData`, append the file, and pass it to `axios.post()` without setting `Content-Type`; axios adds the multipart boundary.'
last_verified_with: "axios 1.21.1."
created_at: 2026-12-03
updated: 2026-12-03
last_verified_at: 2026-12-03
links:
  - title: Request data
    url: https://axios.rest/pages/advanced/request-config#data
  - title: Progress capturing
    url: https://axios.rest/pages/advanced/progress-capturing
  - title: Axios cheatsheet
    url: ./axios
---

## File uploads
<!-- {: .-snippets} -->

### Upload from a browser
<!-- {: .-snippet} -->

```js
const form = new FormData()
form.append('file', file)

const res = await axios.post('/upload', form)
```
<!-- {: data-highlight="form.append("} -->

**Sends multipart form data.** Leave `Content-Type` unset so the browser adds the boundary. See [Request data](https://axios.rest/pages/advanced/request-config#data).

### Upload from Node.js
<!-- {: .-snippet} -->

```js
import { readFile } from 'node:fs/promises'

const bytes = await readFile('a.txt')
const form = new FormData()
form.append('file', new Blob([bytes]), 'a.txt')

await axios.post('/upload', form)
```
<!-- {: data-highlight="new Blob("} -->

**Includes a filename.** The third argument sets the multipart `filename`; the part stays `name="file"`. See [Request data](https://axios.rest/pages/advanced/request-config#data).

### Track upload progress
<!-- {: .-snippet} -->

```js
axios.post('/upload', form, {
  onUploadProgress: ({ loaded, total }) => {
    console.log(loaded, total)
  },
})
```
<!-- {: data-highlight="onUploadProgress:"} -->

**Reports bytes sent.** `total` is undefined when the length is unknown. See [Progress capturing](https://axios.rest/pages/advanced/progress-capturing).
