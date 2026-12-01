---
title: How to roll back a Laravel migration
link_title: Roll back migrations
subtitle: Undo and rebuild schema changes
logo: { set: icon-park-outline, name: refresh }
category: C-like
layout: snippet
parent: /laravel
description: 'Run `php artisan migrate:rollback --step=1` to undo the last migration, or `php artisan migrate:fresh` to rebuild the database.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Migrations
    url: https://laravel.com/docs/12.x/migrations
  - title: Laravel cheatsheet
    url: /laravel
---

## Migration rollback
<!-- {: .-snippets} -->

### Undo one migration
<!-- {: .-snippet} -->

```sh
php artisan migrate:rollback --step=1
```
<!-- {: data-highlight="migrate:rollback"} -->

**Rolls back one step.** Migrate with `--step` to give each file its own batch. See [Rolling back](https://laravel.com/docs/12.x/migrations#rolling-back-migrations).

### Undo a whole batch
<!-- {: .-snippet} -->

```sh
php artisan migrate:rollback --batch=3
```
<!-- {: data-highlight="--batch=3"} -->

**Targets a recorded batch.** Batch numbers live in the `migrations` table. See [Rolling back](https://laravel.com/docs/12.x/migrations#rolling-back-migrations).

### Rebuild from scratch
<!-- {: .-snippet} -->

```sh
php artisan migrate:fresh --seed
```
<!-- {: data-highlight="migrate:fresh"} -->

**Drops every table.** `--seed` repopulates them after migrating. See [Drop all tables](https://laravel.com/docs/12.x/migrations#drop-all-tables-and-migrate).

### Check migration status
<!-- {: .-snippet} -->

```sh
php artisan migrate:status
```
<!-- {: data-highlight="migrate:status"} -->

**Lists all migrations.** Shows applied and pending status; check before a deploy. See [Running migrations](https://laravel.com/docs/12.x/migrations#running-migrations).
