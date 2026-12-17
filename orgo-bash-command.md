---
title: How to run commands on an Orgo computer
link_title: Orgo run commands
subtitle: Run bash and Python remotely
logo: { src: /assets/logos/orgo.svg, mono: true }
category: API
layout: snippet
parent: /orgo
description: 'Run `orgo computers bash agent-1 -c "ls -la"` for a shell command, or `orgo computers exec agent-1 --code "print(2+2)"` for Python.'
created_at: 2026-12-18
updated: 2026-12-18
last_verified_at: 2026-12-18
last_verified_with: "orgo 2.6.0, Orgo API 2.0.0."
links:
  - title: Bash API
    url: https://docs.orgo.ai/api-reference/computers/bash
  - title: Python exec API
    url: https://docs.orgo.ai/api-reference/computers/exec
---

## Run commands
<!-- {: .-snippets} -->

### From the CLI
<!-- {: .-snippet} -->

```bash
orgo computers bash agent-1 \
  -c "ls -la"
```
<!-- {: data-highlight="orgo computers bash"} -->

**Runs a shell command remotely.** `bash` pipes via stdin when `-c` is omitted; `exec` runs Python with `--code` or `--file`. See [CLI guide](https://docs.orgo.ai/guides/cli).

### Over HTTP
<!-- {: .-snippet} -->

```bash
ID=your-computer-id
curl -X POST \
  https://www.orgo.ai/api/computers/$ID/bash \
  -H "Authorization: Bearer $ORGO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"command": "ls -la"}'
```
<!-- {: data-highlight="/bash"} -->

**Returns output and exit status.** The response carries `output`, `exit_code`, and `success`; `timeout` defaults to 200 seconds and caps at 300. See [Bash](https://docs.orgo.ai/api-reference/computers/bash).

### Run Python
<!-- {: .-snippet} -->

```bash
orgo computers exec agent-1 \
  --code "print(2+2)"
```
<!-- {: data-highlight="orgo computers exec"} -->

**Starts a fresh Python interpreter.** Each `exec` call shares nothing with the last; pass `--timeout` to raise the default 10-second limit. See [Python exec](https://docs.orgo.ai/api-reference/computers/exec).
