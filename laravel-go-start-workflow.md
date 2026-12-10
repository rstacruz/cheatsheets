---
title: How to start a durable workflow in Laravel Go
link_title: Laravel Go workflows
subtitle: Run steps that survive waits
logo: { set: icon-park-outline, name: link }
category: C-like
layout: snippet
parent: /laravel-go
description: 'Call `workflow.Start(r, workflows.OnboardUser{UserID: user.ID})` to run steps that survive delays and deploys.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Go 0.3.0 (go.laravel.com), CLI 0.5.2."
links:
  - title: Workflows
    url: https://laravel.com/go/docs/workflows
  - title: Laravel Go cheatsheet
    url: /laravel-go
---

## Workflows
<!-- {: .-snippets} -->

### Start a run
<!-- {: .-snippet} -->

```go
id, err := workflow.Start(r,
    workflows.OnboardUser{UserID: user.ID})
```
<!-- {: data-highlight="workflow.Start("} -->

**Saves and queues the run.** Register each workflow in `workflows.All`. See [Starting runs](https://laravel.com/go/docs/workflows#starting-runs).

### Define a step
<!-- {: .-snippet} -->

```go
receipt, err := run.Step("charge card",
    c.chargeCard)
```
<!-- {: data-highlight="run.Step("} -->

**Runs each step once.** Saved results survive worker restarts. See [Steps](https://laravel.com/go/docs/workflows#steps).

### Wait for a decision
<!-- {: .-snippet} -->

```go
token := workflow.Token[Decision](
    "expenses.42.decision")
decision, err := run.WaitFor(token)
```
<!-- {: data-highlight="run.WaitFor("} -->

**Suspends until resumed.** Another handler supplies the value with `workflow.Resume`. See [Waiting and resuming](https://laravel.com/go/docs/workflows#waiting-and-resuming).
