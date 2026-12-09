---
title: How to test HTTP responses in Laravel Rust
link_title: Test HTTP responses
subtitle: Request and assertion helpers
category: C-like
layout: snippet
parent: /laravel-rust
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Rust 0.x (beta)."
description: 'Use `app.get("/posts").await.assert_ok()` to send a request through Laravel Rust middleware and assert on the response.'
links:
  - title: Testing
    url: https://laravel.com/rust/docs/0.x/testing
  - title: Laravel Rust cheatsheet
    url: /laravel-rust
---

## Test HTTP responses
<!-- {: .-snippets} -->

### Make a request
<!-- {: .-snippet} -->

```rust
#[laravel::test]
async fn posts_are_listed(app: Application) {
    app.get("/posts").await.assert_ok();
}
```
<!-- {: data-highlight="assert_ok"} -->

**Runs the full middleware stack.** No network port is bound. See [Making requests](https://laravel.com/rust/docs/0.x/testing#making-requests).

### Send a form
<!-- {: .-snippet} -->

```rust
app.post("/posts")
    .form([("title", "Hello")])
    .await
    .assert_redirect_to("/posts");
```
<!-- {: data-highlight=".form("} -->

**Submits fields like a browser.** Validation failures redirect back with errors. See [Sending input](https://laravel.com/rust/docs/0.x/testing#sending-input).

### Assert JSON
<!-- {: .-snippet} -->

```rust
app.get("/api/users")
    .await
    .assert_json(json!({
        "data": [{ "name": "Taylor" }],
    }));
```
<!-- {: data-highlight="assert_json"} -->

**Matches part of the payload.** Extra keys and trailing items are ignored. See [Testing JSON APIs](https://laravel.com/rust/docs/0.x/testing#testing-json-apis).

### Check the database
<!-- {: .-snippet} -->

```rust
app.assert_database_has("posts", json!({
    "title": "Hello",
})).await;
```
<!-- {: data-highlight="assert_database_has"} -->

**Verifies written rows.** Each test rolls back its own writes. See [Database assertions](https://laravel.com/rust/docs/0.x/testing#database-assertions).
