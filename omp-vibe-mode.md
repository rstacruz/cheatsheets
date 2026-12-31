---
title: How to direct parallel workers in omp
link_title: Direct parallel workers
subtitle: Vibe mode and worker briefs
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Type `/vibe` to turn your session into a director; give each worker its own files, then run `/vibe` again to stop them.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
links:
  - title: Vibe mode
    url: https://omp.sh/docs/vibe
  - title: omp documentation
    url: https://omp.sh/docs
---

## Vibe mode
<!-- {: .-snippets} -->

### Start vibe mode
<!-- {: .-snippet} -->

```text
/vibe
```

**Turns into a director.** The main session assigns work to `fast` and `good` workers. See [Vibe mode](https://omp.sh/docs/vibe).

### Give a workstream
<!-- {: .-snippet} -->

```text
Fast worker: own src/parser, run its tests.
```

**Splits ownership.** Workers share the working tree, so give each one separate files. See [Vibe mode](https://omp.sh/docs/vibe).

### Stop workers
<!-- {: .-snippet} -->

```text
/vibe
```

**Ends every worker.** Running `/vibe` again kills remaining workers and restores your tools. See [Vibe mode](https://omp.sh/docs/vibe).
