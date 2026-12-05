---
title: How to trigger a Paseo Hub agent from Slack
link_title: Slack triggers in Paseo Hub
subtitle: Reply to mentions in threads
logo: { src: /assets/logos/paseo.svg, mono: true }
category: Agents
layout: snippet
parent: /paseo-hub
description: "Set `slack.mention` with `from_users` filters to reply to a member's mention and keep thread follow-ups in one agent conversation."
last_verified_with: "Paseo Hub 0.12.0, Paseo CLI 0.19.1."
created_at: 2026-11-28
updated: 2026-11-28
last_verified_at: 2026-12-05
links:
  - title: Slack triggers
    url: https://paseo.sh/docs/hub/triggers/slack
  - title: Integration tools
    url: https://paseo.sh/docs/hub/tools
---

## Slack mentions
<!-- {: .-snippets} -->

### Allow one member
<!-- {: .-snippet} -->

```yaml
name: slack-help
on:
  slack.mention:
    connection: acme-slack
    filters:
      from_users: [U01234567]
run:
  target:
    daemon: devbox
    cwd: /workspace/project
  agent:
    provider: codex
    mode: full-access
  continuation: { mode: conversation }
  outputs:
    slack.reply:
      max: 1
      required: true
  prompt: |
    Reply, then call finish_execution.
    <user-prompt>
    ${{ paseo.prompt }}
    </user-prompt>
```
<!-- {: data-highlight="slack.mention"} -->

**Answers a mention.** Follow-ups in the thread continue the same agent. See [Slack triggers](https://paseo.sh/docs/hub/triggers/slack).

### Limit channels
<!-- {: .-snippet} -->

```yaml
filters:
  workspace: T01234567
  channels: [C01234567]
  from_users: [U01234567]
```
<!-- {: data-highlight="channels"} -->

**Narrows where mentions fire.** Filters use Slack IDs and compose with AND. See [Filters](https://paseo.sh/docs/hub/triggers).

### Require a prefix
<!-- {: .-snippet} -->

```yaml
filters:
  pattern: "/paseo "
  from_users: [U01234567]
```
<!-- {: data-highlight="pattern"} -->

**Matches text after the mention.** The bot must be mentioned first. See [Slack triggers](https://paseo.sh/docs/hub/triggers/slack).

### Read Slack messages
<!-- {: .-snippet} -->

```yaml
run:
  tools:
    slack:
      connection: acme-slack
      actions: [read]
      channels: [C012AB3CD]
```
<!-- {: data-highlight="actions: [read]"} -->

**Grants scoped read access.** Hub checks the channel allowlist on every call. See [Integration tools](https://paseo.sh/docs/hub/tools).

### Post to a channel
<!-- {: .-snippet} -->

```yaml
run:
  tools:
    slack:
      connection: acme-slack
      actions: [post]
      channels: [C012AB3CD]
```
<!-- {: data-highlight="actions: [post]"} -->

**Posts without a conversation.** The agent calls `slack_post` to send the message. See [Integration tools](https://paseo.sh/docs/hub/tools).
