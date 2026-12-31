---
title: How to wait for an external event in a Laravel Rust workflow
link_title: Wait in a workflow
subtitle: Pause runs until resumed
category: C-like
layout: snippet
parent: /laravel-rust
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "Laravel Rust 0.x (beta)."
description: 'Call `run.wait_for::<bool>(&token).await?` to suspend a Laravel Rust workflow until `workflow::resume(token, value)` delivers a value.'
links:
  - title: Workflows
    url: https://laravel.com/rust/docs/0.x/workflows
  - title: Laravel Rust cheatsheet
    url: /laravel-rust
---

## Wait in a workflow
<!-- {: .-snippets} -->

### Wait for a value
<!-- {: .-snippet} -->

```rust
let approved =
    run.wait_for::<bool>("expense.7").await?;
```
<!-- {: data-highlight="wait_for::<bool>"} -->

**Suspends the run.** No worker waits while the run is paused. See [Waiting and resuming](https://laravel.com/rust/docs/0.x/workflows#waiting-and-resuming).

### Resume the run
<!-- {: .-snippet} -->

```rust
workflow::resume("expense.7", true).await?;
```
<!-- {: data-highlight="workflow::resume"} -->

**Delivers a typed value.** A matching token wakes the waiting run. See [Waiting and resuming](https://laravel.com/rust/docs/0.x/workflows#waiting-and-resuming).

### Start only once
<!-- {: .-snippet} -->

```rust
ApproveExpense { expense_id }
    .start()
    .unique(format!("expenses.{expense_id}"))
    .await?;
```
<!-- {: data-highlight=".start()"} -->

**Prevents duplicate runs.** An active run with the same key is reused. See [Starting a run once](https://laravel.com/rust/docs/0.x/workflows#starting-a-run-once).

### Create the tables
<!-- {: .-snippet} -->

```rust
laravel::workflow::tables!();
```
<!-- {: data-highlight="workflow::tables!"} -->

**Stores runs in the database.** Add this migration before starting workflows. See [The workflow tables](https://laravel.com/rust/docs/0.x/workflows#the-workflow-tables).
