---
title: How to run supervised Orca workers
link_title: Run supervised Orca workers
subtitle: Coordinate agents with tasks
description: Create a Run with `orca orchestration run-create`, dispatch a worker with `worker-start`, then wait for `worker_done` deliveries.
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
layout: snippet
parent: /orca-cli
last_verified_with: "Orca 1.4.310."
created_at: 2026-11-29
updated: 2026-12-15
last_verified_at: 2026-12-15
links:
  - title: Orchestration
    url: https://orca.dev/docs/cli/orchestration
  - title: Worker contract
    url: https://orca.dev/docs/cli/orchestration#worker-contract
---

## Orchestration
<!-- {: .-snippets} -->

### Create a run
<!-- {: .-snippet} -->

```bash
# durable Run namespace
orca orchestration run-create \
  --objective "Split QA and summarize" \
  --json
```
<!-- {: data-highlight="run-create"} -->

```bash
# a work item for a worker
orca orchestration task-create \
  --spec "Audit billing settings" \
  --task-title "Billing audit" --json
```

**Creates a Run and task.** Enable Orchestration under Settings → Experimental first. See [orchestration](https://orca.dev/docs/cli/orchestration).

### Start a worker
<!-- {: .-snippet} -->

```bash
orca orchestration worker-start \
  --task <taskId> --worktree new-child \
  --name billing-audit --agent codex \
  --setup run --json
```
<!-- {: data-highlight="worker-start"} -->

**Dispatches the task.** Workers report `worker_done`, ask questions, and can send heartbeats. See [supervised loop](https://orca.dev/docs/cli/orchestration#preferred-supervised-loop).

### Wait for completions
<!-- {: .-snippet} -->

```bash
orca orchestration check --wait \
  --types worker_done,escalation,question \
  --timeout-ms 900000 --json
```
<!-- {: data-highlight="--wait"} -->

**Blocks on the next delivery.** A consuming check marks the batch handled, so no `--ack` is needed on current Orca. See [messaging notes](https://orca.dev/docs/cli/orchestration#messaging-notes).

### Report done
<!-- {: .-snippet} -->

```bash
orca orchestration send --type worker_done \
  --subject "Completed audit" \
  --body "Fixed footer overlap" \
  --task-id <taskId> \
  --dispatch-id <dispatchId> \
  --outcome succeeded --json
```
<!-- {: data-highlight="worker_done"} -->

**Completes the dispatch.** Include both ids so a stale retry cannot complete the wrong dispatch. See [worker contract](https://orca.dev/docs/cli/orchestration#worker-contract).
