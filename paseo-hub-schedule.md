---
title: How to run a Paseo Hub agent on a schedule
link_title: Paseo Hub schedules
subtitle: Recurring runs in a timezone
logo: { src: /assets/logos/paseo.svg, mono: true }
category: Agents
layout: snippet
parent: /paseo-hub
description: "Set `schedule.tick` with `recurrence` and `timezone` to run a Hub agent on a weekday schedule in local wall-clock time."
last_verified_with: "Paseo Hub 0.12.0, Paseo CLI 0.19.1."
created_at: 2026-11-28
updated: 2026-11-28
last_verified_at: 2026-12-05
links:
  - title: Scheduled triggers
    url: https://paseo.sh/docs/hub/triggers/schedules
  - title: Trigger YAML reference
    url: https://paseo.sh/docs/hub/configuration/reference
---

## Scheduled triggers
<!-- {: .-snippets} -->

### Run on weekdays
<!-- {: .-snippet} -->

```yaml
name: daily-ci-digest
on:
  schedule.tick:
    recurrence:
      start: "2026-09-09T07:00:00"
      rule: "FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR"
      timezone: America/New_York
run:
  target:
    daemon: devbox
    cwd: /workspace/project
  agent:
    provider: codex
    mode: full-access
  continuation: { mode: new }
  prompt: Summarize recent CI failures.
```
<!-- {: data-highlight="schedule.tick"} -->

**Fires on local wall-clock time.** `start` anchors the interval and `rule` is an RFC 5545 RRULE. See [Scheduled triggers](https://paseo.sh/docs/hub/triggers/schedules).

### Run twice a day
<!-- {: .-snippet} -->

```yaml
recurrence:
  start: "2026-09-09T09:00:00"
  rule: "FREQ=DAILY;BYHOUR=9,17"
  timezone: America/New_York
```
<!-- {: data-highlight="FREQ=DAILY;BYHOUR=9,17"} -->

**Uses one rule per trigger.** `BYHOUR` lists each local hour; `INTERVAL` and `COUNT` also work. See [Recurrence rules](https://paseo.sh/docs/hub/triggers/schedules).

### Pass schedule metadata
<!-- {: .-snippet} -->

```yaml
run:
  prompt: |
    Run for ${{ paseo.context }}.
```
<!-- {: data-highlight="paseo.context"} -->

**Injects schedule details.** The context carries `schedule.trigger_id`, `schedule.scheduled_at`, and `schedule.timezone`. See [Timing and recovery](https://paseo.sh/docs/hub/triggers/schedules).

### Avoid stacked runs
<!-- {: .-snippet} -->

```yaml
run:
  max_runtime: 1h
  idle_timeout: 10m
```
<!-- {: data-highlight="max_runtime; idle_timeout"} -->

**Skips newly due ticks.** Hub waits for the active run to finish before scheduling the next one. See [Timing and recovery](https://paseo.sh/docs/hub/triggers/schedules).
