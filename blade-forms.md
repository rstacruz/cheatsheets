---
title: How to handle forms in Laravel Blade
link_title: Blade forms
subtitle: Tokens, errors, and old input
logo: { set: icon-park-outline, name: shield }
category: C-like
layout: snippet
parent: /laravel-blade
description: "Add `@csrf`, `@method('PUT')`, and `@error('title')` to Blade forms for tokens, method spoofing, and errors."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Forms
    url: https://laravel.com/docs/12.x/blade#forms
  - title: Blade cheatsheet
    url: /laravel-blade
---

## Blade forms
<!-- {: .-snippets} -->

### Add a token
<!-- {: .-snippet} -->

```html
<form method="POST" action="/posts">
    @csrf
</form>
```
<!-- {: data-highlight="@csrf"} -->

**Emits a hidden token.** Web routes reject POST requests without it. See [CSRF field](https://laravel.com/docs/12.x/blade#csrf-field).

### Spoof a method
<!-- {: .-snippet} -->

```html
@method('PUT')
```
<!-- {: data-highlight="@method("} -->

**Adds a hidden verb.** Laravel reads `_method` from the form body. See [Method field](https://laravel.com/docs/12.x/blade#method-field).

### Show field errors
<!-- {: .-snippet} -->

```html
@error('title')
    <p>{{ $message }}</p>
@enderror
```
<!-- {: data-highlight="@error("} -->

**Prints the first error.** `$errors` is shared with every web view. See [Validation errors](https://laravel.com/docs/12.x/blade#validation-errors).

### Restore old input
<!-- {: .-snippet} -->

```html
<input name="title" value="{{ old('title') }}">
```
<!-- {: data-highlight="old("} -->

**Keeps submitted values.** `old()` reads the previous request's input. See [Repopulating forms](https://laravel.com/docs/12.x/validation#repopulating-forms).
