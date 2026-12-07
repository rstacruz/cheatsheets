---
title: How to add Rack middleware to Sinatra
link_title: Add Sinatra Rack middleware
subtitle: Rack layers around an app
description: "Add a Rack layer with `use Rack::Auth::Basic, 'Restricted' do`; Sinatra's `use` follows the Rack::Builder rules for arguments and blocks."
layout: snippet
parent: /sinatra
category: Ruby libraries
logo: { set: icon-park-outline, name: server }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Sinatra 4.2.2, rack-test 2.3.0."
links:
  - title: Rack middleware in the Sinatra README
    url: https://github.com/sinatra/sinatra#rack-middleware
  - title: Sinatra cheatsheet
    url: /sinatra
---

## Middleware
<!-- {: .-snippets} -->

### Add a Rack layer
<!-- {: .-snippet} -->

```ruby
require 'sinatra/base'

use Rack::Lint
```
<!-- {: data-highlight="use Rack::Lint"} -->

**Wraps the app.** `use` accepts the same arguments and blocks as `Rack::Builder`. See [Rack middleware](https://github.com/sinatra/sinatra#rack-middleware).

### Guard with basic auth
<!-- {: .-snippet} -->

```ruby
use Rack::Auth::Basic, 'Restricted' do |u, p|
  u == 'admin' && p == 'secret'
end
```
<!-- {: data-highlight="use Rack::Auth::Basic"} -->

**Checks credentials first.** Unauthorized requests return 401. See [Rack middleware](https://github.com/sinatra/sinatra#rack-middleware).

### Build a modular app
<!-- {: .-snippet} -->

```ruby
require 'sinatra/base'

class MyApp < Sinatra::Base
  get('/hello') { 'Hello world!' }
end
```
<!-- {: data-highlight="Sinatra::Base"} -->

**Defines a reusable Rack app.** A `config.ru` can `run MyApp` with any Rack handler. See [Modular style](https://github.com/sinatra/sinatra#modular-vs-classic-style).
