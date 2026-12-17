---
title: How to run an AI agent on an Orgo computer
link_title: Orgo run agent
subtitle: Agent runs on a computer
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
layout: snippet
parent: /orgo
description: 'Run `orgo agent --computer agent-1` for the interactive TUI, or `orgo run "open chrome and list tabs" --computer agent-1 --json` for one-shot runs.'
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo 2.6.0, Orgo API 2.0.0."
links:
  - title: CLI guide
    url: https://docs.orgo.ai/guides/cli
  - title: Create chat completion
    url: https://docs.orgo.ai/api-reference/chat/completions
---

## Run an agent
<!-- {: .-snippets} -->

### Interactive TUI
<!-- {: .-snippet} -->

```bash
orgo agent --computer agent-1
```
<!-- {: data-highlight="orgo agent"} -->

**Opens a multi-turn agent TUI.** The agent drives the computer while you steer; `/model`, `/computer`, and `/resume` switch context mid-session. See [CLI guide](https://docs.orgo.ai/guides/cli#agent-tui).

### One-shot run
<!-- {: .-snippet} -->

```bash
orgo run "open chrome and list tabs" \
  --computer agent-1 --json
```
<!-- {: data-highlight="orgo run"} -->

**Streams steps, then returns JSON.** The object carries `text`, `tool_calls`, `tool_results`, `errors`, `usage`, and `computer`; `--model` defaults to `claude-sonnet-5`. See [CLI guide](https://docs.orgo.ai/guides/cli#one-shot-run).

### Chat completions API
<!-- {: .-snippet} -->

```bash
ID=your-computer-id
URL=https://www.orgo.ai/api/v1/chat/completions
curl "$URL" \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"computer_id": "'"$ID"'",
    "messages": [{"role": "user",
                  "content": "Open Chrome"}]}'
```
<!-- {: data-highlight="/v1/chat/completions"} -->

**Runs an agent on request.** The endpoint is OpenAI-compatible and drives the computer with `computer_id`; omit `model` for `orgo-agent` (`claude-sonnet-5` on Android). See [Create chat completion](https://docs.orgo.ai/api-reference/chat/completions).

### Resume a session
<!-- {: .-snippet} -->

```bash
orgo resume
```
<!-- {: data-highlight="orgo resume"} -->

**Reopens a saved session.** Sessions persist in `~/.orgo/sessions/`; `orgo sessions` lists them and `orgo resume` reopens one with history intact. See [CLI guide](https://docs.orgo.ai/guides/cli#agent-tui).
