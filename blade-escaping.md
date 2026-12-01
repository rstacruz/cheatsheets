---
title: How to escape output in Laravel Blade
link_title: Blade escaping
subtitle: Safe and raw template output
logo: { set: icon-park-outline, name: lock }
category: C-like
layout: snippet
parent: /laravel-blade
description: 'Use `{{ $name }}` for escaped output, `{!! $body !!}` for trusted HTML, and `@verbatim` to leave frontend braces untouched.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Displaying data
    url: https://laravel.com/docs/12.x/blade#displaying-data
  - title: Blade cheatsheet
    url: /laravel-blade
---

## Blade escaping
<!-- {: .-snippets} -->

### Escape a value
<!-- {: .-snippet} -->

```html
<p>{{ $name }}</p>
```
<!-- {: data-highlight="{{ $name }}"} -->

**Encodes HTML entities.** Use `{{ }}` for user-supplied values. See [Displaying data](https://laravel.com/docs/12.x/blade#displaying-data).

### Render trusted HTML
<!-- {: .-snippet} -->

```html
<div>{!! $body !!}</div>
```
<!-- {: data-highlight="{!! $body !!}"} -->

**Skips escaping.** Never use this for user-supplied content. See [Unescaped data](https://laravel.com/docs/12.x/blade#displaying-unescaped-data).

### Pass data to JavaScript
<!-- {: .-snippet} -->

```html
<script>
    const app = {{ Js::from($data) }};
</script>
```
<!-- {: data-highlight="Js::from("} -->

**Emits safe JSON.** `Js::from()` emits JSON safe to embed in a script tag. See [Rendering JSON](https://laravel.com/docs/12.x/blade#rendering-json).

### Leave braces alone
<!-- {: .-snippet} -->

```html
@verbatim
    {{ name }}
@endverbatim
```
<!-- {: data-highlight="@verbatim"} -->

**Preserves frontend syntax.** Useful for Vue or Alpine expressions. See [The verbatim directive](https://laravel.com/docs/12.x/blade#the-at-verbatim-directive).
