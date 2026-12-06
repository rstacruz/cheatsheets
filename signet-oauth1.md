---
title: How to sign OAuth 1.0 requests with Signet
link_title: Signet OAuth 1.0
subtitle: Sign three-legged requests
logo: { set: icon-park-outline, name: cooperative-handshake }
category: Ruby libraries
layout: snippet
parent: /signet
description: 'Use `Signet::OAuth1::Client` with consumer credentials, exchange a request token, then call `fetch_protected_resource` to sign API requests.'
last_verified_with: "Signet 0.22.2."
last_verified_at: 2026-12-06
created_at: 2026-12-06
updated: 2026-12-06
keywords: [Signet OAuth 1.0, OAuth1 request signing, Ruby HMAC SHA1]
links:
  - title: OAuth1 client
    url: https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth1/Client
  - title: Signet cheatsheet
    url: /signet
---

## OAuth 1.0
<!-- {: .-snippets} -->

### Sign a request
<!-- {: .-snippet} -->

```ruby
client.fetch_protected_resource(
  uri: "https://api.example.com/me"
)
```
<!-- {: data-highlight="fetch_protected_resource"} -->

**Signs the request.** Once the client is configured, it signs calls with HMAC-SHA1 by default; RSA-SHA1 and PLAINTEXT are also available. See [protected resource](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth1/Client#fetch_protected_resource-instance_method).

### Create a client
<!-- {: .-snippet} -->

```ruby
client = Signet::OAuth1::Client.new(
  temporary_credential_uri: request_uri,
  authorization_uri: authorize_uri,
  token_credential_uri: token_uri,
  client_credential_key: consumer_key,
  client_credential_secret: consumer_secret,
  callback: "https://example.com/callback"
)
```
<!-- {: data-highlight="Signet::OAuth1::Client.new"} -->

**Configures three endpoints.** `consumer_key` is an alias for `client_credential_key`; `callback` must match the registered callback. See [OAuth1 client](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth1/Client).

### Complete the flow
<!-- {: .-snippet} -->

#### Redirect

```ruby
client.fetch_temporary_credential!
redirect_to client.authorization_uri.to_s
```
<!-- {: data-highlight="fetch_temporary_credential!"} -->

#### Callback

```ruby
client.fetch_token_credential!(
  verifier: params["oauth_verifier"]
)
```
<!-- {: data-highlight="fetch_token_credential!"} -->

**Exchanges the verifier.** The redirect and the callback are separate requests; pass the verifier after the user authorizes. See [OAuth1 client](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth1/Client).

### Credential pair
<!-- {: .-snippet} -->

```ruby
cred = Signet::OAuth1::Credential.new(
  "token", "secret"
)
cred.to_hash.keys
# ["oauth_token", "oauth_token_secret"]
```
<!-- {: data-highlight="Signet::OAuth1::Credential.new"} -->

**Stores a token and secret.** OAuth 1.0 has a credential class; OAuth 2.0 tokens are fields on the client. See [credential](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth1/Credential).
