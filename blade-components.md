---
title: How to create a Laravel Blade component
link_title: Blade components
subtitle: Reusable Blade view pieces
logo: { set: icon-park-outline, name: puzzle }
category: C-like
layout: snippet
parent: /laravel-blade
description: 'Run `php artisan make:component Alert` and render it with `<x-alert />` to reuse a Blade view with props, attributes, and slots.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Components
    url: https://laravel.com/docs/12.x/blade#components
  - title: Blade cheatsheet
    url: /laravel-blade
---

## Blade components
<!-- {: .-snippets} -->

### Generate a component
<!-- {: .-snippet} -->

```sh
php artisan make:component Alert
```
<!-- {: data-highlight="make:component"} -->

**Creates class and view.** The class lands in `app/View/Components`; the view in `resources/views/components`. See [Components](https://laravel.com/docs/12.x/blade#components).

### Render with props
<!-- {: .-snippet} -->

```html
<x-alert type="error" :message="$message" />
```
<!-- {: data-highlight="<x-alert"} -->

**Passes PHP values.** A leading `:` evaluates an expression; bare attributes stay strings. See [Passing data](https://laravel.com/docs/12.x/blade#passing-data-to-components).

### Define an anonymous component
<!-- {: .-snippet} -->

#### resources/views/components/alert.blade.php

```html
@props(['type' => 'info'])

<div {{ $attributes }}>{{ $slot }}</div>
```
<!-- {: data-highlight="@props"} -->

**Declares defaults.** `@props` removes those keys from `$attributes`. See [Anonymous components](https://laravel.com/docs/12.x/blade#anonymous-components).

### Use a named slot
<!-- {: .-snippet} -->

```html
<x-card>
    <x-slot:title>Hi</x-slot>
    Body
</x-card>
```
<!-- {: data-highlight="<x-slot:title>"} -->

**Fills a named slot.** Read it in the component with `{{ $title }}`. See [Slots](https://laravel.com/docs/12.x/blade#slots).
