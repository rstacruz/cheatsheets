---
title: How to run common Laravel Artisan commands
link_title: Laravel Artisan commands
subtitle: Everyday Artisan commands
logo: { set: icon-park-outline, name: terminal }
category: C-like
layout: snippet
parent: /laravel
description: 'Run `php artisan list` to find commands, `php artisan serve` to develop locally, and `php artisan optimize:clear` to reset caches.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Artisan console
    url: https://laravel.com/docs/12.x/artisan
  - title: Laravel cheatsheet
    url: /laravel
---

## Artisan commands
<!-- {: .-snippets} -->

### List commands
<!-- {: .-snippet} -->

```sh
php artisan list
```
<!-- {: data-highlight="php artisan list"} -->

**Lists available commands.** Put `help` before a command name to see its options. See [Artisan](https://laravel.com/docs/12.x/artisan).

### Serve locally
<!-- {: .-snippet} -->

```sh
php artisan serve
```
<!-- {: data-highlight="php artisan serve"} -->

**Starts the dev server.** It listens on `http://127.0.0.1:8000` by default. See [Installation](https://laravel.com/docs/12.x/installation).

### Clear caches
<!-- {: .-snippet} -->

```sh
php artisan optimize:clear
```
<!-- {: data-highlight="optimize:clear"} -->

**Clears every cache.** Use `config:clear` or `route:clear` for one cache. See [Optimization](https://laravel.com/docs/12.x/deployment#optimization).

### Open a REPL
<!-- {: .-snippet} -->

```sh
php artisan tinker
```
<!-- {: data-highlight="tinker"} -->

**Opens a REPL.** Query models and dispatch jobs against the booted app. See [Tinker](https://laravel.com/docs/12.x/artisan#tinker).
