---
title: How to sanitize inline CSS in Ruby
link_title: Sanitize inline CSS
subtitle: Drop unsafe declarations
logo: { set: icon-park-outline, name: filter }
category: Ruby libraries
layout: snippet
parent: /loofah
description: 'Run `Loofah::Helpers.sanitize_css(css)` to drop unsafe URL declarations and keep safe CSS properties in Ruby.'
last_verified_with: "Loofah 2.25.3, Nokogiri 1.19.7, Ruby 3.4.13."
created_at: 2026-12-07
updated: 2026-12-07
links:
  - title: Loofah helpers source
    url: https://github.com/flavorjones/loofah/blob/main/lib/loofah/helpers.rb
  - title: Loofah cheatsheet
    url: /loofah
---

## Sanitizing CSS
<!-- {: .-snippets} -->

### Drop unsafe URLs
<!-- {: .-snippet} -->

```ruby
require 'loofah'
require 'loofah/helpers'

css = 'background:url(javascript:alert(1));' \
      'color:red'
Loofah::Helpers.sanitize_css(css)
# => "color:red;"
```
<!-- {: data-highlight="sanitize_css"} -->

**Removes dangerous declarations.** `sanitize_css` keeps safe property values and discards the rest. See [Helpers source](https://github.com/flavorjones/loofah/blob/main/lib/loofah/helpers.rb).

### Keep safe declarations
<!-- {: .-snippet} -->

```ruby
Loofah::Helpers.sanitize_css(
  'display:block;color:red'
)
# => "display:block;color:red;"
```
<!-- {: data-highlight="display:block"} -->

**Normalizes the stylesheet.** Declarations are returned as a semicolon-terminated string. See [Helpers source](https://github.com/flavorjones/loofah/blob/main/lib/loofah/helpers.rb).
