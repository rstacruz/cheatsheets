---
title: How to read Laravel Rust route parameters
link_title: Read route parameters
subtitle: Typed URI segments in handlers
category: C-like
layout: snippet
parent: /laravel-rust
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Rust 0.x (beta)."
description: 'Use `Params(id): Params<u64>` to read a URI segment as a typed value in a Laravel Rust handler; invalid values return 404.'
links:
  - title: Routing
    url: https://laravel.com/rust/docs/0.x/routing
  - title: Laravel Rust cheatsheet
    url: /laravel-rust
---

## Read route parameters
<!-- {: .-snippets} -->

### Read one segment
<!-- {: .-snippet} -->

```rust
route.get("/users/{id}", users::show);

pub async fn show(
    Params(id): Params<u64>,
) -> String {
    format!("User {id}")
}
```
<!-- {: data-highlight="Params"} -->

**Reads typed parameters.** A value that cannot be parsed returns `404`. See [Route parameters](https://laravel.com/rust/docs/0.x/routing#route-parameters).

### Read several segments
<!-- {: .-snippet} -->

```rust
route.get("/posts/{post}/comments/{comment}",
    comments::show_comment,
);

pub async fn show_comment(
    Params((post, comment)): Params<(u64, u64)>,
) -> String {
    format!("Comment {comment} on {post}")
}
```
<!-- {: data-highlight="Params<("} -->

**Keeps parameters in URI order.** The tuple matches the path segments. See [Route parameters](https://laravel.com/rust/docs/0.x/routing#route-parameters).

### Optional segments
<!-- {: .-snippet} -->

#### Route

```rust
route.get(
    "/archive/{year}/{month?}",
    archive::show,
);
```
<!-- {: data-highlight="{month?}"} -->

#### Handler

```rust
#[derive(Deserialize)]
pub struct ArchiveParams {
    year: u16,
    month: Option<u8>,
}

pub async fn show(
    Params(params): Params<ArchiveParams>,
) -> String {
    format!("Archive {}", params.year)
}
```

**Makes trailing segments optional.** A missing month arrives as `None`. See [Optional parameters](https://laravel.com/rust/docs/0.x/routing#optional-parameters).

### Bind a model
<!-- {: .-snippet} -->

```rust
pub async fn show(post: Post) -> String {
    post.title
}
```
<!-- {: data-highlight="post: Post"} -->

**Loads the model automatically.** A missing row returns `404` before the handler runs. See [Models in route parameters](https://laravel.com/rust/docs/0.x/routing#records-in-route-parameters).
