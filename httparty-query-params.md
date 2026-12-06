---
title: How to set default query params in HTTParty
link_title: HTTParty default params
subtitle: Reuse params across requests
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
layout: snippet
parent: /httparty
description: 'Call `default_params version: 2` on an HTTParty client to append query values to every request; a per-call `query:` value with the same key wins.'
last_verified_with: "HTTParty 0.25.1, Ruby 3.4.13."
last_verified_at: 2026-12-07
created_at: 2026-12-07
updated: 2026-12-07
keywords: [HTTParty query params, default_params, repeated keys]
links:
  - title: whoismyrep example
    url: https://github.com/jnunemaker/httparty/blob/main/examples/whoismyrep.rb
  - title: HTTParty cheatsheet
    url: /httparty
---

## Default query params
<!-- {: .-snippets} -->

### Add default params
<!-- {: .-snippet} -->

```ruby
class Api
  include HTTParty
  base_uri 'https://api.example.com'
  default_params version: 2
end
```
<!-- {: data-highlight="default_params"} -->

**Appends to every call.** `default_params` merge into each request's query string. See [default_params](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#default_params-instance_method).

### Override one value
<!-- {: .-snippet} -->

```ruby
response = Api.get(
  '/items',
  query: { version: 3 }
)
```
<!-- {: data-highlight="query:"} -->

**Overrides the default.** A per-call `query:` value wins when the same key appears in `default_params`. See [HTTParty::Request](https://www.rubydoc.info/gems/httparty/HTTParty/Request).

### Encode repeated keys
<!-- {: .-snippet} -->

```ruby
HTTParty.get(url, query: { tag: %w[a b] })
# GET /json?tag%5B%5D=a&tag%5B%5D=b
```
<!-- {: data-highlight="tag: %w[a b]"} -->

**Repeats the key.** Arrays become `tag[]=a&tag[]=b` in the encoded URL. See [HashConversions](https://www.rubydoc.info/gems/httparty/HTTParty/HashConversions).
