---
title: How to test a Sinatra app with Rack::Test
link_title: Test a Sinatra app
subtitle: Minitest and Rack::Test
description: "Include `Rack::Test::Methods` in a Minitest case, return the app from `app`, then assert on `last_response.body` and status in Sinatra tests."
layout: snippet
parent: /sinatra
category: Ruby libraries
logo: { set: icon-park-outline, name: server }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Sinatra 4.2.2, rack-test 2.3.0."
links:
  - title: Testing in the Sinatra README
    url: https://github.com/sinatra/sinatra#testing
  - title: rack-test documentation
    url: https://github.com/rack/rack-test#readme
  - title: Sinatra cheatsheet
    url: /sinatra
---

## Testing
<!-- {: .-snippets} -->

### Set up a test case
<!-- {: .-snippet} -->

```ruby
require 'minitest/autorun'
require 'rack/test'
ENV['APP_ENV'] = 'test'
require './app'

class AppTest < Minitest::Test
  include Rack::Test::Methods

  def app
    Sinatra::Application
  end
end
```
<!-- {: data-highlight="Rack::Test::Methods"} -->

**Exposes request helpers.** Set `APP_ENV=test` before requiring the app so the development host check accepts `example.org`. See [Testing](https://github.com/sinatra/sinatra#testing).

### Assert the body
<!-- {: .-snippet} -->

```ruby
def test_hello
  get '/hello/Ada'
  assert_equal 'Hello Ada!', last_response.body
end
```
<!-- {: data-highlight="last_response.body"} -->

**Checks the rendered response.** `last_response` holds the last Rack response. See [Testing](https://github.com/sinatra/sinatra#testing).

### Check status and headers
<!-- {: .-snippet} -->

```ruby
get '/teapot'
assert_equal 418, last_response.status
allow = last_response.headers['Allow']
assert_equal 'BREW', allow
```
<!-- {: data-highlight="last_response.status; last_response.headers"} -->

**Checks the whole response.** Rack::Test keeps cookies between requests, so sessions can be tested too. See [Testing](https://github.com/sinatra/sinatra#testing).
