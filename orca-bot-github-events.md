---
title: How to run an Orca bot on GitHub events
link_title: Orca bot GitHub events
subtitle: Start work when GitHub changes
description: Start a bot on GitHub changes with `orca automations create --on github.ci_failed`, or another event listed by `trigger-options`.
logo: { set: icon-park-outline, name: robot }
category: Agent IDEs
layout: snippet
parent: /orca
created_at: 2026-11-29
updated: 2026-12-28
last_verified_at: 2026-12-28
last_verified_with: "Orca 1.4.324."
links:
  - title: Bot automations and events
    url: https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md#bot-automations-and-events
  - title: All bot triggers
    url: /orca-bot-triggers
---

## GitHub events
<!-- {: .-snippets} -->

### Failing checks
<!-- {: .-snippet} -->

```bash
orca automations create --bot scout \
  --name "CI failures" \
  --on "github.ci_failed in=acme/web" \
  --prompt "Say if the failure is flaky"
```
<!-- {: data-highlight="github.ci_failed"} -->

**Starts on a GitHub event.** `--on` replaces `--trigger`; list the events a bot can hear with `orca automations trigger-options --bot scout`. See [Bot automations](https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md#bot-automations-and-events).

### Your own pull requests
<!-- {: .-snippet} -->

```bash
orca automations create --bot scout \
  --name "Review my PRs" \
  --on "github.pr_opened in=acme/web from=me" \
  --prompt "Review the new pull request"
```
<!-- {: data-highlight="from=me"} -->

**Narrows to your own PRs.** `from=me` lets pull requests you open start the rule, including your agents' PRs. See [Bot automations](https://github.com/stablyai/orca/blob/main/src/cli/skills/guides/orca-cli/references/automations.md#bot-automations-and-events).
