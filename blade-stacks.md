---
title: How to push assets into a Blade stack
link_title: Blade stacks
subtitle: Collect scripts from views
logo: { set: icon-park-outline, name: box }
category: C-like
layout: snippet
parent: /laravel-blade
description: "Use `@push('scripts')` to add markup to a named stack and `@stack('scripts')` to render it in a Blade layout."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Stacks
    url: https://laravel.com/docs/12.x/blade#stacks
  - title: Blade cheatsheet
    url: /laravel-blade
---

## Blade stacks
<!-- {: .-snippets} -->

### Push content
<!-- {: .-snippet} -->

```html
@push('scripts')
    <script src="/chart.js"></script>
@endpush
```
<!-- {: data-highlight="@push("} -->

**Appends to a stack.** Child views can add to a layout's named buffer. See [Stacks](https://laravel.com/docs/12.x/blade#stacks).

### Render the stack
<!-- {: .-snippet} -->

```html
@stack('scripts')
```
<!-- {: data-highlight="@stack("} -->

**Emits every push.** Place it where the collected markup should appear. See [Stacks](https://laravel.com/docs/12.x/blade#stacks).

### Prepend instead
<!-- {: .-snippet} -->

```html
@prepend('scripts')
    <script src="/first.js"></script>
@endprepend
```
<!-- {: data-highlight="@prepend("} -->

**Adds to the front.** Use it when order matters. See [Stacks](https://laravel.com/docs/12.x/blade#stacks).

### Push only once
<!-- {: .-snippet} -->

```html
@pushOnce('scripts', 'chart.js')
    <script src="/chart.js"></script>
@endPushOnce
```
<!-- {: data-highlight="@pushOnce("} -->

**Deduplicates by ID.** The second argument must be unique per asset. See [The once directive](https://laravel.com/docs/12.x/blade#the-once-directive).
