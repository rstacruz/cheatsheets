---
title: How to stop or skip a Sinatra route
link_title: Halt or pass a Sinatra route
subtitle: Route control flow
description: "Call `halt 401, 'go away!'` to end a response immediately, or `pass` to let the next matching Sinatra route handle the request."
layout: snippet
parent: /sinatra
category: Ruby libraries
logo: { set: icon-park-outline, name: server }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Sinatra 4.2.2."
links:
  - title: Halting in the Sinatra README
    url: https://github.com/sinatra/sinatra#halting
  - title: Passing in the Sinatra README
    url: https://github.com/sinatra/sinatra#passing
  - title: Sinatra cheatsheet
    url: /sinatra
---

## Control flow
<!-- {: .-snippets} -->

### Stop with a status
<!-- {: .-snippet} -->

```ruby
halt 401, 'go away!'
```
<!-- {: data-highlight="halt"} -->

**Ends the response now.** `halt` also accepts a body, headers, or a rendered template. See [Halting](https://github.com/sinatra/sinatra#halting).

### Skip to the next route
<!-- {: .-snippet} -->

```ruby
get '/guess/:who' do
  pass unless params['who'] == 'Frank'
  'You got me!'
end
```
<!-- {: data-highlight="pass"} -->

**Tries another match.** With no matching route left, Sinatra returns 404. See [Passing](https://github.com/sinatra/sinatra#passing).

### Redirect instead
<!-- {: .-snippet} -->

```ruby
redirect '/hello/Ada', 302
```
<!-- {: data-highlight="redirect"} -->

**Sends a new location.** GET defaults to 302; non-GET requests use 303 over HTTP/1.1. See [Browser redirect](https://github.com/sinatra/sinatra#browser-redirect).
