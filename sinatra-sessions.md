---
title: How to keep session state in Sinatra
link_title: Keep Sinatra session state
subtitle: Signed cookie sessions
description: "Run `enable :sessions` and read or write `session[:key]` to keep per-user state in a signed cookie; set `session_secret` to persist it across restarts."
layout: snippet
parent: /sinatra
category: Ruby libraries
logo: { set: icon-park-outline, name: server }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Sinatra 4.2.2."
links:
  - title: Using sessions in the Sinatra README
    url: https://github.com/sinatra/sinatra#using-sessions
  - title: Sinatra cheatsheet
    url: /sinatra
---

## Sessions
<!-- {: .-snippets} -->

### Turn on sessions
<!-- {: .-snippet} -->

```ruby
enable :sessions

get '/count' do
  session[:count] = (session[:count] || 0) + 1
  session[:count].to_s
end
```
<!-- {: data-highlight="enable :sessions"} -->

**Stores state per visitor.** The `session` hash is saved in a signed cookie. See [Using sessions](https://github.com/sinatra/sinatra#using-sessions).

### Keep the secret stable
<!-- {: .-snippet} -->

```ruby
require 'securerandom'

secret = ENV.fetch('SESSION_SECRET') {
  SecureRandom.hex(64) # local only
}
set :session_secret, secret
```
<!-- {: data-highlight="session_secret"} -->

**Persists sessions across restarts.** Set `SESSION_SECRET` in production; the random fallback changes on every boot. See [Session secret security](https://github.com/sinatra/sinatra#session-secret-security).

### Use a server-side store
<!-- {: .-snippet} -->

```ruby
enable :sessions
set :session_store, Rack::Session::Pool
```
<!-- {: data-highlight="session_store"} -->

**Stores data off the cookie.** `enable :sessions` keeps protection on; hand-wired session middleware needs Rack::Protection. See [Choosing your own session middleware](https://github.com/sinatra/sinatra#choosing-your-own-session-middleware).
