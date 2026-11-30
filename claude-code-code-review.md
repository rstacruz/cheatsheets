---
title: How to run a Claude Code code review
link_title: Claude Code code review
subtitle: Review diffs, branches, and PRs
logo: { src: /assets/logos/claude.svg }
category: Agents
layout: snippet
parent: /claude-code
description: "Review a diff with `git diff | claude -p`, run `/code-review --fix` for a branch, PR, range, or path, or request a GitHub review with `@claude review`."
last_verified_with: "Claude Code 2.1.330."
created_at: 2026-12-01
updated: 2026-12-01
last_verified_at: 2026-12-01
tier: t1
fragments:
  - "git diff |"
  - "claude -p"
  - "review this diff"
  - "/code-review"
  - "/review"
  - "--fix"
  - "--comment"
  - "1234"
  - "main...feature"
  - "src/auth"
  - "@claude review"
  - "review always"
  - "review stop"
  - "CLAUDE.md"
  - "REVIEW.md"
links:
  - title: Claude Code cheatsheet
    url: /claude-code
  - title: Review locally with /code-review
    url: https://code.claude.com/docs/en/code-review-local
  - title: PR reviews
    url: https://code.claude.com/docs/en/code-review-pull-requests
---

## Review code
<!-- {: .-snippets} -->

### From the shell
<!-- {: .-snippet} -->

```bash
git diff | claude -p "review this diff for bugs"
```
<!-- {: data-highlight="claude -p"} -->

**Reviews a diff from stdin.** `-p` prints the findings and exits. See [headless mode](https://code.claude.com/docs/en/headless).

### In a session
<!-- {: .-snippet} -->

```text
/code-review --fix main...feature
```
<!-- {: data-highlight="/code-review"} -->

**Reviews a chosen target.** No target covers the current branch; `/code-review 1234` (PR), `/code-review main...feature` (range), and `/code-review src/auth` (path) target other work. `/review` is an alias; `--comment` posts findings. It reads `CLAUDE.md`, not `REVIEW.md`. See [Review locally](https://code.claude.com/docs/en/code-review-local).

### On GitHub
<!-- {: .-snippet} -->

```text
@claude review
```
<!-- {: data-highlight="@claude review"} -->

**Requests a GitHub review.** Post as a one-line top-level comment on an open PR you can write to. `@claude review always` subscribes later pushes; `@claude review stop` ends it. Drafts and fork PRs skip automatic review. See [PR reviews](https://code.claude.com/docs/en/code-review-pull-requests).
