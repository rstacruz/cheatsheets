---
title: How to set the GitHub Copilot CLI model
link_title: Copilot CLI model
subtitle: Choose and save a model
category: Agents
layout: snippet
parent: /github-copilot-cli
description: 'Use `/model` to pick a model for one session, `/model --global` to save a default, or `copilot -p "prompt" --model NAME` to pin one in scripts.'
last_verified_with: "GitHub Copilot CLI 1.0.120."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "/model"
  - "/models"
  - "/model auto"
  - "--session"
  - "--global"
  - "--repo"
  - "reasoning effort"
  - "-p"
  - "--model"
  - "COPILOT_MODEL"
  - "claude-haiku-4.5"
  - "gpt-5.3-codex"
links:
  - title: Copilot CLI cheatsheet
    url: /github-copilot-cli
  - title: CLI command reference
    url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference
  - title: Programmatic reference
    url: https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference
---

## Choose a model
<!-- {: .-snippets} -->

### Pick one interactively
<!-- {: .-snippet} -->

```text
/model
```
<!-- {: data-highlight="/model"} -->

**Opens the model picker.** `/models` lists available models, `/model auto` lets Copilot choose, and the picker sets reasoning effort. See [command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).

### Change one session
<!-- {: .-snippet} -->

```text
/model --session
```
<!-- {: data-highlight="--session"} -->

**Limits the change.** This is the default scope; saved settings stay untouched. See [command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).

### Save a default
<!-- {: .-snippet} -->

```text
/model --global
/model --repo
```
<!-- {: data-highlight="--global; --repo"} -->

**Persists the choice.** `--global` writes user settings; `--repo` pins a repository default. See [command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).

### Pin one in a script
<!-- {: .-snippet} -->

```bash
copilot -p "explain @src/app.js" \
  --model claude-haiku-4.5
```
<!-- {: data-highlight="--model"} -->

**Pins a single run.** `--model` overrides `COPILOT_MODEL` and saved defaults. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#choosing-a-model).

### Set an environment variable
<!-- {: .-snippet} -->

```bash
export COPILOT_MODEL=gpt-5.3-codex
```
<!-- {: data-highlight="COPILOT_MODEL"} -->

**Sets a shell-wide model.** Useful for CI jobs that run several prompts. See [programmatic reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-programmatic-reference#environment-variables).
