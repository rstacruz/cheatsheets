---
title: How to authenticate with HTTP Basic auth in HTTParty
link_title: HTTParty basic auth
subtitle: Send Basic credentials per request
logo: { set: icon-park-outline, name: lock }
category: Ruby libraries
layout: snippet
parent: /httparty
description: 'Pass `basic_auth: { username: "user", password: "pass" }` to one request, or call `basic_auth` on a class to send the credentials every time.'
last_verified_with: "HTTParty 0.25.1, Ruby 3.4.13."
last_verified_at: 2026-12-07
created_at: 2026-12-07
updated: 2026-12-07
keywords: [HTTParty basic auth, Authorization header, Bearer token]
links:
  - title: Basic auth examples
    url: https://github.com/jnunemaker/httparty/blob/main/examples/basic_auth.rb
  - title: HTTParty cheatsheet
    url: /httparty
---

## Basic auth
<!-- {: .-snippets} -->

### Authenticate one request
<!-- {: .-snippet} -->

```ruby
HTTParty.get(
  'https://httpbin.org/basic-auth/user/pass',
  basic_auth: {
    username: 'user',
    password: 'pass'
  }
)
```
<!-- {: data-highlight="basic_auth:"} -->

**Sets the header.** HTTParty builds `Authorization: Basic` from the hash; this endpoint returns 200. See [basic_auth](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#basic_auth-instance_method).

### Set class credentials
<!-- {: .-snippet} -->

```ruby
class Api
  include HTTParty
  basic_auth 'user', 'pass'
end

response = Api.get(
  'https://httpbin.org/basic-auth/user/pass'
)
response.code  # => 200
```
<!-- {: data-highlight="basic_auth 'user', 'pass'"} -->

**Applies to every call.** `basic_auth` sets a class-level default, so every request the class makes sends the `Authorization` header. See [Basic auth example](https://github.com/jnunemaker/httparty/blob/main/examples/basic_auth.rb).

### Use a Bearer token
<!-- {: .-snippet} -->

```ruby
HTTParty.get(
  url,
  headers: {
    'Authorization' => "Bearer #{token}"
  }
)
```
<!-- {: data-highlight="Authorization"} -->

**Uses a raw header.** Bearer tokens go in `headers:`; Basic auth has its own option. See [headers](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#headers-instance_method).
