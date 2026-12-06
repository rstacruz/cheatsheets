---
title: How to expand and match URI templates in Ruby
link_title: Expand URI templates
subtitle: RFC 6570 expansions and captures
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
layout: snippet
parent: /addressable
description: 'Use `Addressable::Template.new(pattern).expand(vars).to_s` to fill an RFC 6570 template with Ruby values.'
last_verified_with: "Addressable 2.10.0, Ruby 3.4.13."
created_at: 2026-12-06
updated: 2026-12-06
links:
  - title: Addressable::Template documentation
    url: https://www.rubydoc.info/gems/addressable/Addressable/Template
  - title: RFC 6570
    url: https://www.rfc-editor.org/rfc/rfc6570
  - title: Addressable cheatsheet
    url: /addressable
---

## URI templates
<!-- {: .-snippets} -->

### Expand a template
<!-- {: .-snippet} -->

```ruby
require 'addressable/template'

template = Addressable::Template.new(
  'https://ex.co/users{/id}{?q}'
)
template.expand(
  'id' => 42, 'q' => 'a b'
).to_s
# => "https://ex.co/users/42?q=a%20b"
```
<!-- {: data-highlight="expand"} -->

**Fills the pattern.** `{/id}` adds a path segment and `{?q}` adds a query pair; see [expand](https://www.rubydoc.info/gems/addressable/Addressable/Template#expand-instance_method).

### Match captures
<!-- {: .-snippet} -->

```ruby
template = Addressable::Template.new(
  'https://ex.co/users{/id}{?q}'
)
template.match(
  'https://ex.co/users/42?q=a%20b'
).captures
# => ["42", "a b"]
```
<!-- {: data-highlight="match"} -->

**Returns captured values.** `match` gives a `MatchData` with `captures`; `extract` gives a Hash; see [match](https://www.rubydoc.info/gems/addressable/Addressable/Template#match-instance_method).

### Extract named values
<!-- {: .-snippet} -->

```ruby
template = Addressable::Template.new(
  'https://ex.co/{+path}{?query*}'
)
result = template.extract(
  Addressable::URI.parse(
    'https://ex.co/a/b?x=1&y=two%20words'
  )
)
result['path']       # => "a/b"
result['query']['y'] # => "two words"
```
<!-- {: data-highlight="extract"} -->

**Returns named values.** `extract` maps each variable to its value; `{?query*}` collects the query parameters into a Hash; see [extract](https://www.rubydoc.info/gems/addressable/Addressable/Template#extract-instance_method).

### Fill only some variables
<!-- {: .-snippet} -->

```ruby
template = Addressable::Template.new(
  'https://ex.co/{?one,two,three}'
)
template.partial_expand(
  'one' => 1, 'three' => 3
).pattern
# => "https://ex.co/?one=1{&two}&three=3"
```
<!-- {: data-highlight="partial_expand"} -->

**Leaves gaps unexpanded.** `partial_expand` returns another Template with the missing variables intact; see [partial_expand](https://www.rubydoc.info/gems/addressable/Addressable/Template#partial_expand-instance_method).
