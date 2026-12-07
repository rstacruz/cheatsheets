---
title: How to set open, read, and write timeouts in HTTParty
link_title: HTTParty timeouts
subtitle: Bound each request phase
logo: { set: icon-park-outline, name: time }
category: Ruby libraries
layout: snippet
parent: /httparty
description: 'Set `timeout: 5` for a whole request, or use `open_timeout:` and `read_timeout:` for each phase; timeouts raise `Net::ReadTimeout`.'
last_verified_with: "HTTParty 0.25.1, Ruby 3.4.13."
last_verified_at: 2026-12-07
created_at: 2026-12-07
updated: 2026-12-07
keywords: [HTTParty timeout, open_timeout, read_timeout]
links:
  - title: Timeouts and retries
    url: https://github.com/jnunemaker/httparty/tree/main/docs#timeouts-and-retries
  - title: HTTParty cheatsheet
    url: /httparty
---

## Timeouts
<!-- {: .-snippets} -->

### Set a total timeout
<!-- {: .-snippet} -->

```ruby
response = HTTParty.get(
  url,
  timeout: 5
)
```
<!-- {: data-highlight="timeout:"} -->

**Bounds three phases.** `timeout:` sets the open, read, and write limits in seconds. See [default_timeout](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#default_timeout-instance_method).

### Set each phase
<!-- {: .-snippet} -->

```ruby
class Api
  include HTTParty
  default_timeout 5
  open_timeout 2
  read_timeout 3
  write_timeout 4
end
```
<!-- {: data-highlight="open_timeout; read_timeout; write_timeout"} -->

**Overrides the total.** Specific timeouts win over `default_timeout` when both are set. See [ClassMethods](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods).

### Rescue a timeout
<!-- {: .-snippet} -->

```ruby
begin
  HTTParty.get(url, read_timeout: 1)
rescue Net::ReadTimeout, Net::OpenTimeout,
       Net::WriteTimeout => e
  warn "gave up: #{e.class}"
end
```
<!-- {: data-highlight="Net::ReadTimeout; Net::OpenTimeout"} -->

**Catches Net errors.** Timeouts raise `Net::HTTP` errors by default; `foul: true` wraps them in `HTTParty::NetworkError`. See [NetworkError](https://www.rubydoc.info/gems/httparty/HTTParty/NetworkError).
