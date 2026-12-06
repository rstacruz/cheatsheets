---
title: HTTParty
subtitle: Ruby HTTP client library
category: Ruby libraries
tier: t2
logo: { set: icon-park-outline, name: transfer }
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2026-12-07
last_verified_with: "HTTParty 0.25.1, Ruby 3.4.13."
keywords: [HTTParty, HTTParty.get, HTTParty.post, Ruby HTTP client, parsed_response]
fragments:
  - "require 'httpa"
  - "HTTParty.get("
  - "HTTParty.post("
  - "base_uri"
  - "query: {"
  - "body: {"
  - "headers:"
  - "parsed_response"
  - "response.code"
  - "success?"
  - "format: :plain"
  - "timeout: 5"
  - "raise_on:"
  - "foul: true"
  - "basic_auth"
  - "default_params"
  - "to_json"
  - "format: :json"
  - "File.open"
  - "HTTParty::Error"
intro: |
  [HTTParty](https://github.com/jnunemaker/httparty) is a Ruby HTTP client that makes requests and parses responses. This sheet covers verbs, parameters, headers, parsing, timeouts, and errors.
links:
  - title: HTTParty documentation
    url: https://github.com/jnunemaker/httparty/tree/main/docs
  - title: API reference
    url: https://www.rubydoc.info/gems/httparty/HTTParty
  - title: Ruby gem
    url: https://rubygems.org/gems/httparty
---

## Get started

### Install

#### Gemfile

```ruby
gem 'httparty'
```

#### CLI

```sh
gem install httparty
```

Requires Ruby 2.7 or newer.

See: [Ruby gem](https://rubygems.org/gems/httparty)

### GET a resource

```ruby
require 'httparty'

response = HTTParty.get(
  'https://jsonplaceholder.typicode.com/todos/1'
)

response.code  # => 200

response.parsed_response['title']
# => "delectus aut autem"
```
<!-- {: data-highlight="HTTParty.get"} -->

Class methods return an `HTTParty::Response` with the status and parsed body.

See: [HTTParty.get](https://www.rubydoc.info/gems/httparty/HTTParty#get-class_method)

### POST data

```ruby
response = HTTParty.post(
  'https://jsonplaceholder.typicode.com/posts',
  body: { title: 'Hello', body: 'World', userId: 1 }
)

response.code  # => 201

response.parsed_response['id']  # => 101
```
<!-- {: data-highlight="HTTParty.post"} -->

A hash body is form-encoded; JSON needs a string body and a content type.

See: [Posting JSON](https://github.com/jnunemaker/httparty/tree/main/docs#posting-json)

### Other verbs

```ruby
HTTParty.put(url, body: { name: 'Ada' })
HTTParty.patch(url, body: { name: 'Ada' })
HTTParty.delete(url)
HTTParty.head(url)
```
<!-- {: data-highlight="HTTParty.put; HTTParty.patch; HTTParty.delete; HTTParty.head"} -->

These verbs take the same option hash as `get` and `post`.

See: [HTTParty](https://www.rubydoc.info/gems/httparty/HTTParty)

### Query parameters

```ruby
response = HTTParty.get(
  'https://jsonplaceholder.typicode.com/comments',
  query: { postId: 1, _limit: 2 }
)

response.parsed_response.size  # => 2
```
<!-- {: data-highlight="query:"} -->

The query hash is encoded into the URL; arrays become `key[]=value` pairs.

See: [HTTParty::Request](https://www.rubydoc.info/gems/httparty/HTTParty/Request)

### Request headers

```ruby
response = HTTParty.get(
  'https://httpbin.org/headers',
  headers: { 'X-Api-Key' => 'secret' }
)

response.parsed_response['headers']['X-Api-Key']
# => "secret"
```
<!-- {: data-highlight="headers:"} -->

Pass `headers:` for tokens, content types, and other custom headers.

See: [headers](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#headers-instance_method)

### Inspect the response

```ruby
response = HTTParty.get(
  'https://jsonplaceholder.typicode.com/todos/1'
)

response.code       # => 200
response.message    # => "OK"
response.body.class # => String
```
<!-- {: data-highlight="response.code; response.message"} -->

Every request returns an `HTTParty::Response`, even for error statuses.

See: [HTTParty::Response](https://www.rubydoc.info/gems/httparty/HTTParty/Response)

## Clients

### Define a client

```ruby
class Todos
  include HTTParty
  base_uri 'https://jsonplaceholder.typicode.com'

  def self.find(id)
    get("/todos/#{id}")
  end
end

Todos.find(1).code  # => 200
```
<!-- {: data-highlight="base_uri"} -->

`base_uri` prefixes relative paths; class methods inherit the class options.

See: [ClassMethods](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods)

### Set defaults

```ruby
class Api
  include HTTParty
  base_uri 'https://api.example.com'
  headers 'X-Api-Key' => ENV.fetch('API_KEY')
  default_params version: 2
end
```
<!-- {: data-highlight="default_params"} -->

`headers` applies to every request; `default_params` merge into every query, and a per-call `query:` value wins.

See: [default_params](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#default_params-instance_method)

### Basic auth

```ruby
response = HTTParty.get(
  'https://httpbin.org/basic-auth/user/pass',
  basic_auth: { username: 'user', password: 'pass' }
)

response.code  # => 200
```
<!-- {: data-highlight="basic_auth:"} -->

Set `basic_auth` on the class to apply credentials to every request; Bearer tokens go in `headers:`.

See: [basic_auth](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#basic_auth-instance_method)

## Request bodies

### Form-encoded body

```ruby
HTTParty.post(
  'https://httpbin.org/post',
  body: { name: 'Ada', role: 'admin' }
)
```
<!-- {: data-highlight="body:"} -->

A hash body is URL-encoded as `application/x-www-form-urlencoded`.

See: [HTTParty::Request](https://www.rubydoc.info/gems/httparty/HTTParty/Request)

### JSON body

```ruby
require 'json'

HTTParty.post(
  'https://httpbin.org/post',
  body: { name: 'Ada' }.to_json,
  headers: { 'Content-Type' => 'application/json' }
)
```
<!-- {: data-highlight="to_json"} -->

HTTParty does not serialize hashes for you: send a JSON string and set the content type.

See: [Posting JSON](https://github.com/jnunemaker/httparty/tree/main/docs#posting-json)

### Upload a file

```ruby
HTTParty.post(
  'https://httpbin.org/post',
  body: {
    name: 'Ada',
    avatar: File.open('avatar.png')
  }
)
```
<!-- {: data-highlight="File.open"} -->

A `File` body switches to `multipart/form-data`; `stream_body: true` avoids buffering large files.

See: [File uploads](https://github.com/jnunemaker/httparty/tree/main/docs#file-uploads-multipart)

## Responses

### Parsed response

```ruby
response = HTTParty.get(
  'https://jsonplaceholder.typicode.com/todos/1'
)

response.parsed_response.class  # => Hash
response.parsed_response['id']  # => 1
```
<!-- {: data-highlight="parsed_response"} -->

JSON and XML are parsed automatically from the response content type.

See: [Parsing JSON](https://github.com/jnunemaker/httparty/tree/main/docs#parsing-json)

### Plain body

```ruby
require 'json'

response = HTTParty.get(
  'https://jsonplaceholder.typicode.com/todos/1',
  format: :plain
)

JSON.parse(response.parsed_response,
  symbolize_names: true)[:id]
# => 1
```
<!-- {: data-highlight="format: :plain"} -->

`format: :plain` skips parsing, so you can choose how keys are symbolized.

See: [Parsing JSON](https://github.com/jnunemaker/httparty/tree/main/docs#parsing-json)

### Status checks

```ruby
response = HTTParty.post(
  'https://jsonplaceholder.typicode.com/posts',
  body: { title: 'Hello' }
)

response.success?  # => true
response.created?  # => true
```
<!-- {: data-highlight="success?; created?"} -->

Status predicates delegate to the underlying `Net::HTTP` response.

See: [HTTParty::Response](https://www.rubydoc.info/gems/httparty/HTTParty/Response)

### Response headers

```ruby
response = HTTParty.get(
  'https://jsonplaceholder.typicode.com/todos/1'
)

response.headers['Content-Type']
# => "application/json; charset=utf-8"
```
<!-- {: data-highlight="response.headers"} -->

Header lookup is case-insensitive.

See: [HTTParty::Response::Headers](https://www.rubydoc.info/gems/httparty/HTTParty/Response/Headers)

## Timeouts

### Set timeouts

#### Per request

```ruby
HTTParty.get(url, timeout: 5)
```
<!-- {: data-highlight="timeout:"} -->

#### Class defaults

```ruby
class Api
  include HTTParty
  default_timeout 5
  open_timeout 2
  read_timeout 3
end
```
<!-- {: data-highlight="default_timeout; open_timeout; read_timeout"} -->

`open_timeout` and `read_timeout` override `timeout`; `write_timeout` is also available.

See: [default_timeout](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#default_timeout-instance_method)

### Timeout errors

```ruby
begin
  HTTParty.get('https://example.com/slow', timeout: 1)
rescue Net::ReadTimeout, Net::OpenTimeout,
       Net::WriteTimeout => e
  warn "gave up: #{e.class}"
end
```
<!-- {: data-highlight="Net::ReadTimeout; Net::OpenTimeout"} -->

Timeouts raise `Net::HTTP` errors by default, not `HTTParty::Error`s.

See: [HTTParty::NetworkError](https://www.rubydoc.info/gems/httparty/HTTParty/NetworkError)

## Errors

### Raise on status codes

```ruby
begin
  HTTParty.get(url, raise_on: 400..599)
rescue HTTParty::ResponseError => e
  e.response.code.to_i  # => 404
end
```
<!-- {: data-highlight="raise_on:"} -->

Without `raise_on:`, non-2xx responses return normally; check `response.code`.

See: [raise_on](https://www.rubydoc.info/gems/httparty/HTTParty/ClassMethods#raise_on-instance_method)

### Wrap network errors

```ruby
begin
  HTTParty.get(url, foul: true)
rescue HTTParty::Error => e
  warn e.message
end
```
<!-- {: data-highlight="foul: true"} -->

`foul: true` turns connection failures into `HTTParty::NetworkError`, a subclass of `HTTParty::Error`.

See: [HTTParty::NetworkError](https://www.rubydoc.info/gems/httparty/HTTParty/NetworkError)

### Handle parse errors

```ruby
response = HTTParty.get('https://example.com/data',
  format: :json)

begin
  response.parsed_response
rescue JSON::ParserError => e
  warn "bad JSON: #{e.message}"
end
```
<!-- {: data-highlight="JSON::ParserError"} -->

Parsing is lazy: `format: :json` forces it when `parsed_response` is read, and invalid bodies raise.

See: [HTTParty::Parser](https://www.rubydoc.info/gems/httparty/HTTParty/Parser)
