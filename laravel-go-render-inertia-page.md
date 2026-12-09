---
title: How to render an Inertia page in Laravel Go
link_title: Laravel Go Inertia pages
subtitle: Send props to a component
logo: { set: icon-park-outline, name: code }
category: C-like
layout: snippet
parent: /laravel-go
description: 'Return `inertia.Render("Posts/Index", inertia.Props{"posts": posts})` from a Laravel Go route handler.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
links:
  - title: Inertia
    url: https://laravel.com/go/docs/inertia
  - title: Laravel Go cheatsheet
    url: /laravel-go
---

## Inertia pages
<!-- {: .-snippets} -->

### Render a page
<!-- {: .-snippet} -->

```go
return inertia.Render(
    "Posts/Index",
    inertia.Props{"posts": posts})
```
<!-- {: data-highlight="inertia.Render("} -->

**Sends props to React.** Components live in `resources/js/pages`. See [Rendering pages](https://laravel.com/go/docs/inertia#rendering-pages).

### Share props globally
<!-- {: .-snippet} -->

```go
func share(r *web.Request) (
    inertia.Props, error,
) {
    return inertia.Props{
        "auth.user": models.CurrentUser(r),
    }, nil
}
```
<!-- {: data-highlight="auth.user"} -->

**Adds props to every page.** A page prop with the same name wins. See [Shared data](https://laravel.com/go/docs/inertia#shared-data).

### Type the props
<!-- {: .-snippet} -->

```go
type Page struct {
    User models.User `json:"user"`
}
func (Page) Component() string {
    return "Users/Show"
}
```
<!-- {: data-highlight="Component() string"} -->

**Checks props at compile time.** Pass the struct to `inertia.RenderPage`. See [Rendering pages](https://laravel.com/go/docs/inertia#rendering-pages).
