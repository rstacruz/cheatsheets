---
title: How to refresh an access token with Signet
link_title: Signet refresh token
subtitle: Keep tokens current
logo: { set: icon-park-outline, name: cooperative-handshake }
category: Ruby libraries
layout: snippet
parent: /signet
description: 'Call `client.refresh!` when `client.expires_within?(60)` is true; it mutates the client with a new access token and expiry.'
last_verified_with: "Signet 0.22.2."
last_verified_at: 2026-12-06
created_at: 2026-12-06
updated: 2026-12-06
keywords: [Signet refresh token, OAuth2 expiry, Ruby OAuth 2.0]
links:
  - title: Refresh a token
    url: https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#refresh!-instance_method
  - title: Signet cheatsheet
    url: /signet
---

## Refresh
<!-- {: .-snippets} -->

### Refresh before expiry
<!-- {: .-snippet} -->

```ruby
client.refresh! if client.expires_within?(60)
client.access_token # => "tok2"
```
<!-- {: data-highlight="refresh!"} -->

**Refreshes proactively.** `refresh!` requires a refresh token and updates `access_token` and `expires_at` in place; `refresh_token` changes only when the provider returns a new one. See [refresh!](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#refresh!-instance_method).

### Check expiry
<!-- {: .-snippet} -->

```ruby
client.expired?            # => false
client.expires_within?(60) # => false
client.expires_in          # => 3600
```
<!-- {: data-highlight="expired?; expires_within?"} -->

**Checks token lifetime.** Both predicates return false when `expires_at` is nil; `expires_in` is the original lifetime, not seconds left. See [expiry methods](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#expired%3F-instance_method).
