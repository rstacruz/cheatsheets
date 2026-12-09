---
title: How to protect routes in Laravel Go
link_title: Laravel Go authentication
subtitle: Require a logged-in user
logo: { set: icon-park-outline, name: lock }
category: C-like
layout: snippet
parent: /laravel-go
description: 'Attach `route.Middleware(auth.Authenticate{})` to routes that require a signed-in user.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
links:
  - title: Authentication
    url: https://laravel.com/go/docs/authentication
  - title: Laravel Go cheatsheet
    url: /laravel-go
---

## Authentication
<!-- {: .-snippets} -->

### Require login
<!-- {: .-snippet} -->

```go
route.Middleware(auth.Authenticate{}).
    Group(func(route *routing.Router) {
        route.Get("/dashboard", dashboard.Show)
    })
```
<!-- {: data-highlight="auth.Authenticate{}"} -->

**Redirects guests to login.** JSON requests get a `401` instead. See [Protecting routes](https://laravel.com/go/docs/authentication#protecting-routes).

### Attempt a login
<!-- {: .-snippet} -->

```go
if err := auth.Attempt(r, form.Email,
    form.Password, false); err != nil {
    return web.Fail(err)
}
```
<!-- {: data-highlight="auth.Attempt("} -->

**Checks the credentials.** Wrong passwords fail on the email field. See [Attempting a login](https://laravel.com/go/docs/authentication#attempting-a-login).

### Read the user
<!-- {: .-snippet} -->

```go
user := models.CurrentUser(r)
```
<!-- {: data-highlight="CurrentUser("} -->

**Returns nil for guests.** Protected routes always have a user. See [Retrieving the logged-in user](https://laravel.com/go/docs/authentication#retrieving-the-logged-in-user).

### Log out
<!-- {: .-snippet} -->

```go
if err := auth.Logout(r); err != nil {
    return web.Fail(err)
}
return web.Redirect("/")
```
<!-- {: data-highlight="auth.Logout("} -->

**Clears the session.** Remember-me cookies are forgotten too. See [Logging out](https://laravel.com/go/docs/authentication#logging-out).
