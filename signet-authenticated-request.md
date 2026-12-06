---
title: How to call an API with a Signet access token
link_title: Signet authenticated request
subtitle: Send Bearer-authenticated requests
logo: { set: icon-park-outline, name: cooperative-handshake }
category: Ruby libraries
layout: snippet
parent: /signet
description: 'Use `client.fetch_protected_resource(uri: url)` to send a Bearer token and get a Faraday response; a 401 raises `Signet::AuthorizationError`.'
last_verified_with: "Signet 0.22.2."
last_verified_at: 2026-12-06
created_at: 2026-12-06
updated: 2026-12-06
keywords: [Signet HTTP request, Bearer token, Ruby API client]
links:
  - title: Protected resource
    url: https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_protected_resource-instance_method
  - title: Signet cheatsheet
    url: /signet
---

## Requests
<!-- {: .-snippets} -->

### Fetch a resource
<!-- {: .-snippet} -->

```ruby
resp = client.fetch_protected_resource(
  uri: "https://api.example.com/me"
)
resp.status # => 200
```
<!-- {: data-highlight="fetch_protected_resource"} -->

**Sends a Bearer token.** Signet adds `Authorization: Bearer` and `Cache-Control: no-store`, then returns a Faraday response. See [protected resource](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_protected_resource-instance_method).

### Post with options
<!-- {: .-snippet} -->

```ruby
client.fetch_protected_resource(
  uri: "https://api.example.com/me",
  method: :post,
  body: "a=1"
)
```
<!-- {: data-highlight="method: :post; body:"} -->

**Supports any HTTP method.** Pass `headers:` for extra headers; only 401 raises, other statuses return normally. See [protected resource](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_protected_resource-instance_method).

### Build a request
<!-- {: .-snippet} -->

```ruby
req = client.generate_authenticated_request(
  uri: url,
  connection: Faraday.default_connection
)
req["Authorization"] # => "Bearer tok"
```
<!-- {: data-highlight="generate_authenticated_request"} -->

**Builds a Faraday request.** Signet has no `client.get` or `client.post`; use the request with your own connection. See [authenticated request](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#generate_authenticated_request-instance_method).
