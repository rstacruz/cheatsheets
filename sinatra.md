---
title: Sinatra
subtitle: Ruby web framework
logo: { set: icon-park-outline, name: server }
category: Ruby libraries
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
last_verified_with: "Sinatra 4.2.2, Rack 3.2.9, rack-test 2.3.0."
tier: t2
fragments:
  - "sinatra/base"
  - "ruby app.rb"
  - "rackup -p 4567"
  - "get '/' do"
  - "post '/' do"
  - "params['name']"
  - "params['splat']"
  - "before do"
  - "after do"
  - "erb :index"
  - "layout: :post"
  - "public_folder"
  - "enable :sessions"
  - "session[:count]"
  - "use Rack::Auth"
  - "last_response"
description: One-page Sinatra reference for routes, params, filters, templates, static files, sessions, middleware and testing.
keywords:
  - Sinatra cheatsheet
  - Sinatra routes and params
  - Sinatra before filter
  - Sinatra ERB layout
  - Sinatra Rack::Test
intro: |
  [Sinatra](https://github.com/sinatra/sinatra) is a Ruby DSL for small web apps and APIs. This sheet covers routes, params, filters, templates, static files, sessions, middleware and tests.
links:
  - title: Sinatra README
    url: https://github.com/sinatra/sinatra#readme
  - title: Sinatra API documentation
    url: https://www.rubydoc.info/gems/sinatra
  - title: rack-test documentation
    url: https://github.com/rack/rack-test#readme
---

## First app
<!-- {: .-three-column} -->

### Install

```bash
gem install sinatra rackup puma
```

The gem bundles Mustermann for routing and Tilt for templates. A server such as Puma is installed separately.

See: [Getting started](https://github.com/sinatra/sinatra#readme)

### Hello world

#### app.rb

```ruby
require 'sinatra'

get '/' do
  'Hello world!'
end
```
<!-- {: data-highlight="get '/'"} -->

The returned string becomes the response body. Classic style starts a server automatically.

See: [Routes](https://github.com/sinatra/sinatra#routes)

### Run the app

```bash
ruby app.rb
# http://localhost:4567
```

Use `rackup -p 4567` when the app has a `config.ru`. Edit and restart to see changes.

See: [Classic style with config.ru](https://github.com/sinatra/sinatra#using-a-classic-style-application-with-a-configru)

## Routes

### Define a route

```ruby
get '/items' do
  'list'
end

post '/items' do
  'create'
end
```
<!-- {: data-highlight="get '/items'; post '/items'"} -->

`get`, `post`, `put`, `patch`, `delete`, `options`, `link` and `unlink` pair a verb with a pattern.

See: [Routes](https://github.com/sinatra/sinatra#routes)

### Match in order

```ruby
get '/items/:id' do
  'specific'
end

get '/items/*' do
  'fallback'
end
```

The first matching route wins. `/items` and `/items/` are different paths; trailing slashes matter.

See: [Routes](https://github.com/sinatra/sinatra#routes)

### Conditions

```ruby
get '/', :host_name => /^admin\./ do
  'admin'
end

get '/', :provides => 'json' do
  '{}'
end
```
<!-- {: data-highlight=":host_name; :provides"} -->

Routes can also match `:agent`, `:host_name` and `:provides`, or accept Mustermann options.

See: [Conditions](https://github.com/sinatra/sinatra#conditions)

## Params

### Named params

```ruby
get '/hello/:name' do
  "Hello #{params['name']}!"
end
# /hello/Ada => "Hello Ada!"
```
<!-- {: data-highlight="params['name']"} -->

Named segments land in `params`; the same values can be taken as block arguments.

See: [Routes](https://github.com/sinatra/sinatra#routes)

### Query strings

```ruby
get '/search' do
  "#{params['title']}|#{params['author']}"
end
# /search?title=foo&author=bar => "foo|bar"
```
<!-- {: data-highlight="'title'"} -->

Query values join the route params; missing keys return `nil`.

See: [Routes](https://github.com/sinatra/sinatra#routes)

### Wildcard and optional segments

#### Wildcard

```ruby
get '/say/*/to/*' do
  params['splat'] # ["hello", "world"]
end
```

<!-- {: data-highlight="params['splat']"} -->

#### Optional segment

```ruby
get '/posts/:format?' do
  params['format']
end
# /posts/ => nil; /posts/json => "json"
```
<!-- {: data-highlight=":format?"} -->

Splat values collect in `params['splat']`. A trailing `?` makes a segment optional.

See: [Routes](https://github.com/sinatra/sinatra#routes)

### Regex captures

```ruby
get %r{/capture/([\w]+)} do
  params['captures'].first
end
# /capture/world => "world"
```
<!-- {: data-highlight="params['captures']"} -->

A regex route exposes numbered captures in `params['captures']`.

See: [Routes](https://github.com/sinatra/sinatra#routes)

## Responses

### Status and headers

```ruby
get '/teapot' do
  status 418
  headers 'Allow' => 'BREW'
  body "I'm a teapot!"
end
```
<!-- {: data-highlight="status 418; headers 'Allow' => 'BREW'"} -->

`status`, `headers` and `body` set values and read them when called without arguments.

See: [Setting body, status code, and headers](https://github.com/sinatra/sinatra#setting-body-status-code-and-headers)

### Redirect

```ruby
get '/go' do
  redirect '/hello/Ada', 302
end
```
<!-- {: data-highlight="redirect"} -->

`redirect` sets the `Location` header and stops the route. GET defaults to 302; other methods use 303 over HTTP/1.1.

See: [Browser redirect](https://github.com/sinatra/sinatra#browser-redirect)

### Halt and pass

#### Halt

```ruby
halt 401, 'go away!'
```

<!-- {: data-highlight="halt"} -->

#### Pass

```ruby
get '/guess/:who' do
  pass unless params['who'] == 'Frank'
  'You got me!'
end
```
<!-- {: data-highlight="pass"} -->

`halt` ends the response at once; `pass` moves to the next matching route.

See: [Halting](https://github.com/sinatra/sinatra#halting) and [Passing](https://github.com/sinatra/sinatra#passing)

## Filters and helpers

### Before and after

```ruby
before do
  @note = 'Hi!'
end

after '/after' do
  headers 'X-After' => 'yes'
end
```
<!-- {: data-highlight="before; after"} -->

`before` runs ahead of the route; `after` runs once the response is prepared. Instance variables set here reach routes and templates.

See: [Filters](https://github.com/sinatra/sinatra#filters)

### Scoped filters

```ruby
before '/protected/*' do
  halt 401 unless params['token'] == 'ok'
end
```
<!-- {: data-highlight="'/protected/*'"} -->

Filters take path patterns and conditions just like routes, so they can guard a subset of URLs.

See: [Filters](https://github.com/sinatra/sinatra#filters)

### Helpers

#### Define

```ruby
helpers do
  def shout(value)
    value.upcase
  end
end
```

#### Use

```ruby
get '/shout' do
  shout('ok') # "OK"
end
```
<!-- {: data-highlight="shout("} -->

Helpers are available in routes and templates. They keep response logic out of route blocks.

See: [Helpers](https://github.com/sinatra/sinatra#helpers)

## Templates

### Render ERB

```ruby
get '/view' do
  @name = 'Ada'
  erb :index
end
```
<!-- {: data-highlight="erb :index"} -->

`erb :index` renders `views/index.erb`. Instance variables set in the route are visible to the template.

See: [Views / Templates](https://github.com/sinatra/sinatra#views--templates)

### Choose a layout

```ruby
erb :index, layout: :post
```
<!-- {: data-highlight="layout: :post"} -->

The default layout is `views/layout.erb` when present. Pass `layout: false` to skip it.

See: [Views / Templates](https://github.com/sinatra/sinatra#views--templates)

### Pass locals

```ruby
erb :greet, locals: { name: 'Grace' }
```
<!-- {: data-highlight="locals:"} -->

Locals are explicit variables, useful for partials.

See: [Accessing variables in templates](https://github.com/sinatra/sinatra#accessing-variables-in-templates)

## Static files

### Serve from public

```text
public/hello.txt    => /hello.txt
public/css/app.css  => /css/app.css
```
<!-- {: data-highlight="public/hello.txt; public/css/app.css"} -->

The `public/` directory name is not part of the URL. Files there are served without hitting filters.

See: [Static files](https://github.com/sinatra/sinatra#static-files)

### Change the folder

```ruby
set :public_folder, __dir__ + '/static'
```
<!-- {: data-highlight="public_folder"} -->

`:public_folder` moves the static root; `:views` moves the template root.

See: [Static files](https://github.com/sinatra/sinatra#static-files)

### Add response headers

```ruby
set :static_headers, {
  'x-static-asset' => 'served-by-sinatra'
}
```
<!-- {: data-highlight="static_headers"} -->

Static files skip filters by default; `static_headers` adds headers to their responses.

See: [Static files](https://github.com/sinatra/sinatra#static-files)

## Sessions

### Turn on sessions

```ruby
enable :sessions

get '/count' do
  session[:count] = (session[:count] || 0) + 1
  session[:count].to_s
end
```
<!-- {: data-highlight="enable :sessions"} -->

The `session` hash stores values in a signed cookie. Sending the cookie back returns the same value.

See: [Using sessions](https://github.com/sinatra/sinatra#using-sessions)

### Set a stable secret

```ruby
require 'securerandom'

secret = ENV.fetch('SESSION_SECRET') {
  SecureRandom.hex(64) # local development only
}
set :session_secret, secret
```
<!-- {: data-highlight="session_secret"} -->

Sinatra generates a new secret on each restart. Set `SESSION_SECRET` in production; the random fallback resets sessions on every boot.

See: [Session secret security](https://github.com/sinatra/sinatra#session-secret-security)

### Pick a store

```ruby
enable :sessions
set :session_store, Rack::Session::Pool
```
<!-- {: data-highlight="session_store"} -->

The default store is a cookie. Wiring `use Rack::Session::*` without `enable :sessions` also requires adding Rack::Protection yourself.

See: [Choosing your own session middleware](https://github.com/sinatra/sinatra#choosing-your-own-session-middleware)

## Middleware

### Use middleware

```ruby
use Rack::Auth::Basic, 'Restricted' do |username, password|
  username == 'admin' && password == 'secret'
end
```
<!-- {: data-highlight="use Rack::Auth::Basic"} -->

`use` follows the `Rack::Builder` DSL: arguments and a block configure each middleware layer.

See: [Rack middleware](https://github.com/sinatra/sinatra#rack-middleware)

### Build a modular app

```ruby
require 'sinatra/base'

class MyApp < Sinatra::Base
  get('/hello') { 'Hello world!' }

  run! if app_file == $0
end
```
<!-- {: data-highlight="Sinatra::Base"} -->

`Sinatra::Base` subclasses are reusable Rack apps. `run!` starts a server when the file is executed directly.

See: [Modular vs. classic style](https://github.com/sinatra/sinatra#modular-vs-classic-style)

### Serve with rackup

#### config.ru

```ruby
require './my_app'
run MyApp
```

<!-- {: data-highlight="run MyApp"} -->

#### Shell

```bash
rackup -p 4567
```
<!-- {: data-highlight="rackup"} -->

A `config.ru` works with any Rack handler and lets several apps share one process.

See: [Serving a modular application](https://github.com/sinatra/sinatra#serving-a-modular-application)

## Testing

### Set up Rack::Test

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

Set `APP_ENV=test` before requiring the app: in development, Sinatra rejects Rack::Test's default `example.org` host.

See: [Testing](https://github.com/sinatra/sinatra#testing)

### Assert a response

```ruby
def test_hello
  get '/hello/Ada'
  assert_equal 'Hello Ada!', last_response.body
end
```
<!-- {: data-highlight="last_response.body"} -->

`last_response` is the Rack response from the most recent request. Rack::Test keeps cookies between calls.

See: [Testing](https://github.com/sinatra/sinatra#testing)

### Check status and headers

```ruby
get '/teapot'
assert_equal 418, last_response.status
assert_equal 'BREW', last_response.headers['Allow']
```
<!-- {: data-highlight="last_response.status; last_response.headers"} -->

Request helpers take params and Rack env entries, which enables query and header assertions.

See: [Testing](https://github.com/sinatra/sinatra#testing) and [rack-test](https://github.com/rack/rack-test#readme)

## Also see

- [Rack::Test cheatsheet](./rack-test)
- [Rails cheatsheet](./rails)
