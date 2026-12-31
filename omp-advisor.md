---
title: How to add a second reviewer in omp
link_title: Add an advisor
subtitle: Review notes and priorities
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Run `/advisor on` to pair the session with a second model that reviews each step, then `/advisor status` to check its notes.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
links:
  - title: Advisor
    url: https://omp.sh/docs/advisor
  - title: omp documentation
    url: https://omp.sh/docs
---

## Advisor
<!-- {: .-snippets} -->

### Enable for a session
<!-- {: .-snippet} -->

```text
/advisor on
```

**Adds a second model.** Assign the Advisor role in `/model` if none is set. See [Advisor](https://omp.sh/docs/advisor).

### Check its notes
<!-- {: .-snippet} -->

```text
/advisor status
```

**Shows cost and context.** Notes arrive as `nit`, `concern` or `blocker`. See [Advisor](https://omp.sh/docs/advisor).

### Set priorities
<!-- {: .-snippet} -->

#### WATCHDOG.md

```md
- Watch writes that bypass src/jobs/queue.ts.
- Flag claims of passing tests without a run.
```

**Guides the reviewer.** Only the advisor reads this file, so it costs the main agent no context. See [Advisor](https://omp.sh/docs/advisor).
