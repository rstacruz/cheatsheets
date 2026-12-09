---
title: How to defer Inertia props in Laravel Rust
link_title: Defer Inertia props
subtitle: Load slow data after render
category: C-like
layout: snippet
parent: /laravel-rust
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Rust 0.x (beta)."
description: 'Wrap slow data in `inertia::defer(async move || ...)` to omit it from the first Laravel Rust Inertia response and fetch it after mount.'
links:
  - title: Inertia
    url: https://laravel.com/rust/docs/0.x/inertia
  - title: Laravel Rust cheatsheet
    url: /laravel-rust
---

## Defer Inertia props
<!-- {: .-snippets} -->

### Defer a prop
<!-- {: .-snippet} -->

```rust
inertia::render("Users/Show", props! {
    user,
    posts => inertia::defer(async move || {
        Post::query().get().await
    }),
})
```
<!-- {: data-highlight="inertia::defer("} -->

**Fetches slow data after mount.** Capture owned values with `async move`. See [Deferred props](https://laravel.com/rust/docs/0.x/inertia#deferred-props).

### Group slow props
<!-- {: .-snippet} -->

```rust
inertia::render("Users/Show", props! {
    user,
    posts => inertia::defer(async move || {
        Post::query().get().await
    })
    .group("posts")
    .rescue(),
})
```
<!-- {: data-highlight=".group("} -->

**Loads a group in parallel.** `rescue` keeps other props loading when one fails. See [Deferred props](https://laravel.com/rust/docs/0.x/inertia#deferred-props).

### Show a fallback
<!-- {: .-snippet} -->

```tsx
import { Deferred } from "@inertiajs/react";

type Post = { id: number; title: string };

export default function Show(
    { posts }: { posts?: Post[] },
) {
    return (
        <Deferred
            data="posts"
            fallback={<div>Loading...</div>}
        >
            <ul>
                {posts?.map((p) => (
                    <li key={p.id}>{p.title}</li>
                ))}
            </ul>
        </Deferred>
    );
}
```
<!-- {: data-highlight="fallback={"} -->

**Renders a placeholder while loading.** Inertia requests the prop once the page mounts. See [Deferred props](https://laravel.com/rust/docs/0.x/inertia#deferred-props).
