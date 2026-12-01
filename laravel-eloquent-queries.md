---
title: How to query models with Laravel Eloquent
link_title: Eloquent queries
subtitle: Find and filter model rows
logo: { set: icon-park-outline, name: database-code }
category: C-like
layout: snippet
parent: /laravel
description: 'Use `Post::where("published", true)->get()` to fetch models, `findOrFail()` for one row, and `with()` to preload relations.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Eloquent ORM
    url: https://laravel.com/docs/12.x/eloquent
  - title: Laravel cheatsheet
    url: /laravel
---

## Eloquent queries
<!-- {: .-snippets} -->

### Filter and sort rows
<!-- {: .-snippet} -->

```php
Post::where('published', true)
    ->orderByDesc('created_at')
    ->get();
```
<!-- {: data-highlight="where(; orderByDesc("} -->

**Filters and sorts rows.** `get()` returns a Collection of models. See [Retrieving models](https://laravel.com/docs/12.x/eloquent#retrieving-models).

### Find one row
<!-- {: .-snippet} -->

```php
Post::findOrFail($id);
```
<!-- {: data-highlight="findOrFail("} -->

**Returns one model.** A missing row throws a 404 exception. See [Retrieving single models](https://laravel.com/docs/12.x/eloquent#retrieving-single-models).

### Preload a relation
<!-- {: .-snippet} -->

```php
Post::with('comments')->get();
```
<!-- {: data-highlight="with("} -->

**Prevents N+1 queries.** Related rows are loaded up front. See [Eager loading](https://laravel.com/docs/12.x/eloquent-relationships#eager-loading).

### Count matching rows
<!-- {: .-snippet} -->

```php
Post::where('published', true)->count();
```
<!-- {: data-highlight="->count("} -->

**Returns a scalar.** Aggregates do not hydrate model instances. See [Aggregates](https://laravel.com/docs/12.x/eloquent#retrieving-aggregates).
