---
title: How to run a command with mise
link_title: Run commands with mise
subtitle: Tools and env per process
logo: { src: /assets/logos/mise.svg, mono: true }
category: Package managers
layout: snippet
parent: /mise
description: 'Run `mise exec -- node -v` for one command with project tools; `mise x` is its alias, `mise run` runs tasks, and `mise shell node@20` needs activation.'
tier: t1
last_verified_with: 'mise 2026.10.17 APIs.'
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
fragments:
  - "mise exec"
  - "mise x"
  - "node@24"
  - "-- node -v"
  - "-c"
  - "mise run"
  - "npm test"
  - "node --version"
  - "python@3.13"
  - "--unset node"
  - "node -v"
  - "--unset"
  - "build"
links:
  - title: mise cheatsheet
    url: ./mise
  - title: mise exec
    url: https://mise.jdx.dev/cli/exec.html
  - title: mise run
    url: https://mise.jdx.dev/cli/run.html
  - title: mise shell
    url: https://mise.jdx.dev/cli/shell.html
---

## Running commands
<!-- {: .-snippets} -->

### Run one command
<!-- {: .-snippet} -->

```bash
mise exec node@24 -- node -v
mise exec -- npm test
```
<!-- {: data-highlight="mise exec"} -->

**Runs with project tools.** `exec` loads `[tools]` and `[env]` into one child process; a request before `--` overrides that tool for this run. See [mise exec](https://mise.jdx.dev/cli/exec.html).

### Use the alias
<!-- {: .-snippet} -->

```bash
mise x -- node --version
mise x node@24 python@3.13 \
  -c "node -v && python -V"
```
<!-- {: data-highlight="mise x"} -->

**Shortens one-off commands.** `x` is the alias for `exec`; `-c` runs a shell string with pipes or `&&`. See [mise exec](https://mise.jdx.dev/cli/exec.html).

### Run tasks and sessions
<!-- {: .-snippet} -->

```bash
mise run build
mise shell node@20 # needs activation
mise shell --unset node
```
<!-- {: data-highlight="mise run; mise shell"} -->

**Runs tasks or shell tools.** `run` executes a named task with dependencies; `shell` needs `mise activate` and lasts until you unset it or close the shell. See [mise run](https://mise.jdx.dev/cli/run.html), [mise shell](https://mise.jdx.dev/cli/shell.html).
