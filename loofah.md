---
title: Loofah
subtitle: Ruby HTML sanitization library
logo: { set: icon-park-outline, name: shield }
category: Ruby libraries
tier: t2
fragments:
  - "Loofah::Scrubber"
  - ".scrub!(:prune)"
  - "html5_fragment("
  - ":prune"
  - ":strip"
  - ":whitewash"
  - ":nofollow"
  - "Scrubber::STOP"
  - ".to_text"
  - "xml_fragment("
  - ".css('.x')"
  - "javascript:"
  - ".text"
  - ":escape"
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2026-12-07
last_verified_with: "Loofah 2.25.3, Nokogiri 1.19.7, Ruby 3.4.13."
description: A Ruby reference for Loofah's HTML sanitizers, scrubbers and fragment parsing.
intro: |
  Loofah sanitizes and transforms HTML and XML with Nokogiri, using an HTML5 safelist for untrusted markup.
links:
  - title: Loofah on GitHub
    url: https://github.com/flavorjones/loofah
  - title: Loofah API docs
    url: https://rubydoc.info/gems/loofah
  - title: Loofah on RubyGems
    url: https://rubygems.org/gems/loofah
---

## Sanitize HTML

### Install

```bash
gem install loofah
```

See: [Installation](https://github.com/flavorjones/loofah#installation)

### Sanitize a fragment
<!-- {: .-prime} -->

```ruby
require 'loofah'

html = '<b>bold</b><script>alert(1)</script>'
Loofah.scrub_html5_fragment(html, :prune).to_s
# => "<b>bold</b>"
```
<!-- {: data-highlight="scrub_html5_fragment"} -->

This is the default choice for untrusted markup: allowed tags stay, unsafe tags and their contents go. See: [Loofah module](https://rubydoc.info/gems/loofah/Loofah)

### Parse, then scrub

```ruby
html = '<b>bold</b><script>alert(1)</script>'
fragment = Loofah.html5_fragment(html)
fragment.scrub!(:prune).to_s
# => "<b>bold</b>"
```
<!-- {: data-highlight=".scrub!(:prune)"} -->

Use the two-step form when you need the fragment object before scrubbing. See: [ScrubBehavior](https://rubydoc.info/gems/loofah/Loofah/ScrubBehavior)

### Sanitize a document

```ruby
html = '<h1>Hi</h1><script>x</script>'
Loofah.scrub_html5_document(html, :prune).to_s
# => "<html><head></head><body><h1>Hi</h1></body></html>"
```
<!-- {: data-highlight="scrub_html5_document"} -->

Document output gains `html`, `head` and `body` wrappers; prefer a fragment for embedded HTML. See: [Shorthand](https://github.com/flavorjones/loofah#shorthand)

## Choose a scrubber
<!-- {: .-three-column} -->

### Strip unsafe tags

```ruby
Loofah.scrub_html5_fragment(
  '<foo>a <b>b</b></foo>', :strip
).to_s # => "a <b>b</b>"
```
<!-- {: data-highlight=":strip"} -->

Keeps the inner text and safe child tags. See: [Strip](https://rubydoc.info/gems/loofah/Loofah/Scrubbers/Strip)

### Prune subtrees

```ruby
Loofah.scrub_html5_fragment(
  '<foo>a <b>b</b></foo>', :prune
).to_s # => ""
```
<!-- {: data-highlight=":prune"} -->

Removes the element and its children; no text from that subtree survives. See: [Prune](https://rubydoc.info/gems/loofah/Loofah/Scrubbers/Prune)

### Escape markup

```ruby
Loofah.scrub_html5_fragment(
  '<foo>x</foo>', :escape
).to_s # => "&lt;foo&gt;x&lt;/foo&gt;"
```
<!-- {: data-highlight=":escape"} -->

Shows unsafe markup as text instead of removing it. See: [Escape](https://rubydoc.info/gems/loofah/Loofah/Scrubbers/Escape)

### Whitewash markup

```ruby
Loofah.scrub_html5_fragment(
  "<div style='color:red'>text</div>",
  :whitewash
).to_s # => "<div>text</div>"
```
<!-- {: data-highlight=":whitewash"} -->

Removes comments, styles and attributes along with unsafe tags. See: [Whitewash](https://rubydoc.info/gems/loofah/Loofah/Scrubbers/Whitewash)

## Customize scrubbing

### Rename nodes

#### Scrubber

```ruby
span2div = Loofah::Scrubber.new do |node|
  node.name = 'div' if node.name == 'span'
end
```
<!-- {: data-highlight="node.name"} -->

#### Use it

```ruby
Loofah.html5_fragment(
  '<span>foo</span><p>bar</p>'
).scrub!(span2div).to_s
# => "<div>foo</div><p>bar</p>"
```

A block runs on every node; subclass and define `scrub` for a reusable scrubber. See: [Scrubber](https://rubydoc.info/gems/loofah/Loofah/Scrubber)

### Stop a subtree

#### Scrubber

```ruby
drop_js = Loofah::Scrubber.new do |node|
  if node.name == 'a' &&
      node['href']&.start_with?('javascript:')
    node.remove
    Loofah::Scrubber::STOP
  end
end
```
<!-- {: data-highlight="Scrubber::STOP"} -->

#### Use it

```ruby
Loofah.scrub_html5_fragment(
  '<p><a href="javascript:boom">x</a> keep</p>',
  drop_js
).to_s # => "<p> keep</p>"
```

`STOP` skips the rest of the removed node's subtree. See: [Scrubber](https://rubydoc.info/gems/loofah/Loofah/Scrubber)

### Scrub selected nodes

#### Scrubber

```ruby
drop_x = Loofah::Scrubber.new do |node|
  node.remove if node['class'] == 'x'
end
```

#### Apply to a node set

```ruby
fragment = Loofah.html5_fragment(
  '<p>keep <span class="x">drop</span></p>'
)
fragment.css('.x').scrub!(drop_x)
fragment.to_s # => "<p>keep </p>"
```
<!-- {: data-highlight="css('.x')"} -->

`Node` and `NodeSet` both accept `scrub!`, so transformations can be scoped. See: [Nodes and node sets](https://github.com/flavorjones/loofah#nodes-and-node-sets)

### Add a link relation

```ruby
Loofah.scrub_html5_fragment(
  '<a href="https://example.com">link</a>',
  :nofollow
).to_s
# => "<a href=\"https://example.com\" rel=\"nofollow\">link</a>"
```
<!-- {: data-highlight=":nofollow"} -->

Relation scrubbers append to `rel`; `:targetblank` sets `target="_blank"`. See: [Scrubbers](https://rubydoc.info/gems/loofah/Loofah/Scrubbers)

### Chain scrubbers

```ruby
rename = Loofah::Scrubber.new do |node|
  node.name = 'div' if node.name == 'span'
end
html = '<span>hello</span> <script>alert(1)</script>'
Loofah.html5_fragment(html)
      .scrub!(:prune)
      .scrub!(rename).to_s
# => "<div>hello</div> "
```
<!-- {: data-highlight=".scrub!(rename)"} -->

Each call mutates the same fragment, so order matters. See: [Chaining scrubbers](https://github.com/flavorjones/loofah#chaining-scrubbers)

## Parse the right shape
<!-- {: .-three-column} -->

### HTML fragments

```ruby
Loofah.html5_fragment(
  '<p>one</p><p>two</p>'
).to_s
# => "<p>one</p><p>two</p>"
```
<!-- {: data-highlight="html5_fragment"} -->

No doctype or wrapper tags, and multiple root nodes are allowed. See: [Fragments vs documents](https://github.com/flavorjones/loofah#side-note-fragments-vs-documents)

### HTML documents

```ruby
Loofah.html5_document(
  '<p>one</p><p>two</p>'
).at_css('body')&.to_html
# => "<body><p>one</p><p>two</p></body>"
```
<!-- {: data-highlight="html5_document"} -->

Use a document when parsing a whole page; fragments are for embedded markup. See: [HTML5 documents](https://github.com/flavorjones/loofah#loofahhtml5document-and-loofahhtml5documentfragment)

### XML fragments

```ruby
Loofah.xml_fragment(
  '<a>one</a><b>two</b>'
).to_s # => "<a>one</a><b>two</b>"
```
<!-- {: data-highlight="xml_fragment"} -->

XML preserves element and attribute case; several roots and no doctype are allowed. See: [XML fragments](https://github.com/flavorjones/loofah#loofahxmldocument-and-loofahxmldocumentfragment)

### XML documents

```ruby
Loofah.xml_document(
  '<root><a>one</a></root>'
).to_s.lines.first.strip
# => "<?xml version=\"1.0\"?>"
```
<!-- {: data-highlight="xml_document"} -->

XML documents serialize to one root and start with an XML declaration. See: [XML documents](https://github.com/flavorjones/loofah#loofahxmldocument-and-loofahxmldocumentfragment)

## Avoid unsafe input

### `:strip` leaves script text

```ruby
Loofah.scrub_html5_fragment(
  '<p>keep <script>alert(1)</script></p>',
  :strip
).to_s # => "<p>keep alert(1)</p>"
```
<!-- {: data-highlight="alert(1)"} -->

`:strip` turns script contents into visible text; use `:prune` when removing the subtree matters. See: [Strip vs prune](https://rubydoc.info/gems/loofah/Loofah/Scrubbers)

### Encoded JavaScript URLs

```ruby
Loofah.scrub_html5_fragment(
  '<a href="&#106;avascript:alert(1)">x</a>',
  :prune
).to_s # => "<a>x</a>"
```
<!-- {: data-highlight="&#106;"} -->

Loofah decodes character references before checking URI schemes, then drops the unsafe attribute. See: [Loofah releases](https://github.com/flavorjones/loofah/releases)

### SVG scripts

```ruby
Loofah.scrub_html5_fragment(
  '<svg><script>alert(1)</script>' \
  '<circle r="1"/></svg>',
  :prune
).to_s
# => "<svg><circle r=\"1\"></circle></svg>"
```
<!-- {: data-highlight="<script>"} -->

Scripts inside SVG and MathML are pruned too. See: [HTML5 scrub](https://rubydoc.info/gems/loofah/Loofah/HTML5/Scrub)

### XML uses the HTML5 safelist

```ruby
Loofah.scrub_xml_fragment(
  '<root><b>bold</b></root>', :prune
).to_s # => ""
```
<!-- {: data-highlight="scrub_xml_fragment"} -->

Built-in scrubbers apply HTML5 safelist rules to XML, so `<root>` is pruned; use a custom scrubber for XML-aware rules. See: [Scrubbers](https://rubydoc.info/gems/loofah/Loofah/Scrubbers)

## Extract text

### Concatenate text

```ruby
Loofah.html5_fragment(
  '<h1>Title</h1><div>Content<br>Next line</div>'
).text # => "TitleContentNext line"
```
<!-- {: data-highlight=".text"} -->

`text` joins text nodes without adding separators. See: [Text behavior](https://rubydoc.info/gems/loofah/Loofah/TextBehavior)

### Preserve block breaks

```ruby
Loofah.html5_fragment(
  '<h1>Title</h1><div>Content<br>Next line</div>'
).to_text
# => "\nTitle\n\nContent\nNext line\n"
```
<!-- {: data-highlight=".to_text"} -->

`to_text` adds line breaks around block and `<br>` elements. See: [Text behavior](https://rubydoc.info/gems/loofah/Loofah/TextBehavior)
