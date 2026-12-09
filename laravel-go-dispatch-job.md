---
title: How to dispatch a queue job in Laravel Go
link_title: Laravel Go queue jobs
subtitle: Queue background work
logo: { set: icon-park-outline, name: lightning }
category: C-like
layout: snippet
parent: /laravel-go
description: 'Create a job with `Handle(ctx context.Context) error`, then call `queue.Dispatch(r, jobs.ProcessPodcast{})`.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
links:
  - title: Queues
    url: https://laravel.com/go/docs/queues
  - title: Laravel Go cheatsheet
    url: /laravel-go
---

## Queue jobs
<!-- {: .-snippets} -->

### Define a job
<!-- {: .-snippet} -->

```go
type ProcessPodcast struct {
    PodcastID int64
}

func (j ProcessPodcast) Handle(
    ctx context.Context,
) error {
    return process(ctx, j.PodcastID)
}
```
<!-- {: data-highlight="Handle("} -->

**Runs on a worker.** `laravel make:job` registers the job in `jobs.All`. See [Creating jobs](https://laravel.com/go/docs/queues#creating-jobs).

### Dispatch the job
<!-- {: .-snippet} -->

```go
_, err := queue.Dispatch(
    r, jobs.ProcessPodcast{PodcastID: 1})
```
<!-- {: data-highlight="queue.Dispatch("} -->

**Queues work outside the request.** The handler responds before the job runs. See [Dispatching jobs](https://laravel.com/go/docs/queues#dispatching-jobs).

### Retry failures
<!-- {: .-snippet} -->

```go
func (ProcessPodcast) JobOptions() (
    queue.Options,
) {
    return queue.Options{Tries: 3}
}
```
<!-- {: data-highlight="JobOptions("} -->

**Retries failed attempts.** Add `Backoff` to wait between tries. See [Retries and timeouts](https://laravel.com/go/docs/queues#retries-and-timeouts).

### Run a worker
<!-- {: .-snippet} -->

```sh
laravel queue:work --queue=high,default
```
<!-- {: data-highlight="queue:work"} -->

**Processes queued jobs.** Higher-priority queues drain first. See [Running the worker](https://laravel.com/go/docs/queues#running-the-worker).
