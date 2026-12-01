---
title: How to loop in Blade with the loop variable
link_title: Blade loops
subtitle: Iterate rows with metadata
logo: { set: icon-park-outline, name: refresh }
category: C-like
layout: snippet
parent: /laravel-blade
description: 'Use `@foreach` with `$loop->iteration` to render collections and read loop metadata in Blade.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Loops
    url: https://laravel.com/docs/12.x/blade#loops
  - title: Blade cheatsheet
    url: /laravel-blade
---

## Blade loops
<!-- {: .-snippets} -->

### Loop and count
<!-- {: .-snippet} -->

```html
@foreach ($posts as $post)
    {{ $loop->iteration }}: {{ $post->title }}
@endforeach
```
<!-- {: data-highlight="$loop->iteration"} -->

**Starts at one.** `$loop->index` is the zero-based counter. See [The loop variable](https://laravel.com/docs/12.x/blade#the-loop-variable).

### Fallback for empty rows
<!-- {: .-snippet} -->

```html
@forelse ($posts as $post)
    {{ $post->title }}
@empty
    No posts
@endforelse
```
<!-- {: data-highlight="@forelse"} -->

**Renders a fallback.** `@empty` introduces the fallback body when there are no rows. See [Loops](https://laravel.com/docs/12.x/blade#loops).

### Skip and stop
<!-- {: .-snippet} -->

```html
@foreach ($posts as $post)
    @continue($post->hidden)
    @break($post->pinned)
@endforeach
```
<!-- {: data-highlight="@continue; @break"} -->

**Skips or stops.** `@continue` skips one iteration; `@break` exits the loop. Both accept a condition. See [Loops](https://laravel.com/docs/12.x/blade#loops).

### Reach the parent loop
<!-- {: .-snippet} -->

```html
@foreach ($users as $user)
    @foreach ($user->posts as $post)
        {{ $loop->parent->iteration }}
    @endforeach
@endforeach
```
<!-- {: data-highlight="$loop->parent"} -->

**Reads outer state.** `$loop->depth` reports the nesting level. See [The loop variable](https://laravel.com/docs/12.x/blade#the-loop-variable).
