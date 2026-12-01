---
title: Laravel Blade
subtitle: Laravel templating engine
logo: { set: icon-park-outline, name: file-code-one }
category: C-like
parent: /laravel
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
last_verified_with: "Laravel 12.x."
tier: t2
fragments:
  - "{{ $title }}"
  - "{{ $name }}"
  - "{!! $body !!}"
  - "@foreach"
  - "@if ("
  - "@isset"
  - "@switch("
  - "$loop->iteration"
  - "@extends("
  - "@yield("
  - "@include("
  - "@stack("
  - "<x-alert"
  - "@props"
  - "$attributes"
  - "@csrf"
  - "@method("
  - "@error("
keywords: [Laravel Blade, Blade directives, components, layouts, templates]
intro: |
  [Blade](https://laravel.com/docs/12.x/blade) is Laravel's template engine. It compiles templates to PHP and caches them until they change.
links:
  - title: Blade documentation
    url: https://laravel.com/docs/12.x/blade
  - title: Views
    url: https://laravel.com/docs/12.x/views
  - title: Laravel cheatsheet
    url: /laravel
---

## Get started
<!-- {: .-three-column} -->

### Render a view

```php
return view('posts.index', [
    'posts' => $posts,
]);
```
<!-- {: data-highlight="view("} -->

Views live in `resources/views` and use dot notation for subdirectories.

See: [Creating and rendering views](https://laravel.com/docs/12.x/views#creating-and-rendering-views)

### Print a variable

```html
<h1>{{ $title }}</h1>
```
<!-- {: data-highlight="{{ $title }}"} -->

Blade escapes echoed values with `htmlspecialchars`.

See: [Displaying data](https://laravel.com/docs/12.x/blade#displaying-data)

### Loop over rows

```html
@foreach ($posts as $post)
    <li>{{ $post->title }}</li>
@endforeach
```
<!-- {: data-highlight="@foreach"} -->

Directives compile to plain PHP, so there is no runtime parsing cost.

See: [Loops](https://laravel.com/docs/12.x/blade#loops)

## Output

### Escaped output

```html
<p>{{ $name }}</p>
```
<!-- {: data-highlight="{{ $name }}"} -->

Double encoding is the default; `{{ }}` is safe for user input.

See: [HTML entity encoding](https://laravel.com/docs/12.x/blade#html-entity-encoding)

### Raw output

```html
<div>{!! $body !!}</div>
```
<!-- {: data-highlight="{!! $body !!}"} -->

Use raw output only for trusted HTML; it skips escaping.

See: [Displaying unescaped data](https://laravel.com/docs/12.x/blade#displaying-unescaped-data)

### Pass data to JavaScript

```html
<script>
    const posts = {{ Js::from($posts) }};
</script>
```
<!-- {: data-highlight="Js::from("} -->

`Js::from()` emits an escaped `JSON.parse()` expression.

See: [Rendering JSON](https://laravel.com/docs/12.x/blade#rendering-json)

### Leave markup untouched

```html
@verbatim
    <p>{{ name }}</p>
@endverbatim
```
<!-- {: data-highlight="@verbatim"} -->

`@verbatim` keeps frontend template braces from being compiled by Blade.

See: [The verbatim directive](https://laravel.com/docs/12.x/blade#the-at-verbatim-directive)

## Conditions
<!-- {: .-three-column} -->

### If blocks

```html
@if ($score > 90)
    High
@elseif ($score > 60)
    Medium
@else
    Low
@endif
```
<!-- {: data-highlight="@if; @elseif"} -->

The first matching branch renders.

See: [If statements](https://laravel.com/docs/12.x/blade#if-statements)

### Unless

```html
@unless (Auth::check())
    Please sign in.
@endunless
```
<!-- {: data-highlight="@unless"} -->

`@unless` is the inverse of `@if`.

See: [If statements](https://laravel.com/docs/12.x/blade#if-statements)

### Isset and empty

#### Isset

```html
@isset($posts)
    {{ count($posts) }}
@endisset
```
<!-- {: data-highlight="@isset"} -->

#### Empty

```html
@empty($posts)
    No posts
@endempty
```
<!-- {: data-highlight="@empty"} -->

Both directives compile to PHP `isset()` and `empty()` checks.

See: [If statements](https://laravel.com/docs/12.x/blade#if-statements)

### Switch

```html
@switch($status)
    @case('draft')
        Draft
        @break
    @default
        Published
@endswitch
```
<!-- {: data-highlight="@switch; @case"} -->

Without `@break`, later cases also render.

See: [Switch statements](https://laravel.com/docs/12.x/blade#switch-statements)

### Auth checks

```html
@auth
    <a href="/dashboard">Dashboard</a>
@endauth

@guest
    <a href="/login">Log in</a>
@endguest
```
<!-- {: data-highlight="@auth; @guest"} -->

Guards can be passed as arguments.

See: [Authentication directives](https://laravel.com/docs/12.x/blade#authentication-directives)

### Environment checks

#### Named environment

```html
@env('staging')
    Staging build
@endenv
```
<!-- {: data-highlight="@env("} -->

#### Production

```html
@production
    Live build
@endproduction
```
<!-- {: data-highlight="@production"} -->

Both directives gate environment-specific markup.

See: [Environment directives](https://laravel.com/docs/12.x/blade#environment-directives)

### Section presence

```html
@sectionMissing('sidebar')
    @include('partials.sidebar')
@endif
```
<!-- {: data-highlight="@sectionMissing"} -->

`@hasSection('sidebar')` covers the opposite case.

See: [Section directives](https://laravel.com/docs/12.x/blade#section-directives)

## Loops
<!-- {: .-three-column} -->

### Forelse

```html
@forelse ($posts as $post)
    <li>{{ $post->title }}</li>
@empty
    <p>No posts</p>
@endforelse
```
<!-- {: data-highlight="@forelse"} -->

Inside `@forelse`, `@empty` supplies the fallback body.

See: [Loops](https://laravel.com/docs/12.x/blade#loops)

### For and while

#### For

```html
@for ($i = 0; $i < 10; $i++)
    {{ $i }}
@endfor
```
<!-- {: data-highlight="@for"} -->

#### While

```html
@while ($condition)
    {{ $value }}
@endwhile
```
<!-- {: data-highlight="@while"} -->

Use `@foreach` for collections and `@for` for fixed counts.

See: [Loops](https://laravel.com/docs/12.x/blade#loops)

### Loop variable

```html
@foreach ($posts as $post)
    @if ($loop->first) First @endif
    {{ $loop->iteration }}
@endforeach
```
<!-- {: data-highlight="$loop->first; $loop->iteration"} -->

`$loop` also exposes `last`, `even`, `odd`, `count`, and `parent`.

See: [The loop variable](https://laravel.com/docs/12.x/blade#the-loop-variable)

### Skip or stop

```html
@foreach ($posts as $post)
    @continue($post->hidden)
    @break($post->pinned)
@endforeach
```
<!-- {: data-highlight="@continue; @break"} -->

Each directive accepts an optional condition.

See: [Loops](https://laravel.com/docs/12.x/blade#loops)

## Layouts

### Define a layout

#### resources/views/layouts/app.blade.php

```html
<html>
    @section('sidebar')
        Default sidebar.
    @show
    @yield('content', 'No content')
</html>
```
<!-- {: data-highlight="@yield("} -->

`@show` renders a section immediately; `@endsection` only defines it.

See: [Template inheritance](https://laravel.com/docs/12.x/blade#layouts-using-template-inheritance)

### Extend a layout

![A child view's section block slots into the named content gap in a parent Blade layout](/assets/illustrations/blade-layout-inheritance.svg "A named @yield gap is filled by a child @section block.")
<!-- {: .-figure } -->

```html
@extends('layouts.app')

@section('content')
    <h1>Posts</h1>
@endsection
```
<!-- {: data-highlight="@extends("} -->

Child sections replace the layout's `@yield` placeholders.

See: [Template inheritance](https://laravel.com/docs/12.x/blade#layouts-using-template-inheritance)

### Append to a parent section

```html
@section('sidebar')
    @parent
    <p>Extra links</p>
@endsection
```
<!-- {: data-highlight="@parent"} -->

`@parent` inserts the layout's original section content.

See: [Section directives](https://laravel.com/docs/12.x/blade#section-directives)

### Include a partial

```html
@include('partials.header', ['title' => 'Posts'])
```
<!-- {: data-highlight="@include("} -->

`@includeWhen($cond, 'view')` and `@includeFirst([...])` cover conditionals.

See: [Including subviews](https://laravel.com/docs/12.x/blade#including-subviews)

### Stacks

#### Push

```html
@push('scripts')
    <script src="/chart.js"></script>
@endpush
```
<!-- {: data-highlight="@push("} -->

#### Render

```html
@stack('scripts')
```
<!-- {: data-highlight="@stack("} -->

`@prepend()` inserts at the start; `@pushOnce()` avoids duplicates.

See: [Stacks](https://laravel.com/docs/12.x/blade#stacks)

## Components

### Generate a component

```sh
php artisan make:component Alert
php artisan make:component Card --view
```
<!-- {: data-highlight="make:component"} -->

The first form creates a class and a view; `--view` creates an anonymous component.

See: [Components](https://laravel.com/docs/12.x/blade#components)

### Render a component

```html
<x-alert type="error" :message="$message" />
```
<!-- {: data-highlight="<x-alert"} -->

Bare attributes are strings; a leading `:` passes a PHP expression.

See: [Rendering components](https://laravel.com/docs/12.x/blade#rendering-components)

### Define an anonymous component

#### resources/views/components/alert.blade.php

```html
@props(['type' => 'info'])

<div {{ $attributes }}>{{ $slot }}</div>
```
<!-- {: data-highlight="@props; {{ $attributes }}; {{ $slot }}"} -->

`@props` declares defaults and removes those values from `$attributes`.

See: [Anonymous components](https://laravel.com/docs/12.x/blade#anonymous-components)

### Named slots

```html
<x-card>
    <x-slot:title>Hi</x-slot>
    Body
</x-card>
```
<!-- {: data-highlight="<x-slot:title>"} -->

Read the slot in the component with `{{ $title }}`.

See: [Slots](https://laravel.com/docs/12.x/blade#slots)

### Merge attributes

```html
<div {{ $attributes->merge(['class' => 'alert']) }}>
```
<!-- {: data-highlight="->merge("} -->

Classes concatenate; other attributes are overwritten by caller values.

See: [Component attributes](https://laravel.com/docs/12.x/blade#component-attributes)

## Forms
<!-- {: .-three-column} -->

### CSRF token

```html
<form method="POST" action="/posts">
    @csrf
</form>
```
<!-- {: data-highlight="@csrf"} -->

`@csrf` emits a hidden `_token` input for web routes.

See: [CSRF field](https://laravel.com/docs/12.x/blade#csrf-field)

### Method spoofing

```html
@method('PUT')
```
<!-- {: data-highlight="@method("} -->

HTML forms only send GET and POST, so Laravel reads a hidden `_method`.

See: [Method field](https://laravel.com/docs/12.x/blade#method-field)

### Validation errors

```html
@error('title')
    <p>{{ $message }}</p>
@enderror
```
<!-- {: data-highlight="@error("} -->

`$message` is the first error for that field.

See: [Validation errors](https://laravel.com/docs/12.x/blade#validation-errors)

### Old input

```html
<input name="title"
    value="{{ old('title') }}">
```
<!-- {: data-highlight="old("} -->

`old()` repopulates a form after validation redirects back.

See: [Repopulating forms](https://laravel.com/docs/12.x/validation#repopulating-forms)

### State helpers

```html
<input
    @checked($active)
    @disabled($locked)
>
```
<!-- {: data-highlight="@checked; @disabled"} -->

`@selected`, `@readonly`, and `@required` work the same way.

See: [Additional attributes](https://laravel.com/docs/12.x/blade#additional-attributes)

## Directive reference

### Condition directives

#### Branches

| Directive       | Meaning              |
| --------------- | -------------------- |
| `@if`           | Conditional block    |
| `@elseif`       | Another branch       |
| `@else`         | Fallback branch      |
| `@unless`       | Inverse condition    |
| `@switch`       | Match one value      |
| `@isset`        | Variable is set      |
| `@empty`        | Variable is empty    |
<!-- {: .-headers} -->

#### Context

| Directive       | Meaning              |
| --------------- | -------------------- |
| `@auth`         | Signed-in user       |
| `@guest`        | Guest user           |
| `@env`          | Named environment    |
| `@production`   | Production only      |
| `@hasSection`   | Section has content  |
| `@sectionMissing` | Section is empty   |
<!-- {: .-headers} -->

See: [Blade directives](https://laravel.com/docs/12.x/blade#blade-directives)

### Includes

| Directive       | Meaning              |
| --------------- | -------------------- |
| `@include`      | Render a partial     |
| `@includeIf`    | Render if it exists  |
| `@includeWhen`  | Conditional include  |
| `@includeFirst` | First view that exists |
| `@includeIsolated` | No parent variables |
| `@each`         | Render a collection  |
<!-- {: .-headers} -->

`includeIsolated` is new in Laravel 12.

See: [Including subviews](https://laravel.com/docs/12.x/blade#including-subviews)

### Stacks and assets

| Directive       | Meaning              |
| --------------- | -------------------- |
| `@push`         | Append to a stack    |
| `@prepend`      | Prefix a stack       |
| `@stack`        | Render a stack       |
| `@pushOnce`     | Add only once        |
| `@vite`         | Vite asset tags      |
| `@once`         | Render a block once  |
<!-- {: .-headers} -->

`@vite` needs a built manifest or a running dev server.

See: [Stacks](https://laravel.com/docs/12.x/blade#stacks), [Vite](https://laravel.com/docs/12.x/vite#loading-your-scripts-and-styles)

## Also see

[PHP cheatsheet](./php)
<!-- {: .-crosslink} -->

[Laravel cheatsheet](./laravel)
<!-- {: .-crosslink} -->
