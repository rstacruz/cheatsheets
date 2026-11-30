---
title: How to review an AI diff in Orca
link_title: Review an AI diff
subtitle: Annotate and send notes
description: Open the worktree diff, press `c` to annotate a line, then use Send to agent to return all notes in one revision pass.
logo: { src: /assets/logos/orca.svg, mono: true }
category: Agent IDEs
layout: snippet
parent: /orca
last_verified_at: 2026-11-29
last_verified_with: "Orca 1.4.282."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Diff viewer
    url: https://orca.dev/docs/review/diff-viewer
  - title: Annotate AI Diff
    url: https://orca.dev/docs/review/annotate-ai-diff
  - title: Orca cheatsheet
    url: /orca
---

## Review the change
<!-- {: .-snippets} -->

### Open edits and diffs
<!-- {: .-snippet} -->

```sh
orca file open-changed --mode both
```
<!-- {: data-highlight="--mode both"} -->

**Opens edits and diffs.** `both` shows the editor and diff for every changed file in the active worktree. See [file commands](https://orca.dev/docs/cli/reference#files).

### Pin notes to lines
<!-- {: .-snippet} -->

```text
c       comment on the line
s       stage the hunk
j / k   next / previous file
```
<!-- {: data-highlight="c"} -->

**Pins notes to lines.** Click the gutter **+** or press `c`, drag for a range, then write Markdown and press Enter. See [Annotate AI Diff](https://orca.dev/docs/review/annotate-ai-diff).

### Check the branch range
<!-- {: .-snippet} -->

```sh
git diff origin/main...HEAD
```
<!-- {: data-highlight="origin/main...HEAD"} -->

**Checks the branch range.** Orca's diff defaults to the worktree's start-from ref; this command compares the branch with main. After reviewing, **Send to agent** batches unresolved comments into one prompt. See [send the batch](https://orca.dev/docs/review/annotate-ai-diff#send-the-batch).
