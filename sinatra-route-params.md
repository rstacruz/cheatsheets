---
title: How to read route parameters in Sinatra
link_title: Read Sinatra route params
subtitle: Named, query and splat params
description: "Use `get '/hello/:name'` and `params['name']` to read a URL segment in Sinatra; query values and splats use the same params hash."
layout: snippet
parent: /sinatra
category: Ruby libraries
logo: { set: icon-park-outline, name: server }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Sinatra 4.2.2."
links:
  - title: Routes in the Sinatra README
    url: https://github.com/sinatra/sinatra#routes
  - title: Sinatra cheatsheet
    url: /sinatra
---

## Params
<!-- {: .-snippets} -->

### Read a named segment
<!-- {: .-snippet} -->

```ruby
get '/hello/:name' do
  "Hello #{params['name']}!"
end
# /hello/Ada => "Hello Ada!"
```
<!-- {: data-highlight="params['name']"} -->

**Reads the URL segment.** `:name` captures one path component. See [Routes](https://github.com/sinatra/sinatra#routes).

### Take a block argument
<!-- {: .-snippet} -->

```ruby
get '/block/:name' do |name|
  "Hello #{name}!"
end
```
<!-- {: data-highlight="do |name|"} -->

**Binds the capture.** Block arguments follow the route pattern. See [Routes](https://github.com/sinatra/sinatra#routes).

### Read query values
<!-- {: .-snippet} -->

```ruby
get '/search' do
  params['title'] # "foo" for ?title=foo
end
```
<!-- {: data-highlight="params['title']"} -->

**Reads the query string.** Missing keys return `nil`. See [Routes](https://github.com/sinatra/sinatra#routes).

### Read splat values
<!-- {: .-snippet} -->

```ruby
get '/say/*/to/*' do
  params['splat'] # ["hello", "world"]
end
```
<!-- {: data-highlight="params['splat']"} -->

**Collects wildcard matches.** Every `*` adds one value to the splat array. See [Routes](https://github.com/sinatra/sinatra#routes).
