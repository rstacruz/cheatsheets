---
title: How to handle Signet OAuth errors
link_title: Signet errors
subtitle: Rescue token and request failures
logo: { set: icon-park-outline, name: cooperative-handshake }
category: Ruby libraries
layout: snippet
parent: /signet
description: 'Rescue `Signet::AuthorizationError` for 400/401/403, `Signet::RemoteServerError` for 5xx, and `Signet::ParseError` for malformed token responses.'
last_verified_with: "Signet 0.22.2."
last_verified_at: 2026-12-06
created_at: 2026-12-06
updated: 2026-12-06
keywords: [Signet errors, OAuth2 error handling, Ruby token exchange]
links:
  - title: Error classes
    url: https://github.com/googleapis/signet/blob/main/lib/signet/errors.rb
  - title: Signet cheatsheet
    url: /signet
---

## Errors
<!-- {: .-snippets} -->

### Token errors
<!-- {: .-snippet} -->

```ruby
begin
  client.fetch_access_token!
rescue Signet::AuthorizationError => e
  e.response.body
rescue Signet::RemoteServerError
  retry
rescue Signet::UnexpectedStatusError, \
       Signet::ParseError

  # report the token response
end
```
<!-- {: data-highlight="AuthorizationError; RemoteServerError"} -->

**Maps HTTP statuses to classes.** 400/401/403 raises `AuthorizationError`, 5xx raises `RemoteServerError`, other statuses raise `UnexpectedStatusError`, and malformed bodies raise `ParseError`. `e.response.body` carries the provider's error description. See [error classes](https://github.com/googleapis/signet/blob/main/lib/signet/errors.rb).

### Unauthorized resource
<!-- {: .-snippet} -->

```ruby
begin
  client.fetch_protected_resource(uri: url)
rescue Signet::AuthorizationError
  client.refresh!
  retry
end
```
<!-- {: data-highlight="refresh!"} -->

**Retries after a 401.** `fetch_protected_resource` raises only on 401; other response statuses return normally. See [protected resource](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_protected_resource-instance_method).

### Unsafe endpoint
<!-- {: .-snippet} -->

```ruby
client.authorization_uri =
  "http://example.com/auth"
client.authorization_uri
# Signet::UnsafeOperationError on HTTP
```
<!-- {: data-highlight="UnsafeOperationError"} -->

**Requires TLS.** `authorization_uri` raises when the endpoint is not HTTPS. See [authorization_uri](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#authorization_uri-instance_method).
