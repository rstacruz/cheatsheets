---
title: How to parse a URL in Ruby
link_title: Parse a URL
subtitle: Split a URL into components
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
layout: snippet
parent: /addressable
description: 'Use `Addressable::URI.parse(url)` to split a URL into scheme, host, port, path, query, and fragment.'
last_verified_with: "Addressable 2.10.0, Ruby 3.4.13."
created_at: 2026-12-06
updated: 2026-12-06
links:
  - title: Addressable::URI documentation
    url: https://www.rubydoc.info/gems/addressable/Addressable/URI
  - title: Addressable cheatsheet
    url: /addressable
---

## Parsing URLs
<!-- {: .-snippets} -->

### Split the parts
<!-- {: .-snippet} -->

```ruby
require 'addressable/uri'

uri = Addressable::URI.parse(
  'https://ex.co:8080/a/b?q=1#top'
)
uri.scheme   # => "https"
uri.host     # => "ex.co"
uri.path     # => "/a/b"
uri.query    # => "q=1"
uri.fragment # => "top"
```
<!-- {: data-highlight="Addressable::URI.parse"} -->

**Splits the URL.** `port` is ready as `8080`; components stay as written until you call `normalize`; see [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI).

### Infer a default port
<!-- {: .-snippet} -->

```ruby
uri = Addressable::URI.parse('http://ex.co/')
uri.port          # => nil
uri.inferred_port # => 80
```
<!-- {: data-highlight="inferred_port"} -->

**Infers the scheme default.** `inferred_port` returns the scheme's port when the URL omits one; see [inferred_port](https://www.rubydoc.info/gems/addressable/Addressable/URI#inferred_port-instance_method).

### Guess a scheme
<!-- {: .-snippet} -->

```ruby
Addressable::URI.heuristic_parse(
  'ex.co/a/b'
).to_s
# => "http://ex.co/a/b"
```
<!-- {: data-highlight="heuristic_parse"} -->

**Adds an assumed scheme.** Heuristic parsing is for friendly user input, not validation; see [heuristic_parse](https://www.rubydoc.info/gems/addressable/Addressable/URI.heuristic_parse).

### Parse a Unicode host
<!-- {: .-snippet} -->

```ruby
Addressable::URI.parse(
  'http://例え.テスト/'
).to_s
# => "http://例え.テスト/"
```

**Accepts IRIs.** Ruby's standard `URI.parse` rejects non-ASCII hosts with `URI::InvalidURIError`; see [Addressable](https://github.com/sporkmonger/addressable).
