---
title: How to dispatch a Laravel Rust queue job
link_title: Dispatch a queue job
subtitle: Queue work outside the request
category: C-like
layout: snippet
parent: /laravel-rust
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Rust 0.x (beta)."
description: 'Call `ProcessPodcast { podcast_id }.dispatch().await?` to queue a Laravel Rust job; add `.on_queue()` or `.delay()` before awaiting.'
links:
  - title: Queues
    url: https://laravel.com/rust/docs/0.x/queues
  - title: Laravel Rust cheatsheet
    url: /laravel-rust
---

## Dispatch a queue job
<!-- {: .-snippets} -->

### Dispatch the job
<!-- {: .-snippet} -->

```rust
ProcessPodcast { podcast_id }
    .dispatch()
    .await?;
```
<!-- {: data-highlight=".dispatch()"} -->

**Queues the job.** The handler responds without waiting for `handle`. See [Dispatching jobs](https://laravel.com/rust/docs/0.x/queues#dispatching-jobs).

### Define a job
<!-- {: .-snippet} -->

```rust
#[derive(Queueable)]
pub struct ProcessPodcast {
    pub podcast_id: i64,
}

#[job]
impl ProcessPodcast {
    async fn handle(self)
        -> laravel::Result<()>
    {
        Ok(())
    }
}
```
<!-- {: data-highlight="#[job]"} -->

**Defines the queued work.** Put each job in `src/jobs`, one struct per file. See [Creating jobs](https://laravel.com/rust/docs/0.x/queues#creating-jobs).

### Choose a queue and delay
<!-- {: .-snippet} -->

```rust
ProcessPodcast { podcast_id }
    .dispatch()
    .on_queue("podcasts")
    .delay(10.minutes())
    .await?;
```
<!-- {: data-highlight="on_queue(; delay("} -->

**Routes and schedules the job.** Awaiting `dispatch` returns the `JobId`. See [Connections, queues, and delays](https://laravel.com/rust/docs/0.x/queues#connections-queues-and-delays).

### Run a worker
<!-- {: .-snippet} -->

```sh
laravel queue:work --queue=high,default
```
<!-- {: data-highlight="queue:work"} -->

**Processes jobs from a connection.** Workers can prioritize named queues. See [Running the worker](https://laravel.com/rust/docs/0.x/queues#running-the-worker).
