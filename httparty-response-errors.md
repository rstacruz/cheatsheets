---
title: How to check a response before parsing JSON in HTTParty
link_title: HTTParty response errors
subtitle: Check status, then parse
logo: { set: icon-park-outline, name: bug }
category: Ruby libraries
layout: snippet
parent: /httparty
description: 'Check `response.code` or `response.success?` before reading `response.parsed_response`, or pass `raise_on: 400..599` to raise `HTTParty::ResponseError`.'
last_verified_with: "HTTParty 0.25.1, Ruby 3.4.13."
last_verified_at: 2026-12-07
created_at: 2026-12-07
updated: 2026-12-07
keywords: [HTTParty response code, raise_on, JSON::ParserError]
links:
  - title: Rescue JSON errors example
    url: https://github.com/jnunemaker/httparty/blob/main/examples/rescue_json.rb
  - title: HTTParty cheatsheet
    url: /httparty
---

## Response errors
<!-- {: .-snippets} -->

### Check the status
<!-- {: .-snippet} -->

```ruby
response = HTTParty.get(url)

if response.success?
  response.parsed_response
else
  warn "failed: #{response.code}"
end
```
<!-- {: data-highlight="response.success?"} -->

**Checks HTTP status.** `success?` is true for 2xx; non-2xx responses return normally by default. See [HTTParty::Response](https://www.rubydoc.info/gems/httparty/HTTParty/Response).

### Raise on errors
<!-- {: .-snippet} -->

```ruby
begin
  HTTParty.get(url, raise_on: 400..599)
rescue HTTParty::ResponseError => e
  e.response.code.to_i  # => 404
end
```
<!-- {: data-highlight="raise_on:"} -->

**Raises on demand.** `raise_on:` accepts codes and ranges, and the error keeps the original response. See [raise_on](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#raise_on-instance_method).

### Rescue bad JSON
<!-- {: .-snippet} -->

```ruby
response = HTTParty.get(url, format: :json)

begin
  response.parsed_response
rescue JSON::ParserError
  warn 'body was not JSON'
end
```
<!-- {: data-highlight="JSON::ParserError"} -->

**Parses lazily.** `format: :json` forces parsing when `parsed_response` is read; invalid bodies raise. See [Rescue JSON errors](https://github.com/jnunemaker/httparty/blob/main/examples/rescue_json.rb).
