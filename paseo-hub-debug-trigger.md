---
title: How to debug a Paseo Hub trigger
link_title: Debug Paseo Hub triggers
subtitle: Trace events to runs
logo: { src: /assets/logos/paseo.svg, mono: true }
category: Agents
layout: snippet
last_verified_with: "Paseo Hub 0.12.0, Paseo CLI 0.17.0."
created_at: 2026-11-28
updated: 2026-11-28
links:
  - title: Hub activity
    url: https://paseo.sh/docs/hub/activity
  - title: Triggers
    url: https://paseo.sh/docs/hub/triggers
---

## Debugging triggers
<!-- {: .-snippets} -->

### Find the event
<!-- {: .-snippet} -->

```text
Activity → recent trigger runs
Integrations → Known unrouted events
```
<!-- {: data-highlight="Activity; Known unrouted events"} -->

**Start with Hub's two views.** An accepted event can appear without starting a run. See [Where to look](https://paseo.sh/docs/hub/activity).

### Read the unrouted reason
<!-- {: .-snippet} -->

```text
no_project_route          no matching route
no_trigger_for_source     no trigger for source
trigger_filters_rejected  filters rejected it
configuration_unavailable missing config
```

**Names why nothing ran.** Integrations keeps the 50 most recent unrouted events. See [Known unrouted events](https://paseo.sh/docs/hub/activity).

### Verify the sender
<!-- {: .-snippet} -->

```yaml
on:
  slack.mention:
    filters:
      from_users: [U01234567]
```
<!-- {: data-highlight="from_users"} -->

**Uses IDs, not display names.** GitHub uses logins; Linear, Slack, and Discord use user IDs. See [Nothing happened](https://paseo.sh/docs/hub/activity).

### Check agent limits
<!-- {: .-snippet} -->

```yaml
run:
  max_runtime: 90m
  idle_timeout: 10m
  startup_timeout: 5m
```
<!-- {: data-highlight="startup_timeout"} -->

**Explains early stops.** Startup includes worktree creation and provider startup. See [Startup timeout](https://paseo.sh/docs/hub/configuration).

### Make replies explicit
<!-- {: .-snippet} -->

```yaml
run:
  prompt: Reply, then call finish_execution.
```
<!-- {: data-highlight="finish_execution"} -->

**Ends the run correctly.** Hub never rewrites a prompt to add tool instructions. See [Output capabilities](https://paseo.sh/docs/hub/configuration/reference).
