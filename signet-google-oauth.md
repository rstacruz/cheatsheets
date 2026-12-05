---
title: How to set up Google OAuth 2.0 with Signet
link_title: Signet Google OAuth
subtitle: Authorize Google users
logo: { set: icon-park-outline, name: cooperative-handshake }
category: Ruby libraries
layout: snippet
parent: /signet
description: 'Configure Google auth and token endpoints on `Signet::OAuth2::Client`, then exchange `params["code"]` using `fetch_access_token!`.'
last_verified_with: "Signet 0.22.2."
last_verified_at: 2026-12-06
created_at: 2026-12-06
updated: 2026-12-06
keywords: [Signet Google OAuth, Google OAuth Ruby, authorization code]
links:
  - title: Google OAuth 2.0
    url: https://developers.google.com/identity/protocols/oauth2/web-server
  - title: Signet cheatsheet
    url: /signet
---

## Google OAuth
<!-- {: .-snippets} -->

### Endpoints
<!-- {: .-snippet} -->

```ruby
google = "https://accounts.google.com"
auth_uri = "#{google}/o/oauth2/v2/auth"
token_uri = "https://oauth2.googleapis.com/token"
redirect = "https://example.com/oauth/callback"
```
<!-- {: data-highlight="auth_uri; token_uri"} -->

**Uses Google's OAuth endpoints.** Register `redirect` in Google Cloud and reuse the exact value in every request. See [Google OAuth 2.0](https://developers.google.com/identity/protocols/oauth2/web-server).

### Client
<!-- {: .-snippet} -->

```ruby
client = Signet::OAuth2::Client.new(
  authorization_uri: auth_uri,
  token_credential_uri: token_uri,
  client_id: ENV["GOOGLE_CLIENT_ID"],
  client_secret: ENV["GOOGLE_CLIENT_SECRET"],
  scope: ["openid", "email", "profile"],
  redirect_uri: redirect
)
```
<!-- {: data-highlight="Signet::OAuth2::Client.new"} -->

**Configures the authorization-code flow.** `redirect_uri` must be absolute and match the registered URI. See [client setup](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client).

### Consent URL
<!-- {: .-snippet} -->

```ruby
url = client.authorization_uri(
  access_type: "offline",
  prompt: "consent"
)
redirect_to url.to_s
```
<!-- {: data-highlight="prompt:"} -->

**Requests a refresh token.** Google returns one on first consent with `prompt: "consent"` and offline access. See [access type](https://developers.google.com/identity/protocols/oauth2/web-server).

### Exchange the code
<!-- {: .-snippet} -->

```ruby
client.code = params["code"]
client.fetch_access_token!
```
<!-- {: data-highlight="fetch_access_token!"} -->

**Exchanges the code.** The result is stored on the client as `access_token`, `refresh_token`, and `id_token`. See [token exchange](https://developers.google.com/identity/protocols/oauth2/web-server).
