---
title: How to validate a request in Laravel
link_title: Laravel validation rules
subtitle: Validate incoming request data
logo: { set: icon-park-outline, name: shield }
category: C-like
layout: snippet
parent: /laravel
description: 'Call `$request->validate()` with rules such as `required`, `email`, and `unique:posts`, then read `$request->validated()`.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Validation
    url: https://laravel.com/docs/12.x/validation
  - title: Laravel cheatsheet
    url: /laravel
---

## Request validation
<!-- {: .-snippets} -->

### Validate inline
<!-- {: .-snippet} -->

```php
$validated = $request->validate([
    'title' => 'required|max:255',
    'email' => 'required|email',
]);
```
<!-- {: data-highlight="->validate("} -->

**Returns clean input.** Failures redirect back with errors and old input. See [Validation quickstart](https://laravel.com/docs/12.x/validation#validation-quickstart).

### Use a form request
<!-- {: .-snippet} -->

#### Generate

```sh
php artisan make:request StorePostRequest
```
<!-- {: data-highlight="make:request"} -->

#### Define rules

```php
public function rules(): array
{
    return ['title' => 'required|string'];
}
```
<!-- {: data-highlight="rules(): array"} -->

**Moves rules into a class.** Type-hint it in a controller to validate first. See [Form requests](https://laravel.com/docs/12.x/validation#form-request-validation).

### Read validated data
<!-- {: .-snippet} -->

```php
$request->validated();
```
<!-- {: data-highlight="validated()"} -->

**Returns only validated fields.** Use `safe()->only([...])` for a subset. See [Form requests](https://laravel.com/docs/12.x/validation#form-request-validation).

### Skip absent fields
<!-- {: .-snippet} -->

```php
$request->validate([
    'title' => 'sometimes|required|string',
]);
```
<!-- {: data-highlight="sometimes"} -->

**Validates only when present.** Add `bail` to stop on the first failure. See [Available rules](https://laravel.com/docs/12.x/validation#available-validation-rules).

