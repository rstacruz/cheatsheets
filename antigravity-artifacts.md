---
title: How to review Antigravity artifacts
link_title: Antigravity artifacts
subtitle: Approve plans and diffs
logo: { src: /assets/logos/antigravity.svg }
category: Agent IDEs
layout: snippet
parent: /antigravity
description: 'Press `Ctrl+R` to open Artifact Review, then `y` or `n` to approve or reject a plan; `Shift+A` approves all.'
last_verified_with: "Antigravity App 2.43.1, CLI 1.6.4."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-28
fragments:
  - "Ctrl+R"
  - "/artifact"
  - "/plan"
  - "y"
  - "n"
  - "Shift+A"
  - "Overview"
  - "review panel"
  - "plan"
  - "diff"
  - "recording"
  - "inline comment"
links:
  - title: Antigravity cheatsheet
    url: /antigravity
  - title: Artifacts
    url: https://antigravity.google/docs/artifacts/
---

## Artifacts
<!-- {: .-snippets} -->

### Open the review panel
<!-- {: .-snippet} -->

```text
Ctrl+R
```
<!-- {: data-highlight="Ctrl+R"} -->

**Opens Artifact Review.** Run `/artifact` from the prompt to reach the same panel. See [CLI artifacts](https://antigravity.google/docs/cli/artifacts/).

### Approve or reject
<!-- {: .-snippet} -->

#### Approve

```text
y
```
<!-- {: data-highlight="y"} -->

#### Reject

```text
n
```
<!-- {: data-highlight="n"} -->

**Confirmations gate the next step.** `Shift+A` approves every artifact at once. See [Artifacts](https://antigravity.google/docs/artifacts/).

### Plan before edits
<!-- {: .-snippet} -->

```bash
agy -i "/plan add checkout tests"
```
<!-- {: data-highlight="/plan"} -->

**Produces a reviewable plan.** The agent waits for feedback before it changes files. See [Plan mode](https://antigravity.google/docs/plan/).

### Review in the App
<!-- {: .-snippet} -->

```text
Overview → Artifacts
```
<!-- {: data-highlight="Overview"} -->

**Collects this conversation's artifacts.** The side panel shows plans, diffs, and browser recordings with inline comments. See [Artifacts](https://antigravity.google/docs/artifacts/).
