---
title: How to run omp once from the shell
link_title: Run omp once
subtitle: One-shot answers and piped input
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Run `omp -p "Summarize the last commit"` to answer once and exit; piping text into omp also selects print mode.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
links:
  - title: Headless & CI
    url: https://omp.sh/docs/headless
  - title: CLI reference
    url: https://omp.sh/docs/cli
---

## Print mode
<!-- {: .-snippets} -->

### Run a one-shot prompt
<!-- {: .-snippet} -->

```bash
omp -p "Summarize the last commit"
```

**Answers once and exits.** Print mode skips the interactive UI. See [Headless & CI](https://omp.sh/docs/headless).

### Pipe a diff
<!-- {: .-snippet} -->

```bash
git diff | omp -p "review this"
```

**Reviews piped input.** Piped text becomes prompt text and selects print mode. See [CLI reference](https://omp.sh/docs/cli).

### Emit JSON
<!-- {: .-snippet} -->

```bash
omp -p --mode json "list failing tests"
```

**Returns structured output.** Use `--mode text` for the default plain text. See [CLI reference](https://omp.sh/docs/cli).
