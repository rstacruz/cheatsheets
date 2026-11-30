---
title: How to log in to Claude Code
link_title: Claude Code login
subtitle: Authenticate the CLI and scripts
logo: { src: /assets/logos/claude.svg }
category: Agents
layout: snippet
parent: /claude-code
description: "Sign in with `claude auth login` or `claude auth login --console`; check `claude auth status`, log out, and use `ANTHROPIC_API_KEY` in headless runs."
last_verified_with: "Claude Code 2.1.330."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
tier: t1
fragments:
  - "auth login"
  - "auth status"
  - "auth logout"
  - "--console"
  - "--claudeai"
  - "--sso"
  - "--email"
  - "--text"
  - "/login"
  - "/logout"
  - "/status"
  - "API_KEY"
  - "claude -p"
  - "expired login"
  - "copy the URL"
  - "claude auth"
links:
  - title: Claude Code cheatsheet
    url: /claude-code
  - title: Authentication
    url: https://code.claude.com/docs/en/authentication
  - title: CLI reference
    url: https://code.claude.com/docs/en/cli-reference
---

## Sign in
<!-- {: .-snippets} -->

### From the shell
<!-- {: .-snippet} -->

```bash
claude auth login            # claude.ai account
claude auth login --console  # Console billing
```
<!-- {: data-highlight="claude auth login"} -->

**Signs in from your shell.** `--claudeai` selects a subscription; `--console` bills API usage. `--sso` and `--email` cover other flows. If no browser opens, press `c` to copy the URL. See [authentication](https://code.claude.com/docs/en/authentication).

### Check and log out
<!-- {: .-snippet} -->

```bash
claude auth status --text
claude auth logout
```
<!-- {: data-highlight="claude auth status; claude auth logout"} -->

**Checks and clears auth.** `claude auth status --text` prints plain status with `Sign-in ends` on recent versions; `claude auth logout` clears it. In a session, use `/login`, `/logout`, or `/status`. See [authentication](https://code.claude.com/docs/en/authentication#check-when-a-stored-login-ends).

### Headless runs and expiry
<!-- {: .-snippet} -->

```bash
ANTHROPIC_API_KEY=... \
  claude -p "summarize README"
```
<!-- {: data-highlight="ANTHROPIC_API_KEY"} -->

**Authenticates non-interactive runs.** Print mode uses `ANTHROPIC_API_KEY` when set; interactive mode asks once. An expired login needs `/login` to renew. See [environment variables](https://code.claude.com/docs/en/env-vars).
