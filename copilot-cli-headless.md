---
title: How to run GitHub Copilot CLI headless
link_title: Copilot CLI headless runs
subtitle: Run Copilot from scripts
category: Agents
layout: snippet
parent: /github-copilot-cli
description: 'Run `copilot -p "prompt"` for a one-shot answer, `copilot -p "prompt" -s` for clean output, and `--output-format json` for scripts.'
last_verified_with: "GitHub Copilot CLI 1.0.120."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "copilot -p"
  - "-s"
  - "--output-format"
  - "json"
  - "echo"
  - "name this branch"
  - "--allow-tool"
  - "lint errors"
  - "failing tests"
  - "--no-ask-user"
  - "--trust-folder"
  - "shell(npm:*)"
links:
  - title: Copilot CLI cheatsheet
    url: /github-copilot-cli
  - title: Run Copilot CLI programmatically
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically
  - title: Programmatic reference
    url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference
---

## Headless runs
<!-- {: .-snippets} -->

### One-shot prompt
<!-- {: .-snippet} -->

```bash
copilot -p "summarize the failing tests"
```
<!-- {: data-highlight="-p"} -->

**Runs one prompt and exits.** The CLI prints the answer and a resume hint. See [programmatic guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically).

### Read from stdin
<!-- {: .-snippet} -->

```bash
echo "explain this repo" | copilot
```
<!-- {: data-highlight="copilot"} -->

**Pipes a prompt in.** Piped input is ignored when `-p` is supplied. See [programmatic guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically).

### Quiet output
<!-- {: .-snippet} -->

```bash
copilot -p "name this branch" -s
```
<!-- {: data-highlight="-s"} -->

**Prints only the answer.** `-s` hides stats and decoration for scripts. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference).

### JSON output
<!-- {: .-snippet} -->

```bash
copilot -p "list failing tests" \
  --output-format json
```
<!-- {: data-highlight="--output-format json"} -->

**Emits JSON lines.** One JSON object per line; parse the final record for the result. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#command-line-options).

### Allow tools
<!-- {: .-snippet} -->

```bash
copilot -p "fix the lint errors" \
  --allow-tool='shell(npm:*), write'
```
<!-- {: data-highlight="--allow-tool"} -->

**Grants named tools.** `--assisted-approval` reviews eligible requests instead. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#using-assisted-permissions).

### Skip clarifying questions
<!-- {: .-snippet} -->

```bash
copilot -p "fix the failing tests" \
  --no-ask-user
```
<!-- {: data-highlight="--no-ask-user"} -->

**Runs unattended.** `--trust-folder` allows project hooks and workspace MCP servers in a reviewed checkout. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#command-line-options).
