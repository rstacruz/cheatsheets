---
title: How to parse an HTML fragment in Ruby
link_title: Parse HTML fragment
subtitle: Avoid wrapper tags
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
layout: snippet
parent: /loofah
description: 'Parse `Loofah.html5_fragment(html).to_s` to keep multiple root nodes without `html` or `body` wrappers; use a document for full pages.'
last_verified_with: "Loofah 2.25.3, Nokogiri 1.19.7, Ruby 3.4.13."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Fragments vs documents
    url: https://github.com/flavorjones/loofah#side-note-fragments-vs-documents
  - title: Loofah cheatsheet
    url: /loofah
---

## Parsing HTML
<!-- {: .-snippets} -->

### Parse a fragment
<!-- {: .-snippet} -->

```ruby
require 'loofah'

html = '<p>one</p><p>two</p>'
Loofah.html5_fragment(html).to_s
# => "<p>one</p><p>two</p>"
```
<!-- {: data-highlight="html5_fragment"} -->

**Keeps the markup as given.** Fragments allow multiple roots and add no `html` or `body` tags. See [Fragments vs documents](https://github.com/flavorjones/loofah#side-note-fragments-vs-documents).

### Add the page structure
<!-- {: .-snippet} -->

```ruby
html = '<p>one</p><p>two</p>'
doc = Loofah.html5_document(html)
doc.at_css('body')&.to_html
# => "<body><p>one</p><p>two</p></body>"
```
<!-- {: data-highlight="html5_document"} -->

**Adds the page structure.** Documents wrap the input in `html`, `head` and `body`. See [HTML5 documents](https://github.com/flavorjones/loofah#loofahhtml5document-and-loofahhtml5documentfragment).
