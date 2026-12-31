---
title: How to read and change query parameters in Ruby
link_title: Query parameters
subtitle: Read, replace, and preserve pairs
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
layout: snippet
parent: /addressable
description: 'Use `uri.query_values` to read decoded parameters, `query_values(Array)` to keep duplicates, and `query_values = hash` to replace them.'
last_verified_with: "Addressable 2.10.0, Ruby 3.4.13."
created_at: 2026-12-06
updated: 2026-12-06
links:
  - title: Addressable::URI documentation
    url: https://www.rubydoc.info/gems/addressable/Addressable/URI
  - title: Addressable cheatsheet
    url: /addressable
---

## Query parameters
<!-- {: .-snippets} -->

### Read parameters
<!-- {: .-snippet} -->

```ruby
require 'addressable/uri'

uri = Addressable::URI.parse(
  'https://ex.co/?q=hello+world&n=3'
)
uri.query_values
# => {"q" => "hello world", "n" => "3"}
```
<!-- {: data-highlight="query_values"} -->

**Reads decoded values.** Values are strings; a key with no value maps to `nil`, and for HTTP(S) URLs `+` becomes a space; see [query_values](https://www.rubydoc.info/gems/addressable/Addressable/URI#query_values-instance_method).

### Keep repeated keys
<!-- {: .-snippet} -->

```ruby
uri = Addressable::URI.parse(
  'https://ex.co/?a=1&a=2'
)
uri.query_values(Array)
# => [["a", "1"], ["a", "2"]]
```
<!-- {: data-highlight="query_values(Array)"} -->

**Preserves every pair.** The default Hash keeps only the last value for a repeated key; see [query_values](https://www.rubydoc.info/gems/addressable/Addressable/URI#query_values-instance_method).

### Replace the query
<!-- {: .-snippet} -->

```ruby
uri = Addressable::URI.parse(
  'https://ex.co/?old=1'
)
uri.query_values = {
  'q' => 'a b', 'tag' => %w[x y]
}
uri.to_s
# => "https://ex.co/?q=a%20b&tag=x&tag=y"
```
<!-- {: data-highlight="uri.query_values ="} -->

**Replaces the whole query.** Arrays become repeated keys, and spaces become `%20`; see [query_values=](https://www.rubydoc.info/gems/addressable/Addressable/URI#query_values=-instance_method).
