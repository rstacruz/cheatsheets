---
title: How to remove script tags in Ruby
link_title: Remove script tags
subtitle: Drop scripts with their contents
logo: { set: icon-park-outline, name: filter }
category: Ruby libraries
layout: snippet
parent: /loofah
description: 'Use `Loofah.scrub_html5_fragment(html, :prune).to_s` to delete script tags with their contents; `:strip` leaves the script text behind.'
last_verified_with: "Loofah 2.25.3, Nokogiri 1.19.7, Ruby 3.4.13."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Loofah scrubbers
    url: https://rubydoc.info/gems/loofah/Loofah/Scrubbers
  - title: Loofah cheatsheet
    url: /loofah
---

## Removing scripts
<!-- {: .-snippets} -->

### Drop script subtrees
<!-- {: .-snippet} -->

```ruby
require 'loofah'

html = '<p>Keep <script>alert(1)</script>' \
       'this</p>'
Loofah.scrub_html5_fragment(html, :prune).to_s
# => "<p>Keep this</p>"
```
<!-- {: data-highlight=":prune"} -->

**Deletes the whole subtree.** `:prune` removes the script element and the code inside it. See [Prune](https://rubydoc.info/gems/loofah/Loofah/Scrubbers/Prune).

### Keep script source as text
<!-- {: .-snippet} -->

```ruby
html = '<p>Keep <script>alert(1)</script>' \
       'this</p>'
Loofah.scrub_html5_fragment(html, :strip).to_s
# => "<p>Keep alert(1)this</p>"
```
<!-- {: data-highlight=":strip"} -->

**Leaves the script's text.** `:strip` removes the tag but keeps its contents, so prefer `:prune` for untrusted input. See [Strip](https://rubydoc.info/gems/loofah/Loofah/Scrubbers/Strip).
