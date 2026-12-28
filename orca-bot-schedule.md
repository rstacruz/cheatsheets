---
title: How to schedule an Orca bot
link_title: Schedule an Orca bot
subtitle: Run bots on a schedule
description: Schedule a bot with `orca automations create --bot scout --trigger weekdays`, or use cron and RRULE strings for custom cadence.
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
parent: /orca
created_at: 2026-11-29
updated: 2026-12-28
last_verified_at: 2026-12-28
last_verified_with: "Orca 1.4.324."
links:
  - title: Scheduled automations
    url: https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md#bot-automations-and-events
---

## Scheduling
<!-- {: .-snippets} -->

### Weekday mornings
<!-- {: .-snippet} -->

```bash
orca automations create --bot scout \
  --name "Morning triage" \
  --trigger weekdays --time 09:00 \
  --prompt "Triage new issues; post a summary"
```
<!-- {: data-highlight="--trigger weekdays"} -->

**Runs on the bot's computer.** Schedules are Orca automations; `--trigger` also takes `hourly`, `daily`, `weekly`, cron or RRULE, and the host must be awake. See [Scheduled automations](https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md#bot-automations-and-events).

### One-off reminder
<!-- {: .-snippet} -->

```bash
orca automations create --bot scout \
  --name "Stretch break" --once \
  --by 2026-11-29T16:30:00+08:00 \
  --prompt "Remind me to stretch"
```
<!-- {: data-highlight="--once"} -->

**Runs once at a time.** With `--by` and no event, `--once` makes a reminder; the run is deleted afterwards. See [Automations](https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md#bot-automations-and-events).
