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
  - "@src/app.js"
  - "--allow-tool"
  - "--allow-all"
  - "failing tests"
  - "--continue"
  - "--resume"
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

**Runs one prompt and exits.** The CLI prints the answer and a resume hint. See [programmatic guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically).

### Read from stdin
<!-- {: .-snippet} -->

```bash
echo "explain this repo" | copilot
```

**Pipes a prompt in.** Piped input is ignored when `-p` is supplied. See [programmatic guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/automate-copilot-cli/run-cli-programmatically).

### Quiet output
<!-- {: .-snippet} -->

```bash
copilot -p "name this branch" -s
```

**Prints only the answer.** `-s` hides stats and decoration for scripts. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference).

### JSON output
<!-- {: .-snippet} -->

```bash
copilot -p "list failing tests" \
  --output-format json
```

**Emits JSON lines.** One JSON object per line; parse the final record for the result. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#command-line-options).

### Allow tools
<!-- {: .-snippet} -->

```bash
copilot -p "fix the lint errors" \
  --allow-tool='shell(npm:*), write'
```

**Grants named tools.** `--assisted-approval` reviews eligible requests instead. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#using-assisted-permissions).

### Resume a run
<!-- {: .-snippet} -->

```bash
copilot --continue
```

**Reopens the last session.** Use `--resume` to pick a session by ID or name. See [CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
