---
title: How to upload a file with HTTParty
link_title: HTTParty file upload
subtitle: Send multipart form data
logo: { set: icon-park-outline, name: upload }
category: Ruby libraries
layout: snippet
parent: /httparty
description: 'Include a `File.open(path)` value in the `body:` hash to switch a POST to `multipart/form-data`; add `stream_body: true` for large uploads.'
last_verified_with: "HTTParty 0.25.1, Ruby 3.4.13."
last_verified_at: 2026-12-07
created_at: 2026-12-07
updated: 2026-12-07
keywords: [HTTParty file upload, multipart, stream_body]
links:
  - title: File uploads
    url: https://github.com/jnunemaker/httparty/tree/main/docs#file-uploads-multipart
  - title: HTTParty cheatsheet
    url: /httparty
---

## File uploads
<!-- {: .-snippets} -->

### Upload a file
<!-- {: .-snippet} -->

```ruby
HTTParty.post(
  'https://httpbin.org/post',
  body: {
    name: 'Ada',
    avatar: File.open('avatar.png')
  }
)
```
<!-- {: data-highlight="File.open"} -->

**Switches to multipart.** A `File` in the body sets `multipart/form-data`; httpbin echoes it under `files`. See [File uploads](https://github.com/jnunemaker/httparty/tree/main/docs#file-uploads-multipart).

### Force multipart
<!-- {: .-snippet} -->

```ruby
HTTParty.post(
  url,
  body: { name: 'Ada' },
  multipart: true
)
```
<!-- {: data-highlight="multipart: true"} -->

**Forces the encoding.** Use `multipart: true` when no `File` value is present in the body. See [HTTParty::Request](https://www.rubydoc.info/gems/httparty/HTTParty/Request).

### Stream a large file
<!-- {: .-snippet} -->

```ruby
HTTParty.post(
  url,
  body: { avatar: File.open('big.zip') },
  stream_body: true
)
```
<!-- {: data-highlight="stream_body: true"} -->

**Streams in chunks.** `stream_body: true` avoids buffering the whole file; some servers reject it. See [File uploads](https://github.com/jnunemaker/httparty/tree/main/docs#file-uploads-multipart).
