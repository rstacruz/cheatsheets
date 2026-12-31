---
title: How to resume an omp session
link_title: Resume an omp session
subtitle: Continue or pick a session
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Run `omp -c` to continue the latest session in this directory, or `omp -r` to pick one from the saved sessions.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
links:
  - title: Sessions
    url: https://omp.sh/docs/sessions
  - title: CLI reference
    url: https://omp.sh/docs/cli
---

## Resume
<!-- {: .-snippets} -->

### Continue the latest session
<!-- {: .-snippet} -->

```bash
omp -c
```

**Continues the latest session.** `-c` favors this terminal's last session in the current directory. See [Sessions](https://omp.sh/docs/sessions).

### Pick a session
<!-- {: .-snippet} -->

```bash
omp -r
```

**Opens the resume picker.** Press `Tab` to search sessions from all projects. See [Sessions](https://omp.sh/docs/sessions).

### Resume by ID
<!-- {: .-snippet} -->

```bash
omp -r 1a2b
```

**Resumes a specific session.** A short unique ID prefix works. See [Sessions](https://omp.sh/docs/sessions).

### Recover after a crash
<!-- {: .-snippet} -->

```bash
omp --restore ./session.jsonl
```

**Picks up unfinished work.** The interrupted turn and its subagents resume too. See [Sessions](https://omp.sh/docs/sessions).
