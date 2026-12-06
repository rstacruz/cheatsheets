---
title: How to download a binary file with HTTParty
link_title: HTTParty download file
subtitle: Stream bytes straight to disk
logo: { set: icon-park-outline, name: download }
category: Ruby libraries
layout: snippet
parent: /httparty
description: 'Pass `stream_body: true` and write each `fragment` into a binary-mode file to download large files without buffering the whole response in memory.'
last_verified_with: "HTTParty 0.25.1, Ruby 3.4.13."
last_verified_at: 2026-12-07
created_at: 2026-12-07
updated: 2026-12-07
keywords: [HTTParty download, stream_body, binary file]
links:
  - title: Stream download example
    url: https://github.com/jnunemaker/httparty/blob/main/examples/stream_download.rb
  - title: HTTParty cheatsheet
    url: /httparty
---

## Binary downloads
<!-- {: .-snippets} -->

### Stream to disk
<!-- {: .-snippet} -->

```ruby
File.open('image.png', 'wb') do |file|
  HTTParty.get(
    url,
    stream_body: true
  ) do |fragment|
    file.write(fragment)
  end
end
```
<!-- {: data-highlight="stream_body: true"} -->

**Writes each chunk.** `fragment` is the body fragment; binary mode avoids newline conversion. See [Stream download](https://github.com/jnunemaker/httparty/blob/main/examples/stream_download.rb).

### Skip redirect bodies
<!-- {: .-snippet} -->

```ruby
File.open('image.png', 'wb') do |file|
  HTTParty.get(
    url,
    stream_body: true
  ) do |fragment|
    next if [301, 302].include?(fragment.code)

    file.write(fragment)
  end
end
```
<!-- {: data-highlight="fragment.code"} -->

**Checks the fragment status.** Only 200 fragments contain the file; earlier ones may be redirects. See [Stream download](https://github.com/jnunemaker/httparty/blob/main/examples/stream_download.rb).
