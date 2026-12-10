---
title: How to find a model from a route in Laravel Go
link_title: Laravel Go route models
subtitle: Load records by URL key
logo: { set: icon-park-outline, name: search }
category: C-like
layout: snippet
parent: /laravel-go
description: 'Call `model.FromRoute[models.Post](r, "post")` in a handler to load a row or return a 404.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
links:
  - title: Models
    url: https://laravel.com/go/docs/models
  - title: Laravel Go cheatsheet
    url: /laravel-go
---

## Find models
<!-- {: .-snippets} -->

### Load by route key
<!-- {: .-snippet} -->

```go
post, err := model.FromRoute[models.Post](
    r, "post")
if err != nil {
    return web.Fail(err)
}
```
<!-- {: data-highlight="model.FromRoute["} -->

**Returns a 404.** Bad keys fail the same way. See [Models in route parameters](https://laravel.com/go/docs/routing#models-in-route-parameters).

### Bind by slug
<!-- {: .-snippet} -->

```go
route.Get("/blog/{post:slug}", posts.Show)
```
<!-- {: data-highlight="{post:slug}"} -->

**Looks up another column.** The name after the colon sets the lookup key. See [Customizing the key](https://laravel.com/go/docs/models#customizing-the-key).

### Query a list
<!-- {: .-snippet} -->

```go
posts, err := model.Query[models.Post]().
    Latest("created_at").
    Get(r)
```
<!-- {: data-highlight="model.Query["} -->

**Builds a typed query.** Chain clauses before `Get`. See [Retrieving models](https://laravel.com/go/docs/models#retrieving-models).
