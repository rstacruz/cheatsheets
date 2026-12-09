---
title: How to define routes in Laravel Go
link_title: Laravel Go routes
subtitle: Map URLs to handlers
logo: { set: icon-park-outline, name: router }
category: C-like
layout: snippet
parent: /laravel-go
description: 'Register handlers with `route.Get("/posts/{post}", posts.Show).Name("posts.show")` in `routes/web.go`; API paths live in `routes/api.go`.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
links:
  - title: Routing
    url: https://laravel.com/go/docs/routing
  - title: Laravel Go cheatsheet
    url: /laravel-go
---

## Routing
<!-- {: .-snippets} -->

### Register a route
<!-- {: .-snippet} -->

```go
route.Get("/posts/{post}", posts.Show).
    Name("posts.show")
```
<!-- {: data-highlight="route.Get("} -->

**Registers a GET route.** Browser routes run with sessions and CSRF protection. See [Basic routing](https://laravel.com/go/docs/routing#basic-routing).

### Capture a parameter
<!-- {: .-snippet} -->

```go
route.Get("/posts/{post}", posts.Show).
    Where("post", routing.Number)
```
<!-- {: data-highlight="Where("} -->

**Constrains path segments.** A value that fails the rule gets a `404`. See [Route parameters](https://laravel.com/go/docs/routing#route-parameters).

### Generate a URL
<!-- {: .-snippet} -->

```go
link, err := urls.Route(r, "posts.show",
    "post", post.ID)
```
<!-- {: data-highlight="urls.Route("} -->

**Uses the route name.** Links keep working when the path changes. See [Named routes](https://laravel.com/go/docs/routing#named-routes).
