---
title: How to serve static files in Sinatra
link_title: Serve static files in Sinatra
subtitle: Public folder and headers
description: "Put files in `public/` and Sinatra serves them at the URL root; use `set :public_folder` to move the directory and `static_headers` to add headers."
layout: snippet
parent: /sinatra
category: Ruby libraries
logo: { set: icon-park-outline, name: server }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Sinatra 4.2.2."
links:
  - title: Static files in the Sinatra README
    url: https://github.com/sinatra/sinatra#static-files
  - title: Sinatra cheatsheet
    url: /sinatra
---

## Static files
<!-- {: .-snippets} -->

### Serve from public
<!-- {: .-snippet} -->

```text
public/hello.txt    => /hello.txt
public/css/app.css  => /css/app.css
```
<!-- {: data-highlight="public/hello.txt; public/css/app.css"} -->

**Maps files to root paths.** The `public/` name never appears in the URL. See [Static files](https://github.com/sinatra/sinatra#static-files).

### Move the folder
<!-- {: .-snippet} -->

```ruby
set :public_folder, __dir__ + '/static'
```
<!-- {: data-highlight="public_folder"} -->

**Changes the static root.** Use an absolute path so it does not depend on the working directory. See [Static files](https://github.com/sinatra/sinatra#static-files).

### Add response headers
<!-- {: .-snippet} -->

```ruby
set :static_headers, {
  'x-static-asset' => 'served-by-sinatra'
}
```
<!-- {: data-highlight="static_headers"} -->

**Adds headers to assets.** Static files skip filters; add headers here because response helpers do not apply. See [Static files](https://github.com/sinatra/sinatra#static-files).
