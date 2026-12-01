---
title: How to use Blade directives in Laravel
link_title: Blade directives
subtitle: Conditions and loops in views
logo: { set: icon-park-outline, name: code }
category: C-like
layout: snippet
parent: /laravel
description: 'Use `@foreach ($posts as $post)`, `@if`, and `@auth` to add loops, conditions, and auth checks to a Laravel Blade view.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Blade templates
    url: https://laravel.com/docs/12.x/blade
  - title: Laravel cheatsheet
    url: /laravel
---

## Blade directives
<!-- {: .-snippets} -->

### Loop over records
<!-- {: .-snippet} -->

```blade
@foreach ($posts as $post)
    <li>{{ $post->title }}</li>
@endforeach
```
<!-- {: data-highlight="@foreach"} -->

**Renders each item.** The `$loop` variable exposes first, last, and counters. See [Loops](https://laravel.com/docs/12.x/blade#loops).

### Check a condition
<!-- {: .-snippet} -->

```blade
@if ($posts->isNotEmpty())
    <p>Posts found</p>
@else
    <p>No posts</p>
@endif
```
<!-- {: data-highlight="@if"} -->

**Branches on a condition.** `@unless` reverses the check. See [If statements](https://laravel.com/docs/12.x/blade#if-statements).

### Check authentication
<!-- {: .-snippet} -->

```blade
@auth
    <a href="/dashboard">Dashboard</a>
@endauth
```
<!-- {: data-highlight="@auth"} -->

**Shows content for signed-in users.** `@guest` handles the opposite case. See [Authentication directives](https://laravel.com/docs/12.x/blade#authentication-directives).

### Show validation errors
<!-- {: .-snippet} -->

```blade
@error('title')
    <p>{{ $message }}</p>
@enderror
```
<!-- {: data-highlight="@error("} -->

**Prints field errors.** `$message` is the first error for that field. See [Validation errors](https://laravel.com/docs/12.x/blade#validation-errors).
