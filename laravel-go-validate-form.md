---
title: How to validate a form in Laravel Go
link_title: Laravel Go form validation
subtitle: Check request input
logo: { set: icon-park-outline, name: shield }
category: C-like
layout: snippet
parent: /laravel-go
description: 'Describe input as a struct with a `Rules()` method, then call `r.Validate[StorePost]()` from the handler.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
links:
  - title: Validation
    url: https://laravel.com/go/docs/validation
  - title: Laravel Go cheatsheet
    url: /laravel-go
---

## Request validation
<!-- {: .-snippets} -->

### Define the form
<!-- {: .-snippet} -->

```go
type StorePost struct {
    Title string `json:"title"`
}

func (f *StorePost) Rules() validation.Rules {
    return validation.For(f,
        rule.Field(&f.Title, rule.Required),
    )
}
```
<!-- {: data-highlight="validation.For("} -->

**Binds fields by tag.** Go types are checked before the rules run. See [Defining the input](https://laravel.com/go/docs/validation#defining-the-input).

### Validate input
<!-- {: .-snippet} -->

```go
form, err := r.Validate[StorePost]()
if err != nil {
    return web.Fail(err)
}
```
<!-- {: data-highlight="r.Validate["} -->

**Redirects on failure.** Failed forms keep their old input and errors. See [Handling the request](https://laravel.com/go/docs/validation#handling-the-request).

### Test errors
<!-- {: .-snippet} -->

```go
client := tests.New(t)
form := url.Values{"title": {""}}

client.From("/posts/create").
    Post("/posts", form).
    AssertRedirectBackWithErrors("title")
```
<!-- {: data-highlight="AssertRedirectBackWithErrors("} -->

**Checks flashed errors.** Inertia pages receive the same errors as props. See [Redirecting back](https://laravel.com/go/docs/testing#redirecting-back).
