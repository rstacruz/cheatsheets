---
title: How to dispatch a Laravel queue job
link_title: Dispatch Laravel jobs
subtitle: Queue work outside the request
logo: { set: icon-park-outline, name: lightning }
category: C-like
layout: snippet
parent: /laravel
description: 'Create a job with `php artisan make:job`, implement `ShouldQueue`, then call `SendEmail::dispatch($user)` to queue it.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_with: "Laravel 12.x."
links:
  - title: Queues
    url: https://laravel.com/docs/12.x/queues
  - title: Laravel cheatsheet
    url: /laravel
---

## Queue jobs
<!-- {: .-snippets} -->

### Create a job
<!-- {: .-snippet} -->

```sh
php artisan make:job SendEmail
```
<!-- {: data-highlight="make:job"} -->

**Writes a job stub.** The generated class implements `ShouldQueue`. See [Creating jobs](https://laravel.com/docs/12.x/queues#creating-jobs).

### Dispatch the job
<!-- {: .-snippet} -->

```php
SendEmail::dispatch($user);
```
<!-- {: data-highlight="::dispatch("} -->

**Queues the job.** The response does not wait for `handle()` to finish. See [Dispatching jobs](https://laravel.com/docs/12.x/queues#dispatching-jobs).

### Run a worker
<!-- {: .-snippet} -->

```sh
php artisan queue:work --tries=3
```
<!-- {: data-highlight="queue:work"} -->

**Processes queued jobs.** `--tries` caps attempts before a job fails. See [Queue worker](https://laravel.com/docs/12.x/queues#running-the-queue-worker).

### Retry failures
<!-- {: .-snippet} -->

```sh
php artisan queue:retry all
```
<!-- {: data-highlight="queue:retry"} -->

**Requeues failed jobs.** List them first with `php artisan queue:failed`. See [Failed jobs](https://laravel.com/docs/12.x/queues#dealing-with-failed-jobs).
