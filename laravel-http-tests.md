---
title: How to test a Laravel HTTP endpoint
link_title: Laravel HTTP tests
subtitle: Assert responses and database state
logo: { set: icon-park-outline, name: check-correct }
category: C-like
layout: snippet
parent: /laravel
description: 'Call `$this->get("/posts")->assertOk()` in a Pest test, then use `RefreshDatabase` to isolate database changes.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: HTTP tests
    url: https://laravel.com/docs/12.x/http-tests
  - title: Laravel cheatsheet
    url: /laravel
---

## HTTP tests
<!-- {: .-snippets} -->

### Make a request
<!-- {: .-snippet} -->

```php
$this->get('/posts')->assertOk();
```
<!-- {: data-highlight="->assertOk("} -->

**Checks a 200 response.** Use `assertStatus(404)` for another code. See [HTTP tests](https://laravel.com/docs/12.x/http-tests).

### Check the body
<!-- {: .-snippet} -->

```php
$this->get('/posts')->assertSee('Posts');
```
<!-- {: data-highlight="assertSee("} -->

**Looks for text.** Use `assertJson()` for JSON responses. See [Available assertions](https://laravel.com/docs/12.x/http-tests#available-assertions).

### Isolate the database
<!-- {: .-snippet} -->

```php
pest()->use(RefreshDatabase::class);
```
<!-- {: data-highlight="RefreshDatabase"} -->

**Resets data per test.** It wraps tests in a transaction when the schema is current. See [Database testing](https://laravel.com/docs/12.x/database-testing#resetting-the-database-after-each-test).

### Authenticate
<!-- {: .-snippet} -->

```php
$this->actingAs($user)
    ->get('/dashboard')
    ->assertOk();
```
<!-- {: data-highlight="actingAs("} -->

**Signs in a user.** `actingAs()` sets the guard for the request. See [Authenticating](https://laravel.com/docs/12.x/http-tests#session-and-authentication).
