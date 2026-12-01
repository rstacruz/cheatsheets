---
title: How to use route parameters in Laravel
link_title: Laravel route parameters
subtitle: Read URL segments in routes
logo: { set: icon-park-outline, name: tree }
category: C-like
layout: snippet
parent: /laravel
description: 'Define `/posts/{post}` in `routes/web.php` and type-hint `Post $post` in the controller to load the model automatically.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Routing
    url: https://laravel.com/docs/12.x/routing
  - title: Laravel cheatsheet
    url: /laravel
---

## Route parameters
<!-- {: .-snippets} -->

### Read a segment
<!-- {: .-snippet} -->

```php
Route::get('/posts/{id}', function (string $id) {
    return "Post {$id}";
});
```
<!-- {: data-highlight="{id}"} -->

**Passes the segment by position.** Parameter names do not choose the argument. See [Route parameters](https://laravel.com/docs/12.x/routing#route-parameters).

### Constrain a parameter
<!-- {: .-snippet} -->

```php
Route::get('/posts/{id}', fn (string $id) => $id)
    ->whereNumber('id');
```
<!-- {: data-highlight="whereNumber("} -->

**Matches digits only.** `whereAlpha()` accepts letters. See [Constraints](https://laravel.com/docs/12.x/routing#parameters-regular-expression-constraints).

### Bind a model
<!-- {: .-snippet} -->

```php
public function show(Post $post)
```
<!-- {: data-highlight="Post $post"} -->

**Loads the model.** A missing row returns 404 automatically. See [Implicit binding](https://laravel.com/docs/12.x/routing#implicit-binding).

### Name a route
<!-- {: .-snippet} -->

```php
Route::get('/posts/{post}', fn () => 'post')
    ->name('posts.show');
```
<!-- {: data-highlight="->name("} -->

**Adds a URL alias.** Generate it with `route('posts.show', $post)`. See [Named routes](https://laravel.com/docs/12.x/routing#named-routes).
