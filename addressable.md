---
title: Addressable
subtitle: Ruby URI and IRI library
logo: { set: icon-park-outline, name: link }
category: Ruby libraries
tier: t2
fragments:
  - "URI.parse("
  - ".normalize"
  - ".query_values"
  - "form_encode"
  - "{?query*}"
  - "{/segments*}"
  - "to_ascii("
  - "xn--bcher-kva"
  - "normalized_query"
  - "inferred_port"
  - "join("
  - "route_from"
  - "%20"
  - "a+b"
  - "InvalidURIError"
  - "RFC 6570"
created_at: 2026-12-06
updated: 2026-12-06
last_verified_at: 2026-12-06
last_verified_with: "Addressable 2.10.0, Ruby 3.4.13."
description: Ruby URI parsing, normalization, templates and IDNA with Addressable.
intro: |
  Addressable is a Ruby library for parsing, normalizing, and templating URIs, with full IRI and IDNA support.
links:
  - title: Addressable on GitHub
    url: https://github.com/sporkmonger/addressable
  - title: Addressable API docs
    url: https://www.rubydoc.info/gems/addressable
  - title: RFC 3986
    url: https://www.rfc-editor.org/rfc/rfc3986
  - title: RFC 6570
    url: https://www.rfc-editor.org/rfc/rfc6570
---

## Getting started

### Install
<!-- {: .-prime} -->

```bash
gem install addressable
```

See: [Installation](https://github.com/sporkmonger/addressable#install)

### Parse a URI

```ruby
require 'addressable/uri'

uri = Addressable::URI.parse('https://example.com/a%20b?q=1')
uri.scheme  # => "https"
uri.host    # => "example.com"
uri.path    # => "/a%20b"
uri.query   # => "q=1"
```
<!-- {: data-highlight="Addressable::URI.parse"} -->

See: [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI)

### Read the parts

```ruby
uri = Addressable::URI.parse(
  'http://user:pass@example.com:8080/a?q=1#frag'
)
uri.port          # => 8080
uri.inferred_port # => 8080

uri.authority
# => "user:pass@example.com:8080"

uri.request_uri
# => "/a?q=1"
```

With an explicit port, `inferred_port` matches it; it falls back to the scheme default when the port is omitted.

See: [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI)

## Normalize

### Normalize a URI

```ruby
uri = Addressable::URI.parse('HTTP://Example.COM:80/a/../b?q=a%7eb')
uri.normalize.to_s
# => "http://example.com/b?q=a~b"
```
<!-- {: data-highlight="normalize"} -->

Lowercases the scheme and host, removes the default port, resolves dot segments, and decodes unreserved escapes.

See: [normalize](https://www.rubydoc.info/gems/addressable/Addressable/URI#normalize-instance_method)

### Sort or compact a query

#### Sorted

```ruby
uri = Addressable::URI.parse('http://example.com/?b=2&a=1&a=0')
uri.normalized_query(:sorted)
# => "a=0&a=1&b=2"
```
<!-- {: data-highlight=":sorted"} -->

#### Compacted

```ruby
uri = Addressable::URI.parse('http://example.com/?b=2&a=1&a=1&&')
uri.normalized_query(:compacted)
# => "b=2&a=1"
```
<!-- {: data-highlight=":compacted"} -->

Flags can be combined: `normalized_query(:sorted, :compacted)`.

See: [normalized_query](https://www.rubydoc.info/gems/addressable/Addressable/URI#normalized_query-instance_method)

### Compare URIs

```ruby
Addressable::URI.parse('http://example.com') ==
  Addressable::URI.parse('http://example.com:80')
# => true
```
<!-- {: data-highlight="=="} -->

Comparison normalizes both sides, so a redundant default port does not matter.

See: [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI)

## Build and resolve
<!-- {: .-three-column} -->

### Build from parts

```ruby
uri = Addressable::URI.new(
  scheme: 'https',
  host: 'example.com',
  path: '/a b'
)
uri.normalize.to_s
# => "https://example.com/a%20b"
```
<!-- {: data-highlight="Addressable::URI.new"} -->

See: [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI)

### Join URLs

```ruby
Addressable::URI.join(
  'http://example.com/a/b/c', 'd'
).to_s
# => "http://example.com/a/b/d"
```
<!-- {: data-highlight="join"} -->

The base's last segment is replaced unless the base ends in `/`.

See: [join](https://www.rubydoc.info/gems/addressable/Addressable/URI.join)

### Relative routes

```ruby
base = 'http://example.com/a'
Addressable::URI.parse(
  'http://example.com/a/b/c'
).route_from(base).to_s
# => "a/b/c"
```
<!-- {: data-highlight="route_from"} -->

See: [route_from](https://www.rubydoc.info/gems/addressable/Addressable/URI#route_from-instance_method)

## Query data

### Read query values

```ruby
uri = Addressable::URI.parse(
  'http://example.com/?q=hello+world&n=3'
)
uri.query_values
# => {"q" => "hello world", "n" => "3"}
```
<!-- {: data-highlight="query_values"} -->

Values are form-decoded for HTTP(S) URLs, so `+` becomes a space there.

See: [query_values](https://www.rubydoc.info/gems/addressable/Addressable/URI#query_values-instance_method)

### Set query values

```ruby
uri = Addressable::URI.parse('http://example.com/?n=3')
uri.query_values = {
  'q' => 'hello world',
  'tag' => %w[a b]
}
uri.to_s
# => "http://example.com/?q=hello%20world&tag=a&tag=b"
```
<!-- {: data-highlight="uri.query_values ="} -->

Assigning replaces the whole query; an array becomes repeated keys.

See: [query_values=](https://www.rubydoc.info/gems/addressable/Addressable/URI#query_values=-instance_method)

### Form encoding

```ruby
Addressable::URI.form_encode(
  'q' => 'hello world',
  'a' => 'b&c'
)
# => "q=hello+world&a=b%26c"
```
<!-- {: data-highlight="form_encode"} -->

`form_encode` writes `+` for spaces; `query_values=` writes `%20`.

See: [form_encode](https://www.rubydoc.info/gems/addressable/Addressable/URI.form_encode)

## Templates

### Expand a template

```ruby
require 'addressable/template'

template = Addressable::Template.new(
  'http://example.com{/segments*}{?q,page}{#frag}'
)
template.expand(
  'segments' => %w[a b],
  'q' => 'hello world',
  'page' => 2,
  'frag' => 'top'
).to_s
# => "http://example.com/a/b?q=hello%20world&page=2#top"
```
<!-- {: data-highlight="expand"} -->

See: [Addressable::Template](https://www.rubydoc.info/gems/addressable/Addressable/Template)

### Template operators

| Expression | Value         | Expansion     |
| ---------- | ------------- | ------------- |
| `{var}`    | `a/b`         | `a%2Fb`       |
| `{+var}`   | `a/b`         | `a/b`         |
| `{#var}`   | `top`         | `#top`        |
| `{/var*}`  | `["a", "b"]`  | `/a/b`        |
| `{?var*}`  | `{"x" => 1}`  | `?x=1`        |
| `{&var*}`  | `{"x" => 1}`  | `&x=1`        |
| `{;var}`   | `a b`         | `;var=a%20b`  |
<!-- {: .-headers} -->

The operator before the variable name controls delimiters and encoding; `*` expands lists and maps.

See: [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570)

### Match and extract

#### Captures

```ruby
template = Addressable::Template.new(
  'http://example.com{/segments*}{?q,page}{#frag}'
)
template.match(
  'http://example.com/a/b?q=hello%20world&page=2#top'
).captures
# => [["a", "b"], "hello world", "2", "top"]
```
<!-- {: data-highlight="match"} -->

#### Named values

```ruby
template = Addressable::Template.new(
  'http://example.com/{+path}{?query*}'
)
result = template.extract(
  Addressable::URI.parse(
    'http://example.com/a/b%20c?x=1&y=two%20words'
  )
)
result['path']   # => "a/b c"
result['query']  # => {"x" => "1", "y" => "two words"}
```
<!-- {: data-highlight="extract"} -->

See: [match](https://www.rubydoc.info/gems/addressable/Addressable/Template#match-instance_method), [extract](https://www.rubydoc.info/gems/addressable/Addressable/Template#extract-instance_method)

## IDNA
<!-- {: .-three-column} -->

### Encode a hostname

```ruby
Addressable::IDNA.to_ascii(
  'bücher.example'
)
# => "xn--bcher-kva.example"
```
<!-- {: data-highlight="to_ascii"} -->

See: [Addressable::IDNA](https://www.rubydoc.info/gems/addressable/Addressable/IDNA)

### Decode a hostname

```ruby
Addressable::IDNA.to_unicode(
  'xn--bcher-kva.example'
)
# => "bücher.example"
```
<!-- {: data-highlight="to_unicode"} -->

See: [Addressable::IDNA](https://www.rubydoc.info/gems/addressable/Addressable/IDNA)

### Normalize an IRI

```ruby
uri = Addressable::URI.parse(
  'http://www.詹姆斯.com/'
)
uri.normalize.to_s
# => "http://www.xn--8ws00zhy3a.com/"
```

Normalizing a Unicode host produces its punycode form.

See: [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI)

## Pitfalls

### Stdlib rejects Unicode

```ruby
Addressable::URI.parse('http://例え.テスト/').to_s
# => "http://例え.テスト/"
```

Ruby's `URI.parse` raises `URI::InvalidURIError` for the same input.

See: [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI)

### Repeated query keys

#### Hash (default)

```ruby
Addressable::URI.parse('http://example.com/?a=1&a=2').query_values
# => {"a" => "2"}
```

#### Array

```ruby
Addressable::URI.parse(
  'http://example.com/?a=1&a=2'
).query_values(Array)
# => [["a", "1"], ["a", "2"]]
```

Pass `Array` when every pair matters; the default keeps the last value.

See: [query_values](https://www.rubydoc.info/gems/addressable/Addressable/URI#query_values-instance_method)

### Plus in query values

#### Read

```ruby
Addressable::URI.parse('http://example.com/?q=a+b').query_values
# => {"q" => "a b"}
```

#### Write

```ruby
Addressable::URI.form_encode('q' => 'a b')
# => "q=a+b"
```

Spaces decode alike, but `form_encode` writes `+` and `query_values=` writes `%20`.

See: [query_values](https://www.rubydoc.info/gems/addressable/Addressable/URI#query_values-instance_method)

### Invalid escapes survive

```ruby
Addressable::URI.parse('http://example.com/%zz').to_s
# => "http://example.com/%zz"
```
<!-- {: data-highlight="%zz"} -->

Parsing is not validation; reject bad input before passing it to the library.

See: [Addressable::URI](https://www.rubydoc.info/gems/addressable/Addressable/URI)
