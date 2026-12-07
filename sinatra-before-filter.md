---
title: How to run code before a Sinatra request
link_title: Run a Sinatra before filter
subtitle: Before and after filters
description: "Use `before do` to run code ahead of every Sinatra route, or `before '/protected/*' do` to limit the filter to matching paths."
layout: snippet
parent: /sinatra
category: Ruby libraries
logo: { set: icon-park-outline, name: server }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Sinatra 4.2.2."
links:
  - title: Filters in the Sinatra README
    url: https://github.com/sinatra/sinatra#filters
  - title: Sinatra cheatsheet
    url: /sinatra
---

## Filters
<!-- {: .-snippets} -->

### Run before every route
<!-- {: .-snippet} -->

```ruby
before do
  @note = 'Hi!'
end
```
<!-- {: data-highlight="before do"} -->

**Runs ahead of routes.** Instance variables set here reach routes and templates. See [Filters](https://github.com/sinatra/sinatra#filters).

### Scope to a path
<!-- {: .-snippet} -->

```ruby
before '/protected/*' do
  halt 401 unless params['token'] == 'ok'
end
```
<!-- {: data-highlight="'/protected/*'"} -->

**Limits the filter.** Filters accept the same patterns and conditions as routes. See [Filters](https://github.com/sinatra/sinatra#filters).

### Run after a response
<!-- {: .-snippet} -->

```ruby
after '/after' do
  headers 'X-After' => 'yes'
end
```
<!-- {: data-highlight="after '/after'"} -->

**Adjusts the response.** After filters can change headers and status. See [Filters](https://github.com/sinatra/sinatra#filters).
