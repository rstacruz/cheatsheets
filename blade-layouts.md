---
title: How to extend a Laravel Blade layout
link_title: Blade layouts
subtitle: Share page chrome across views
logo: { set: icon-park-outline, name: layout-one }
category: C-like
layout: snippet
parent: /laravel-blade
description: "Use `@extends('layouts.app')` and `@section('content')` to fill named slots in a Laravel Blade layout."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Template inheritance
    url: https://laravel.com/docs/12.x/blade#layouts-using-template-inheritance
  - title: Blade cheatsheet
    url: /laravel-blade
---

## Blade layouts
<!-- {: .-snippets} -->

### Extend a layout
<!-- {: .-snippet} -->

```html
@extends('layouts.app')

@section('content')
    <h1>Posts</h1>
@endsection
```
<!-- {: data-highlight="@extends("} -->

**Fills a placeholder.** The section replaces the layout's `@yield`. See [Template inheritance](https://laravel.com/docs/12.x/blade#layouts-using-template-inheritance).

### Define the layout
<!-- {: .-snippet} -->

```html
@yield('content', 'No content')
```
<!-- {: data-highlight="@yield("} -->

**Provides the slot.** The second argument is the fallback text. See [Section directives](https://laravel.com/docs/12.x/blade#section-directives).

### Append parent content
<!-- {: .-snippet} -->

```html
@section('sidebar')
    @parent
    More links
@endsection
```
<!-- {: data-highlight="@parent"} -->

**Keeps the original.** `@parent` inserts the layout's section body. See [Section directives](https://laravel.com/docs/12.x/blade#section-directives).

### Include a partial
<!-- {: .-snippet} -->

```html
@include('partials.header', ['title' => 'Posts'])
```
<!-- {: data-highlight="@include("} -->

**Renders another view.** The array becomes local variables in the partial. See [Including subviews](https://laravel.com/docs/12.x/blade#including-subviews).
