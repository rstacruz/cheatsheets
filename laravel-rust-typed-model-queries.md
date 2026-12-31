---
title: How to query typed Laravel Rust models
link_title: Query typed models
subtitle: Compile-time checked columns
category: C-like
layout: snippet
parent: /laravel-rust
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Rust 0.x (beta)."
description: 'Use `Post::query().filter(Post::votes.gt(100))` to query Laravel Rust models with typed columns checked at compile time.'
links:
  - title: Models
    url: https://laravel.com/rust/docs/0.x/models
  - title: Laravel Rust cheatsheet
    url: /laravel-rust
---

## Query typed models
<!-- {: .-snippets} -->

### Filter and sort
<!-- {: .-snippet} -->

```rust
let posts = Post::query()
    .filter(Post::votes.gt(100) &
            Post::published_at.is_not_null())
    .order_by(Post::published_at.desc())
    .get()
    .await?;
```
<!-- {: data-highlight="Post::votes.gt(; .order_by("} -->

**Checks columns at compile time.** Comparing a typed column against the wrong type fails to build. See [Filtering with typed columns](https://laravel.com/rust/docs/0.x/models#filtering-with-typed-columns).

### Declare a model
<!-- {: .-snippet} -->

```rust
#[model]
pub struct Post {
    pub id: i64,
    pub title: String,
    #[default]
    pub votes: i64,
    pub published_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
```
<!-- {: data-highlight="#[model]"} -->

**Maps fields to columns.** `Option<T>` marks nullable columns and `#[default]` marks database defaults. See [Declaring models](https://laravel.com/rust/docs/0.x/models#declaring-models).

### Find one row
<!-- {: .-snippet} -->

```rust
let post = Post::find_or_fail(id).await?;
```
<!-- {: data-highlight="find_or_fail("} -->

**Returns a 404 when missing.** Laravel renders `ModelNotFound` as a `404` response automatically. See [Retrieving models](https://laravel.com/rust/docs/0.x/models#retrieving-models).

### Create and update
<!-- {: .-snippet} -->

#### Create

```rust
let mut post = create!(Post {
    title: "Hello",
}).await?;
```
<!-- {: data-highlight="create!"} -->

#### Update

```rust
update!(post { title: "Updated" }).await?;
```
<!-- {: data-highlight="update!"} -->

**Writes with typed fields.** Timestamps update automatically. See [Creating models](https://laravel.com/rust/docs/0.x/models#creating-models).
