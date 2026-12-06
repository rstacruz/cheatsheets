---
title: Signet
subtitle: Ruby OAuth 2.0 client library
logo: { set: icon-park-outline, name: cooperative-handshake }
category: Ruby libraries
created_at: 2026-12-06
updated: 2026-12-06
last_verified_at: 2026-12-06
last_verified_with: "Signet 0.22.2."
tier: t2
fragments:
  - "signet"
  - "Client.new"
  - "authorization_u"
  - "fetch_access_to"
  - "client.code ="
  - "refresh!"
  - "expired?"
  - "expires_within?"
  - "expires_in"
  - "grant_type"
  - "client_creden"
  - "signing_key"
  - "scope:"
  - "redirect_uri"
  - "to_json"
  - "Bearer"
intro: |
  [Signet](https://github.com/googleapis/signet) is Google's Ruby OAuth 2.0 and 1.0 client library. This sheet covers client setup, grants, token refresh, and authenticated HTTP requests.
links:
  - title: Signet source
    url: https://github.com/googleapis/signet
  - title: OAuth2 client reference
    url: https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client
  - title: Ruby gem
    url: https://rubygems.org/gems/signet
---

## Get started

### Install

#### Gemfile

```ruby
gem "signet"
```

#### CLI

```sh
gem install signet
```

Requires Ruby 3.2 or newer.

See: [Ruby gem](https://rubygems.org/gems/signet)

### Create a client

```ruby
require "signet/oauth_2/client"

client = Signet::OAuth2::Client.new(
  authorization_uri: "https://accounts.google.com/o/oauth2/v2/auth",
  token_credential_uri: "https://oauth2.googleapis.com/token",
  client_id: ENV.fetch("CLIENT_ID"),
  client_secret: ENV.fetch("CLIENT_SECRET"),
  scope: ["email", "profile"],
  redirect_uri: "https://example.com/oauth/callback"
)
```
<!-- {: data-highlight="Signet::OAuth2::Client.new"} -->

`require "signet"` only loads the version; require the client file explicitly. `scope` accepts an array or a space-delimited string.

See: [Client](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client)

### Build the authorization URL

```ruby
url = client.authorization_uri
redirect_to url.to_s
```
<!-- {: data-highlight="authorization_uri"} -->

Returns an `Addressable::URI`. The endpoint must use HTTPS, and `redirect_uri` must be absolute. Signet adds `response_type=code` and `access_type=offline` by default; pass `access_type: "online"` to opt out. Extra options become query parameters.

See: [Authorization URI](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#authorization_uri-instance_method)

### Exchange the code

```ruby
client.code = params["code"]
token = client.fetch_access_token!
client.access_token  # => "..."
```
<!-- {: data-highlight="fetch_access_token!"} -->

Returns the parsed token hash with string keys, clears `code`, and sets `access_token`, `refresh_token`, and `expires_at`.

See: [Fetch an access token](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_access_token!-instance_method)

### Fetch a profile

```ruby
response = client.fetch_protected_resource(
  uri: "https://www.googleapis.com/oauth2/v3/userinfo"
)
response.status  # => 200
response.body    # JSON string
```
<!-- {: data-highlight="fetch_protected_resource"} -->

Adds `Authorization: Bearer` and `Cache-Control: no-store`; a 401 response raises `Signet::AuthorizationError`.

See: [Protected resource](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_protected_resource-instance_method)

### The authorization-code flow

```mermaid
flowchart LR
  accTitle: Browser consents, app holds tokens
  accDescr: App redirects browser, exchanges code, calls API.
  B["`**Browser**<br>user signs in`"]
  C["`**Signet client**<br>holds tokens`"]
  A["`**Auth server**<br>issues code`"]
  T["`**Token endpoint**<br>issues token`"]
  R["`**Resource API**<br>accepts Bearer`"]
  C -->|"redirect"| B
  B -->|"authorize"| A
  A -->|"code"| C
  C -->|"exchange"| T
  T -->|"access token"| C
  C -->|"Bearer call"| R
```

The browser handles consent; Signet keeps the tokens and attaches them to API calls.

See: [OAuth 2.0 authorization code flow](https://developers.google.com/identity/protocols/oauth2/web-server)

## Token lifetime

<!-- {: .-three-column} -->

### Check expiry

```ruby
client.expired?            # => false
client.expires_within?(60) # => false
client.expires_in          # => 3600
```
<!-- {: data-highlight="expired?; expires_within?"} -->

`expires_in` is the token's lifetime, not seconds left. With no `expires_at`, both checks return `false`; there is no `expires?` method.

See: [Expiry methods](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#expired%3F-instance_method)

### Refresh proactively

```ruby
if client.expires_within?(60)
  client.refresh!
end
```
<!-- {: data-highlight="refresh!"} -->

`refresh!` is `fetch_access_token!`; the refresh grant is inferred only when a refresh token is present and `code` is absent.

See: [Refresh](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#refresh!-instance_method)

### Persist and restore

#### Save

```ruby
json = client.to_json
```
<!-- {: data-highlight="to_json"} -->

#### Restore

```ruby
client.update_token!(JSON.parse(json))
```
<!-- {: data-highlight="update_token!"} -->

The JSON contains `client_secret` and every token, so store it securely. Restore into a client already configured with the same endpoints, client ID, and secret; `update_token!` restores token fields only.

See: [to_json](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#to_json-instance_method), [update_token!](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#update_token!-instance_method)

## Grants and credentials

### Client credentials

```ruby
client = Signet::OAuth2::Client.new(
  token_credential_uri: "https://auth.example.com/token",
  client_id: ENV.fetch("CLIENT_ID"),
  client_secret: ENV.fetch("CLIENT_SECRET")
)
client.grant_type = "client_credentials"
client.fetch_access_token!(scope: "api.read")
```
<!-- {: data-highlight='grant_type = "client_credentials"'} -->

Assign `grant_type` after `new`; it is not a constructor option. Pass `scope:` explicitly or use `use_configured_scope: true`.

See: [Grant types](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#grant_type-instance_method)

### Service account

```ruby
require "openssl"

client = Signet::OAuth2::Client.new(
  token_credential_uri: "https://oauth2.googleapis.com/token",
  issuer: ENV.fetch("SERVICE_ACCOUNT_EMAIL"),
  audience: "https://oauth2.googleapis.com/token",
  signing_key: OpenSSL::PKey::RSA.new(File.read("key.pem")),
  scope: "https://www.googleapis.com/auth/cloud-platform"
)
client.fetch_access_token!
```
<!-- {: data-highlight="issuer; signing_key"} -->

`issuer` and `signing_key` infer the JWT-bearer grant; use `sub:` to impersonate a user. String keys use HS256. The client signs a short-lived JWT with `signing_key` and exchanges it at `token_credential_uri`.

See: [Service accounts](https://cloud.google.com/iam/docs/service-account-overview)

### OAuth 1.0 credentials

```ruby
require "signet/oauth_1/credential"

cred = Signet::OAuth1::Credential.new("token", "secret")
cred.key          # => "token"
cred.to_hash.keys
# => ["oauth_token", "oauth_token_secret"]
```
<!-- {: data-highlight="Signet::OAuth1::Credential.new"} -->

OAuth 2.0 credentials are fields on the client; only OAuth 1.0 has a separate credential class.

See: [OAuth1 credential](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth1/Credential)

## HTTP requests

### Custom request options

```ruby
response = client.fetch_protected_resource(
  uri: "https://api.example.com/v1/me",
  method: :post,
  headers: { "Accept" => "application/json" },
  body: "a=1"
)
```
<!-- {: data-highlight="method: :post; headers:; body:"} -->

Returns a Faraday response for any status except 401; there are no `client.get` or `client.post` helpers.

See: [Protected resource](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#fetch_protected_resource-instance_method)

### Build an authenticated request

```ruby
conn = Faraday.new { |f| f.response :json }

req = client.generate_authenticated_request(
  method: :post,
  uri: "https://api.example.com/v1/me",
  connection: conn
)
req["Authorization"]  # => "Bearer ..."
```
<!-- {: data-highlight="generate_authenticated_request"} -->

Pass a Faraday connection so your middleware applies; send the request with `conn.app.call(req.to_env(conn))`.

See: [Authenticated request](https://rubydoc.info/gems/signet/0.22.2/Signet/OAuth2/Client#generate_authenticated_request-instance_method)

### Handle errors

```ruby
begin
  client.fetch_access_token!
rescue Signet::AuthorizationError => e
  e.response.body
  # => '{"error":"invalid_grant"}'

rescue Signet::RemoteServerError
  retry
end
```
<!-- {: data-highlight="AuthorizationError; RemoteServerError"} -->

#### Token endpoint status

| Class | Status |
| --- | --- |
| `Signet::AuthorizationError` | 400, 401, 403 |
| `Signet::RemoteServerError` | 5xx |
| `Signet::UnexpectedStatusError` | other non-200 |
| `Signet::ParseError` | malformed body |
<!-- {: .-headers} -->

See: [Errors](https://github.com/googleapis/signet/blob/main/lib/signet/errors.rb)
