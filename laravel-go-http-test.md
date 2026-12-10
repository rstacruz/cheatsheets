---
title: How to write an HTTP test in Laravel Go
link_title: Laravel Go HTTP tests
subtitle: Assert responses in Go
logo: { set: icon-park-outline, name: terminal }
category: C-like
layout: snippet
parent: /laravel-go
description: 'Use `tests.New(t)` to build an app, then call `client.Get("/posts").AssertOK()` to check a response.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
links:
  - title: Testing
    url: https://laravel.com/go/docs/testing
  - title: Laravel Go cheatsheet
    url: /laravel-go
---

## HTTP tests
<!-- {: .-snippets} -->

### Send a request
<!-- {: .-snippet} -->

```go
client := tests.New(t)
client.Get("/posts").AssertOK()
```
<!-- {: data-highlight="tests.New(t)"} -->

**Builds an isolated app.** Database writes roll back when the test ends. See [Writing tests](https://laravel.com/go/docs/testing#writing-tests).

### Submit a form
<!-- {: .-snippet} -->

```go
client.Post("/posts", url.Values{
    "title": {"Hello"},
}).AssertRedirect("/posts")
```
<!-- {: data-highlight="url.Values{"} -->

**Sends form fields.** The client includes same-origin CSRF headers. See [Sending input](https://laravel.com/go/docs/testing#sending-input).

### Check the database
<!-- {: .-snippet} -->

```go
client.AssertDatabaseHas("posts",
    db.Values{"title": "Hello"})
```
<!-- {: data-highlight="AssertDatabaseHas("} -->

**Reads the test transaction.** No rows leak into other tests. See [Database assertions](https://laravel.com/go/docs/testing#database-assertions).

### Test an Inertia page
<!-- {: .-snippet} -->

```go
client.Get("/posts/1").
    AssertInertia("Posts/Show").
    AssertProp("post.title", "Hello")
```
<!-- {: data-highlight="AssertInertia("} -->

**Checks component and props.** Dot paths reach nested values. See [Testing Inertia pages](https://laravel.com/go/docs/testing#testing-inertia-pages).
