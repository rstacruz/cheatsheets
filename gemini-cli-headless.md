---
title: How to run Gemini CLI headless
link_title: Gemini CLI headless runs
subtitle: Use Gemini CLI from scripts
logo: { src: /assets/logos/gemini.svg }
category: Agents
layout: snippet
parent: /gemini-cli
description: 'Run `gemini -p "summarize README"` for one answer and exit; pipe context into stdin and use `--output-format json` for scripts.'
last_verified_with: "Gemini CLI 0.72.0."
created_at: 2026-12-02
updated: 2026-12-02
last_verified_at: 2026-12-02
fragments:
  - "gemini -p"
  - "summarize"
  - "git diff |"
  - "package.json"
  - "--output-format"
  - "json"
  - "stream-json"
  - "jq -r"
  - ".response"
  - "stats"
  - "result"
  - "> out.md"
  - "error"
  - "init"
links:
  - title: Gemini CLI cheatsheet
    url: /gemini-cli
  - title: Headless mode
    url: https://geminicli.com/docs/cli/headless/
  - title: CLI reference
    url: https://geminicli.com/docs/cli/cli-reference/
---

## Headless runs
<!-- {: .-snippets} -->

### One-shot prompt
<!-- {: .-snippet} -->

```bash
gemini -p "summarize the failing tests"
```
<!-- {: data-highlight="-p"} -->

**Answers once and exits.** `-p` forces non-interactive mode and prints the final answer. See [headless mode](https://geminicli.com/docs/cli/headless/).

### Pipe in a diff
<!-- {: .-snippet} -->

```bash
git diff | gemini -p "review this diff"
```
<!-- {: data-highlight="git diff"} -->

**Reads stdin with the prompt.** The `-p` prompt is appended to stdin; there is no need to paste the diff. See [headless mode](https://geminicli.com/docs/cli/headless/).

### JSON output
<!-- {: .-snippet} -->

```bash
gemini -p "summarize package.json" \
  --output-format json | jq -r '.response'
```
<!-- {: data-highlight="--output-format json"} -->

**Returns one JSON object.** The result carries `response` and `stats`; use `jq` to read the answer. See [headless mode](https://geminicli.com/docs/cli/headless/).

### Streaming events
<!-- {: .-snippet} -->

```bash
gemini -p "list failing tests" \
  --output-format stream-json
```
<!-- {: data-highlight="stream-json"} -->

**Emits newline-delimited events.** Events include `init`, `message`, `tool_use`, `tool_result`, `error`, and a final `result`. See [headless mode](https://geminicli.com/docs/cli/headless/).

### Save the answer
<!-- {: .-snippet} -->

```bash
gemini -p "summarize README" > out.md
```
<!-- {: data-highlight="> out.md"} -->

**Redirects stdout to a file.** Gemini CLI has no `--output-file` flag; use the shell. See [headless mode](https://geminicli.com/docs/cli/headless/).
