---
title: How to write a custom Loofah scrubber
link_title: Write a custom scrubber
subtitle: Rewrite or remove nodes
logo: { set: icon-park-outline, name: code-brackets }
category: Ruby libraries
layout: snippet
parent: /loofah
description: 'Build a `Loofah::Scrubber` block and pass it to `Loofah.scrub_html5_fragment` to rename nodes or remove subtrees in HTML and XML.'
last_verified_with: "Loofah 2.25.3, Nokogiri 1.19.7, Ruby 3.4.13."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Loofah::Scrubber
    url: https://rubydoc.info/gems/loofah/Loofah/Scrubber
  - title: Loofah cheatsheet
    url: /loofah
---

## Writing scrubbers
<!-- {: .-snippets} -->

### Rename elements
<!-- {: .-snippet} -->

```ruby
require 'loofah'

rename = Loofah::Scrubber.new do |node|
  node.name = 'strong' if node.name == 'span'
end

Loofah.scrub_html5_fragment(
  '<span>a</span><p>b</p>', rename
).to_s
# => "<strong>a</strong><p>b</p>"
```
<!-- {: data-highlight="Loofah::Scrubber"} -->

**Runs on every node.** The block receives each node in top-down order by default. See [Scrubber](https://rubydoc.info/gems/loofah/Loofah/Scrubber).

### Remove matching nodes
<!-- {: .-snippet} -->

```ruby
drop = Loofah::Scrubber.new do |node|
  if node.name == 'a' &&
      node['href']&.start_with?('javascript:')
    node.remove
    Loofah::Scrubber::STOP
  end
end

Loofah.scrub_html5_fragment(
  '<p><a href="javascript:boom">x</a> keep</p>',
  drop
).to_s # => "<p> keep</p>"
```
<!-- {: data-highlight="Scrubber::STOP"} -->

**Skips removed subtrees.** `STOP` ends traversal below the current node. See [Scrubber](https://rubydoc.info/gems/loofah/Loofah/Scrubber).
