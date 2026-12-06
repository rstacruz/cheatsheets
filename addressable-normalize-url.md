---
title: How to normalize a URL in Ruby
link_title: Normalize a URL
subtitle: Canonical forms and sorted queries
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
layout: snippet
parent: /addressable
description: 'Use `Addressable::URI.parse(url).normalize.to_s` to lowercase hosts, drop default ports, and resolve dot segments.'
last_verified_with: "Addressable 2.10.0, Ruby 3.4.13."
created_at: 2026-12-06
updated: 2026-12-06
links:
  - title: Addressable::URI documentation
    url: https://www.rubydoc.info/gems/addressable/Addressable/URI
  - title: Addressable cheatsheet
    url: /addressable
---

## Normalizing URLs
<!-- {: .-snippets} -->

### Normalize a URL
<!-- {: .-snippet} -->

```ruby
require 'addressable/uri'

uri = Addressable::URI.parse(
  'HTTP://Ex.Co:80/a/../b?q=a%7eb'
)
uri.normalize.to_s
# => "http://ex.co/b?q=a~b"
```
<!-- {: data-highlight="normalize"} -->

**Canonicalizes the URL.** It lowercases the scheme and host, drops the default port, resolves `..`, and decodes unreserved escapes; see [normalize](https://www.rubydoc.info/gems/addressable/Addressable/URI#normalize-instance_method).

### Sort query pairs
<!-- {: .-snippet} -->

```ruby
uri = Addressable::URI.parse(
  'http://ex.co/?b=2&a=1'
)
uri.normalized_query(:sorted)
# => "a=1&b=2"
```
<!-- {: data-highlight=":sorted"} -->

**Sorts query pairs.** Add `:compacted` to drop duplicate and empty pairs, or combine both flags; see [normalized_query](https://www.rubydoc.info/gems/addressable/Addressable/URI#normalized_query-instance_method).

### Show a Unicode host
<!-- {: .-snippet} -->

```ruby
uri = Addressable::URI.parse(
  'http://www.xn--8ws00zhy3a.com/'
)
uri.display_uri.to_s
# => "http://www.詹姆斯.com/"
```
<!-- {: data-highlight="display_uri"} -->

**Keeps Unicode readable.** `display_uri` normalizes the URL, then returns the host in Unicode; see [display_uri](https://www.rubydoc.info/gems/addressable/Addressable/URI#display_uri-instance_method).
