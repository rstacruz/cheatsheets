---
title: How to schedule an Orca automation
link_title: Schedule an Orca automation
subtitle: Run prompts on a schedule
description: Create a recurring prompt with `orca automations create --trigger`, inspect it with `orca automations list`, then run it once with `orca automations run`.
logo: { set: icon-park-outline, name: code-brackets }
category: Agent IDEs
layout: snippet
parent: /orca-cli
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
tier: t3
links:
  - title: Scheduled automations
    url: https://orca.dev/docs/cli/automations
  - title: Orca CLI reference
    url: https://orca.dev/docs/cli/reference#automations-environments-and-hooks
---

## Scheduling
<!-- {: .-snippets} -->

### Create a schedule
<!-- {: .-snippet} -->

```bash
orca automations create --name "Triage" \
  --trigger weekdays --time 09:00 \
  --prompt "Triage new issues" \
  --provider codex --repo id:<repoId> \
  --disabled --json
```
<!-- {: data-highlight="--trigger weekdays"} -->

**Creates a disabled schedule.** `--trigger` takes presets, cron, or RRULE; enable it after a manual run. See [scheduled automations](https://orca.dev/docs/cli/automations).

### Target a workspace
<!-- {: .-snippet} -->

```bash
orca automations create --name "Nightly" \
  --trigger "0 18 * * 1-5" \
  --prompt "Summarize today's changes" \
  --provider claude --workspace active \
  --json
```
<!-- {: data-highlight="--workspace active"} -->

**Reuses an existing workspace.** `--repo` creates or selects work per run; `--workspace` runs in place. See [where runs happen](https://orca.dev/docs/cli/automations#choose-where-runs-happen).

### Run on demand
<!-- {: .-snippet} -->

```bash
# schedules on this host
orca automations list --json
```

```bash
# start a run now
orca automations run <automationId> --json
```
<!-- {: data-highlight="orca automations run"} -->

```bash
# run history
orca automations runs --id <automationId> --json
```

**Starts a run now.** Inspect the run history before enabling the schedule. See [run on demand](https://orca.dev/docs/cli/automations#run-on-demand).

### Enable it
<!-- {: .-snippet} -->

```bash
orca automations edit <automationId> \
  --enabled --json
```
<!-- {: data-highlight="--enabled"} -->

**Turns the schedule on.** `--reuse-session` continues the previous automation terminal instead of starting fresh. See [review and enable](https://orca.dev/docs/cli/automations#review-and-enable).
