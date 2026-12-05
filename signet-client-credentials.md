---
title: How to use the client credentials grant with Signet
link_title: Signet client credentials
subtitle: Get a machine-to-machine token
logo: { set: icon-park-outline, name: cooperative-handshake }
category: Ruby libraries
layout: snippet
parent: /signet
description: 'Set `client.grant_type = "client_credentials"` after construction, then call `fetch_access_token!(scope:)` to get a machine-to-machine token.'
last_verified_with: "Signet 0.22.2."
last_verified_at: 2026-12-06
created_at: 2026-12-06
updated: 2026-12-06
keywords: [Signet client credentials, OAuth2 machine token, Ruby OAuth 2.0]
links:
  - title: Grant types
    url: https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#grant_type-instance_method
  - title: Signet cheatsheet
    url: /signet
---

## Client credentials
<!-- {: .-snippets} -->

### Get a token
<!-- {: .-snippet} -->

#### Endpoint

```ruby
token_uri = "https://example.com/token"
```

#### Client

```ruby
client = Signet::OAuth2::Client.new(
  token_credential_uri: token_uri,
  client_id: ENV["CLIENT_ID"],
  client_secret: ENV["CLIENT_SECRET"]
)
client.grant_type = "client_credentials"
```
<!-- {: data-highlight='grant_type = "client_credentials"'} -->

#### Token

```ruby
client.fetch_access_token!(scope: "api.read")
```

**Assigns the grant after `new`.** `grant_type` is not a constructor option, and scope is only sent with `scope:` or `use_configured_scope: true`. See [grant types](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#grant_type-instance_method).

### Use configured scope
<!-- {: .-snippet} -->

```ruby
client.scope = "api.read"
client.fetch_access_token!(
  use_configured_scope: true
)
```
<!-- {: data-highlight="use_configured_scope:"} -->

**Reuses the client's scope.** Without this option or `scope:`, the token request sends no scope. See [fetch_access_token!](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_access_token!-instance_method).

### Authenticate with Basic
<!-- {: .-snippet} -->

```ruby
client.fetch_access_token!(
  use_basic_auth: true,
  scope: "api.read"
)
```
<!-- {: data-highlight="use_basic_auth:"} -->

**Uses an Authorization header.** The client ID and secret leave the form body. See [fetch_access_token!](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_access_token!-instance_method).
