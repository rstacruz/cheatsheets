---
title: How to plan changes before editing in omp
link_title: Plan changes in omp
subtitle: Plan before editing
logo: { src: /assets/logos/oh-my-pi-v2.svg }
category: Agents
layout: snippet
parent: /oh-my-pi
description: 'Type `/plan` in omp to plan before edits, or launch with `omp --plan-yolo` to approve the first plan automatically.'
created_at: 2026-12-07
updated: 2026-12-07
last_verified_at: 2027-01-01
last_verified_with: "omp 19.8.14."
links:
  - title: Plan mode
    url: https://omp.sh/docs/plan
  - title: CLI reference
    url: https://omp.sh/docs/cli
---

## Plan mode
<!-- {: .-snippets} -->

### Toggle plan mode
<!-- {: .-snippet} -->

```text
/plan
```

**Plans before editing.** omp waits for approval before changing files. See [Plan mode](https://omp.sh/docs/plan).

### Set the plan model
<!-- {: .-snippet} -->

```bash
omp --plan opus
```

**Sets the planning model.** The `plan` role handles architectural planning. See [Models & roles](https://omp.sh/docs/roles).

### Auto-approve the first plan
<!-- {: .-snippet} -->

```bash
omp --plan-yolo
```

**Approves the first plan.** omp then switches to the implementation model. See [CLI reference](https://omp.sh/docs/cli).
