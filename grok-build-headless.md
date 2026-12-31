---
title: How to run Grok Build CLI headlessly
link_title: Grok Build headless runs
subtitle: Use the CLI in scripts
logo: { src: /assets/logos/grok-build-v2.svg, mono: true }
category: Agents
layout: snippet
parent: /grok-build
description: 'Run `grok -p "your prompt"` for scripts; add `--output-format json` to parse results and `grok --no-auto-update` in CI.'
last_verified_with: "Grok Build CLI 2.0.31 docs."
created_at: 2026-12-08
updated: 2027-01-01
last_verified_at: 2027-01-01
links:
  - title: Grok Build cheatsheet
    url: /grok-build
  - title: Headless & scripting
    url: https://docs.grok.com/build/cli/headless-scripting
  - title: CLI reference
    url: https://docs.grok.com/build/cli/reference
---

## Run headlessly
<!-- {: .-snippets} -->

### Print a prompt
<!-- {: .-snippet} -->

```bash
grok -p "list the failing tests"
```
<!-- {: data-highlight="grok -p"} -->

**Runs one prompt.** Print mode exits when the turn ends and saves the run as a session. See [Headless & scripting](https://docs.grok.com/build/cli/headless-scripting).

### Get structured output
<!-- {: .-snippet} -->

```bash
grok -p --output-format json \
  "list the TODOs" | jq .sessionId
```
<!-- {: data-highlight="--output-format"} -->

**Returns a JSON object.** `streaming-json` emits newline-delimited events as they arrive. See [Output formats](https://docs.grok.com/build/cli/headless-scripting#output-formats).

### Use in CI
<!-- {: .-snippet} -->

```bash
export XAI_API_KEY="xai-..."
grok --no-auto-update -p "run tests"
```
<!-- {: data-highlight="XAI_API_KEY"} -->

**Authenticates without a browser.** `--no-auto-update` skips update checks; `[cli] auto_update = false` in `~/.grok/config.toml` disables them. See [Headless & scripting](https://docs.grok.com/build/cli/headless-scripting).
