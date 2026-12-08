---
title: How to resume a Grok Build CLI session
link_title: Resume a Grok Build session
subtitle: Continue or branch a chat
logo: { src: /assets/logos/grok-build-v2.svg, mono: true }
category: Agents
layout: snippet
parent: /grok-build-cli
description: 'Run `grok -c` to continue the latest session in this directory; use `grok -r <id>` for a specific one and `grok --fork-session` to branch it.'
last_verified_with: "Grok Build CLI 2.0.13."
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
links:
  - title: Grok Build CLI cheatsheet
    url: /grok-build-cli
  - title: Sessions
    url: https://docs.grok.com/build/features/sessions
  - title: CLI reference
    url: https://docs.grok.com/build/cli/reference
---

## Sessions
<!-- {: .-snippets} -->

### Continue the latest
<!-- {: .-snippet} -->

```bash
grok -c
grok --continue
```
<!-- {: data-highlight="grok -c; grok --continue"} -->

**Continues the last session.** `-c` resumes the most recent session for this directory. See [Sessions](https://docs.grok.com/build/features/sessions#resuming).

### Resume by ID
<!-- {: .-snippet} -->

```bash
grok -r <session-id>
```
<!-- {: data-highlight="grok -r"} -->

**Resumes a named session.** Read the ID from JSON output; `-s, --session-id` creates a new session instead. See [Sessions](https://docs.grok.com/build/features/sessions#resuming).

### Fork a session
<!-- {: .-snippet} -->

```bash
grok -r <id> --fork-session
```
<!-- {: data-highlight="--fork-session"} -->

**Branches the conversation.** The original stays intact and the copy gets a new ID. See [Sessions](https://docs.grok.com/build/features/sessions#forking).

### Pick in the TUI
<!-- {: .-snippet} -->

```text
/resume
```
<!-- {: data-highlight="/resume"} -->

**Opens the session picker.** `/resume` lists recent sessions for this workspace; `Ctrl+R` does the same. See [CLI reference](https://docs.grok.com/build/cli/reference).
