---
title: How to use Blade condition directives
link_title: Blade conditions
subtitle: Branch inside a template
logo: { set: icon-park-outline, name: filter }
category: C-like
layout: snippet
parent: /laravel-blade
description: 'Write `@if`, `@unless`, and `@switch` blocks in Blade, then use `@auth` or `@guest` to gate markup by login state.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Blade directives
    url: https://laravel.com/docs/12.x/blade#blade-directives
  - title: Blade cheatsheet
    url: /laravel-blade
---

## Blade conditions
<!-- {: .-snippets} -->

### Check a condition
<!-- {: .-snippet} -->

```html
@if ($score > 60)
    Passed
@else
    Try again
@endif
```
<!-- {: data-highlight="@if"} -->

**Renders one branch.** `@elseif` adds further conditions. See [If statements](https://laravel.com/docs/12.x/blade#if-statements).

### Invert a condition
<!-- {: .-snippet} -->

```html
@unless (Auth::check())
    Please sign in.
@endunless
```
<!-- {: data-highlight="@unless"} -->

**Reverses the check.** It is equivalent to `@if (! ...)`. See [If statements](https://laravel.com/docs/12.x/blade#if-statements).

### Match one value
<!-- {: .-snippet} -->

```html
@switch($status)
    @case('draft')
        Draft
        @break
@endswitch
```
<!-- {: data-highlight="@switch"} -->

**Picks a matching case.** Add `@default` for a fallback. See [Switch statements](https://laravel.com/docs/12.x/blade#switch-statements).

### Gate by login state
<!-- {: .-snippet} -->

```html
@auth
    Dashboard
@endauth

@guest
    Log in
@endguest
```
<!-- {: data-highlight="@auth; @guest"} -->

**Shows the right block.** Pass a guard name to target a specific guard. See [Authentication directives](https://laravel.com/docs/12.x/blade#authentication-directives).
