---
title: How to URL-encode a string in Ruby
link_title: URL-encode a string
subtitle: Encode and decode URL values
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
layout: snippet
parent: /addressable
description: 'Run `Addressable::URI.form_encode("q" => "a b")` to get `q=a+b`; use `encode_component` to encode a single value.'
last_verified_with: "Addressable 2.10.0, Ruby 3.4.13."
created_at: 2026-12-06
updated: 2026-12-06
links:
  - title: Addressable::URI documentation
    url: https://www.rubydoc.info/gems/addressable/Addressable/URI
  - title: Addressable cheatsheet
    url: /addressable
---

## Encoding values
<!-- {: .-snippets} -->

### Encode a form body
<!-- {: .-snippet} -->

```ruby
require 'addressable/uri'

Addressable::URI.form_encode(
  'q' => 'hello world',
  'a' => 'b&c'
)
# => "q=hello+world&a=b%26c"
```
<!-- {: data-highlight="form_encode"} -->

**Encodes a form body.** Spaces become `+`; reserved characters inside values are escaped; see [form_encode](https://www.rubydoc.info/gems/addressable/Addressable/URI.form_encode).

### Encode one value
<!-- {: .-snippet} -->

```ruby
Addressable::URI.encode_component(
  'a b/c?d',
  Addressable::URI::CharacterClasses::UNRESERVED
)
# => "a%20b%2Fc%3Fd"
```
<!-- {: data-highlight="UNRESERVED"} -->

**Escapes reserved characters.** The default class leaves `/` and `?` intact; `UNRESERVED` encodes them; see [encode_component](https://www.rubydoc.info/gems/addressable/Addressable/URI.encode_component).

### Decode a value
<!-- {: .-snippet} -->

```ruby
Addressable::URI.unencode_component('a%20b%2Fc')
# => "a b/c"
```
<!-- {: data-highlight="unencode_component"} -->

**Decodes percent escapes.** Reserved characters are decoded too, so use it on a component rather than a whole URL; see [unencode_component](https://www.rubydoc.info/gems/addressable/Addressable/URI.unencode_component).

### Decode a form body
<!-- {: .-snippet} -->

```ruby
Addressable::URI.form_unencode(
  'q=hello+world&a=b%26c'
)
# => [["q", "hello world"], ["a", "b&c"]]
```
<!-- {: data-highlight="form_unencode"} -->

**Splits form pairs.** It returns an array of pairs, so repeated keys survive; see [form_unencode](https://www.rubydoc.info/gems/addressable/Addressable/URI.form_unencode).
