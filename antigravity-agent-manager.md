---
title: How to manage parallel Antigravity agents
link_title: Antigravity Agent Manager
subtitle: Coordinate agents in the App
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
layout: snippet
parent: /antigravity
description: 'Use `/agents` to open the Agent Manager, `/swarm` for named workers, and `agy --project` to scope agents to a project.'
last_verified_with: "Antigravity CLI 1.6.4."
created_at: 2026-12-05
updated: 2026-12-28
last_verified_at: 2026-12-28
fragments:
  - "/agents"
  - "/swarm"
  - "agy agents"
  - "agy --project"
  - "--new-project"
  - "Alt+S"
  - "Alt+J"
  - "/fork"
  - "conversations"
  - "--agent"
  - "project"
  - "saved chats"
links:
  - title: Antigravity cheatsheet
    url: /antigravity
  - title: Agent Manager panel
    url: https://antigravity.google/docs/cli/commands/agents
---

## Agent Manager
<!-- {: .-snippets} -->

### List agents
<!-- {: .-snippet} -->

```bash
agy agents
```
<!-- {: data-highlight="agy agents"} -->

**Lists custom agents.** Select one with `--agent` or from `/agents`. See [Agent Manager](https://antigravity.google/docs/cli/commands/agents).

### Start a swarm
<!-- {: .-snippet} -->

```bash
agy -i "/swarm review the auth flow"
```
<!-- {: data-highlight="/swarm"} -->

**Runs workers and a verifier.** Open the live board with `Alt+S` or `/swarm board`. See [Swarm](https://antigravity.google/docs/swarm/).

### Join a project
<!-- {: .-snippet} -->

```bash
agy --project=my-app
```
<!-- {: data-highlight="--project"} -->

**Scopes agents to a project.** Add `--new-project` to create one at startup. See [Projects](https://antigravity.google/docs/projects/).

### Fork a conversation
<!-- {: .-snippet} -->

```text
/fork
```
<!-- {: data-highlight="/fork"} -->

**Clones the current thread.** The copy runs in parallel with the original. See [CLI commands](https://antigravity.google/docs/cli/reference/).

### Monitor subagents
<!-- {: .-snippet} -->

```text
/agents
```
<!-- {: data-highlight="/agents"} -->

**Opens the Agent Manager panel.** `Alt+J` jumps to a subagent awaiting approval. See [Agent Manager](https://antigravity.google/docs/cli/commands/agents).

### List saved conversations
<!-- {: .-snippet} -->

```bash
agy conversations list
```
<!-- {: data-highlight="conversations list"} -->

**Lists saved conversations.** `clean` deletes old ones; `compact` shrinks them. See [Conversations](https://antigravity.google/docs/cli/conversations/).
