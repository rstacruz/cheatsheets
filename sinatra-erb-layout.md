---
title: How to render an ERB template with a layout in Sinatra
link_title: Render ERB with a layout
subtitle: Templates and layouts
description: "Run `erb :index, layout: :post` to render `views/index.erb` inside a layout; `layout: false` skips the default `views/layout.erb`."
layout: snippet
parent: /sinatra
category: Ruby libraries
logo: { set: icon-park-outline, name: server }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Sinatra 4.2.2."
links:
  - title: Views and templates in the Sinatra README
    url: https://github.com/sinatra/sinatra#views--templates
  - title: Sinatra cheatsheet
    url: /sinatra
---

## Templates
<!-- {: .-snippets} -->

### Render a template
<!-- {: .-snippet} -->

```ruby
get '/view' do
  @name = 'Ada'
  erb :index
end
```
<!-- {: data-highlight="erb :index"} -->

**Renders views/index.erb.** Route instance variables are visible to the template. See [Views / Templates](https://github.com/sinatra/sinatra#views--templates).

### Choose a layout
<!-- {: .-snippet} -->

```ruby
erb :index, layout: :post
```
<!-- {: data-highlight="layout: :post"} -->

**Wraps the template.** Without an option, `views/layout.erb` is used when it exists. See [Views / Templates](https://github.com/sinatra/sinatra#views--templates).

### Skip the layout
<!-- {: .-snippet} -->

```ruby
erb :index, layout: false
```
<!-- {: data-highlight="layout: false"} -->

**Renders without a wrapper.** Use this for partials and AJAX responses. See [Views / Templates](https://github.com/sinatra/sinatra#views--templates).

### Pass local variables
<!-- {: .-snippet} -->

```ruby
erb :greet, locals: { name: 'Grace' }
```
<!-- {: data-highlight="locals:"} -->

**Supplies explicit locals.** Pass locals when rendering the same template from different places. See [Accessing variables](https://github.com/sinatra/sinatra#accessing-variables-in-templates).
