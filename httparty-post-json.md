---
title: How to send a JSON POST request with HTTParty
link_title: HTTParty JSON POST
subtitle: Serialize the body and headers
logo: { set: icon-park-outline, name: code-brackets }
category: Ruby libraries
layout: snippet
parent: /httparty
description: 'Send `body: payload.to_json` with `headers: { "Content-Type" => "application/json" }`; a plain Ruby hash body is form-encoded, not JSON.'
last_verified_with: "HTTParty 0.25.1, Ruby 3.4.13."
last_verified_at: 2026-12-07
created_at: 2026-12-07
updated: 2026-12-07
keywords: [HTTParty JSON POST, Ruby HTTP client, to_json]
links:
  - title: Posting JSON
    url: https://github.com/jnunemaker/httparty/tree/main/docs#posting-json
  - title: HTTParty cheatsheet
    url: /httparty
---

## JSON POST
<!-- {: .-snippets} -->

### Send a JSON body
<!-- {: .-snippet} -->

```ruby
require 'httparty'
require 'json'

HTTParty.post(
  'https://httpbin.org/post',
  body: { name: 'Ada' }.to_json,
  headers: {
    'Content-Type' => 'application/json'
  }
)
```
<!-- {: data-highlight="to_json"} -->

**Serializes the hash.** A hash body is form-encoded; send a JSON string and set the content type yourself. See [Posting JSON](https://github.com/jnunemaker/httparty/tree/main/docs#posting-json).

### Build it with JSON.generate
<!-- {: .-snippet} -->

```ruby
require 'json'

payload = { name: 'Ada' }
HTTParty.post(
  url,
  body: JSON.generate(payload),
  headers: {
    'Content-Type' => 'application/json'
  }
)
```
<!-- {: data-highlight="JSON.generate("} -->

**Uses the standard library.** `JSON.generate` and `to_json` both produce the string HTTParty needs. See [Posting JSON](https://github.com/jnunemaker/httparty/tree/main/docs#posting-json).

### Check the echoed payload
<!-- {: .-snippet} -->

```ruby
require 'json'

response = HTTParty.post(
  'https://httpbin.org/post',
  body: { name: 'Ada' }.to_json,
  headers: {
    'Content-Type' => 'application/json'
  }
)
response.parsed_response['json']
# => {"name" => "Ada"}
```
<!-- {: data-highlight="parsed_response['json']"} -->

**Reads the decoded body.** httpbin echoes the parsed object under `json`, confirming the server saw JSON. See [Posting JSON](https://github.com/jnunemaker/httparty/tree/main/docs#posting-json).
