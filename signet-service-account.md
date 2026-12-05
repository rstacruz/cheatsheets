---
title: How to authenticate a service account with Signet
link_title: Signet service account
subtitle: Use the JWT bearer grant
logo: { set: icon-park-outline, name: cooperative-handshake }
category: Ruby libraries
layout: snippet
parent: /signet
description: 'Configure `Signet::OAuth2::Client` with `issuer`, `audience`, and an RSA `signing_key`, then call `fetch_access_token!` for a JWT-bearer token.'
last_verified_with: "Signet 0.22.2."
last_verified_at: 2026-12-06
created_at: 2026-12-06
updated: 2026-12-06
keywords: [Signet service account, JWT bearer grant, Google OAuth Ruby]
links:
  - title: Service accounts
    url: https://cloud.google.com/docs/authentication/service-accounts
  - title: Signet cheatsheet
    url: /signet
---

## Service account
<!-- {: .-snippets} -->

### Get a token
<!-- {: .-snippet} -->

#### Configuration

```ruby
token_uri = "https://oauth2.googleapis.com/token"
base = "https://www.googleapis.com/auth"
scope = "#{base}/cloud-platform"
```

#### Client

```ruby
key = OpenSSL::PKey::RSA.new(
  File.read("service-account.pem")
)
client = Signet::OAuth2::Client.new(
  token_credential_uri: token_uri,
  issuer: ENV["SERVICE_ACCOUNT_EMAIL"],
  audience: token_uri,
  signing_key: key,
  scope: scope
)
client.fetch_access_token!
```
<!-- {: data-highlight="issuer; signing_key"} -->

**Infers the JWT-bearer grant.** `issuer` and `signing_key` select it automatically; add `sub:` to impersonate a user. See [service accounts](https://cloud.google.com/docs/authentication/service-accounts).

### Inspect the assertion
<!-- {: .-snippet} -->

```ruby
jwt = client.to_jwt
```
<!-- {: data-highlight="to_jwt"} -->

**Builds a signed JWT.** RSA keys sign with RS256 and String keys with HS256; the assertion carries `iss`, `aud`, `exp`, and `scope`. See [to_jwt](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#to_jwt-instance_method).
