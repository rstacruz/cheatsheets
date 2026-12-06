---
title: How to validate a URL in Ruby
link_title: Validate a URL
subtitle: Parse, rescue, and cap input
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
layout: snippet
parent: /addressable
description: 'Use `Addressable::URI.parse(value)` with a rescue for `Addressable::URI::InvalidURIError`; parsing still accepts bad percent escapes.'
last_verified_with: "Addressable 2.10.0, Ruby 3.4.13."
created_at: 2026-12-06
updated: 2026-12-06
links:
  - title: Addressable::URI documentation
    url: https://www.rubydoc.info/gems/addressable/Addressable/URI
  - title: Addressable security notes
    url: https://github.com/sporkmonger/addressable#untrusted-input-on-ruby-33-jruby-and-truffleruby
  - title: Addressable cheatsheet
    url: /addressable
---

## Validating URLs
<!-- {: .-snippets} -->

### Parse and rescue
<!-- {: .-snippet} -->

```ruby
require 'addressable/uri'

def valid_uri?(value)
  return false unless value.is_a?(String)
  return false if value.strip.empty?
  Addressable::URI.parse(value)
  true
rescue Addressable::URI::InvalidURIError
  false
end
```
<!-- {: data-highlight="InvalidURIError"} -->

**Rescues parse errors.** It rejects non-strings, blank strings, invalid ports, and host brackets that do not wrap an IP literal; `parse` has no `valid?` predicate; see [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI).

### Try the validator
<!-- {: .-snippet} -->

```ruby
good = 'https://ex.co/a'
valid_uri?(good) # => true

bad = 'http://ex.co:70000'
valid_uri?(bad) # => false

valid_uri?(nil) # => false

valid_uri?(' ') # => false
```

**Uses the helper above.** These calls show accepted and rejected inputs; see [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI).

### Bound untrusted input
<!-- {: .-snippet} -->

```ruby
require 'timeout'

uri = Timeout.timeout(1) do
  Addressable::URI.parse(untrusted_input)
end
```
<!-- {: data-highlight="Timeout.timeout"} -->

**Limits parse time.** Upstream recommends a timeout on Ruby 3.3 and JRuby, and an input-length cap on TruffleRuby; see [security notes](https://github.com/sporkmonger/addressable#untrusted-input-on-ruby-33-jruby-and-truffleruby).

### Don't trust heuristics
<!-- {: .-snippet} -->

```ruby
Addressable::URI.heuristic_parse('ex.co/a').to_s
# => "http://ex.co/a"
```
<!-- {: data-highlight="heuristic_parse"} -->

**Guesses rather than validates.** A scheme is added so most inputs parse; check meaning separately; see [heuristic_parse](https://www.rubydoc.info/gems/addressable/Addressable/URI.heuristic_parse).

### Check escapes yourself
<!-- {: .-snippet} -->

```ruby
Addressable::URI.parse('http://ex.co/%zz').to_s
# => "http://ex.co/%zz"
```
<!-- {: data-highlight="Addressable::URI.parse"} -->

**Accepts bad escapes.** Percent triplets are left as written, so add your own checks; see [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI).
