---
title: How to request a Superpowers code review
link_title: Superpowers code review
subtitle: Dispatch a reviewer brief
logo: { set: icon-park-outline, name: power }
category: Agents
layout: snippet
parent: /superpowers
description: "Capture `BASE_SHA` and `HEAD_SHA` with `git rev-parse`, fill the Superpowers reviewer brief, then fix Critical and Important findings before proceeding."
last_verified_with: "obra/superpowers 7.0.2."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: Superpowers cheatsheet
    url: ./superpowers
  - title: Requesting code review
    url: https://github.com/obra/superpowers/blob/v7.0.2/skills/requesting-code-review/SKILL.md
---

## Review
<!-- {: .-snippets} -->

### Capture SHAs
<!-- {: .-snippet} -->

```bash
BASE_SHA=$(git rev-parse HEAD~1)
HEAD_SHA=$(git rev-parse HEAD)
```
<!-- {: data-highlight="BASE_SHA; HEAD_SHA"} -->

**Bounds the diff.** Use `git merge-base origin/main HEAD` for `BASE_SHA` when the branch has several commits. See [requesting-code-review](https://github.com/obra/superpowers/blob/v7.0.2/skills/requesting-code-review/SKILL.md).

### Fill the brief
<!-- {: .-snippet} -->

```text
{DESCRIPTION}
{PLAN_OR_REQUIREMENTS}
{BASE_SHA} {HEAD_SHA}
```
<!-- {: data-highlight="{PLAN_OR_REQUIREMENTS}"} -->

**Gives the reviewer context.** Dispatch a reviewer subagent with the `code-reviewer.md` template filled in. See [reviewer template](https://github.com/obra/superpowers/blob/v7.0.2/skills/requesting-code-review/code-reviewer.md).

### Triage findings
<!-- {: .-snippet} -->

```text
Critical → fix immediately
Important → fix before proceeding
Minor → note for later
```
<!-- {: data-highlight="Critical; Important; Minor"} -->

**Push back with reasoning.** Verify a finding against the code before implementing it. See [receiving-code-review](https://github.com/obra/superpowers/blob/v7.0.2/skills/receiving-code-review/SKILL.md).
