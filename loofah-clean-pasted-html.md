---
title: How to clean pasted HTML in Ruby
link_title: Clean pasted HTML
subtitle: Tidy rich-text markup
logo: { set: icon-park-outline, name: shield }
category: Ruby libraries
layout: snippet
parent: /loofah
description: 'Use `Loofah.scrub_html5_fragment(html, :whitewash).to_s` to remove attributes, styles, comments and unsafe tags from pasted markup.'
last_verified_with: "Loofah 2.25.3, Nokogiri 1.19.7, Ruby 3.4.13."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Loofah scrubbers
    url: https://rubydoc.info/gems/loofah/Loofah/Scrubbers
  - title: Loofah cheatsheet
    url: /loofah
---

## Cleaning markup
<!-- {: .-snippets} -->

### Whitewash pasted markup
<!-- {: .-snippet} -->

```ruby
require 'loofah'

html = "<div class='x' style='color:red'>" \
       "text</div>"
Loofah.scrub_html5_fragment(
  html, :whitewash
).to_s
# => "<div>text</div>"
```
<!-- {: data-highlight=":whitewash"} -->

**Strips all attributes.** `:whitewash` also drops styles, comments and unsafe tags. See [Whitewash](https://rubydoc.info/gems/loofah/Loofah/Scrubbers/Whitewash).

### Escape unknown tags
<!-- {: .-snippet} -->

```ruby
Loofah.scrub_html5_fragment(
  '<p>Keep <foo>this?</foo></p>', :escape
).to_s
# => "<p>Keep &lt;foo&gt;this?&lt;/foo&gt;</p>"
```
<!-- {: data-highlight=":escape"} -->

**Shows tags as text.** `:escape` entity-escapes unsafe tags while keeping allowed ones. See [Escape](https://rubydoc.info/gems/loofah/Loofah/Scrubbers/Escape).
