---
title: How to strip HTML tags in Ruby
link_title: Strip HTML tags
subtitle: Keep the readable text
logo: { set: icon-park-outline, name: text }
category: Ruby libraries
layout: snippet
parent: /loofah
description: 'Run `Loofah.scrub_html5_fragment(html, :prune).text` to strip tags and discard unsafe markup, leaving plain text from allowed elements.'
last_verified_with: "Loofah 2.25.3, Nokogiri 1.19.7, Ruby 3.4.13."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Loofah scrubbers
    url: https://rubydoc.info/gems/loofah/Loofah/Scrubbers
  - title: Loofah cheatsheet
    url: /loofah
---

## Stripping tags
<!-- {: .-snippets} -->

### Strip all markup
<!-- {: .-snippet} -->

```ruby
require 'loofah'

html = '<p>Hello <b>world</b></p>'
Loofah.scrub_html5_fragment(html, :prune).text
# => "Hello world"
```
<!-- {: data-highlight=".text"} -->

**Keeps the readable text.** `:prune` removes unsafe nodes before `.text` joins what remains. See [Scrubbers](https://rubydoc.info/gems/loofah/Loofah/Scrubbers).

### Return safe HTML
<!-- {: .-snippet} -->

```ruby
html = '<p>Hello <b>world</b></p>'
Loofah.scrub_html5_fragment(html, :prune).to_s
# => "<p>Hello <b>world</b></p>"
```
<!-- {: data-highlight=".to_s"} -->

**Preserves safe tags.** Use `to_s` instead of `text` when the result is rendered as HTML. See [Loofah](https://rubydoc.info/gems/loofah/Loofah).
