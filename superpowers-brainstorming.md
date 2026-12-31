---
title: How to write a Superpowers design doc
link_title: Superpowers design doc
subtitle: Agree intent before building
logo: { set: icon-park-outline, name: power }
category: Agents
layout: snippet
parent: /superpowers
description: "Run `/superpowers:brainstorming` before building; a project writes `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md` for approval before planning."
last_verified_with: "obra/superpowers 7.0.2."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: Superpowers cheatsheet
    url: ./superpowers
  - title: Brainstorming skill
    url: https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/SKILL.md
---

## Brainstorm
<!-- {: .-snippets} -->

### Start the skill
<!-- {: .-snippet} -->

```text
/superpowers:brainstorming add SSO
```
<!-- {: data-highlight="/superpowers:brainstorming"} -->

**Asks before building.** The skill draws out intent, plays it back for correction, then lays out approaches. See [brainstorming](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/SKILL.md).

### Where it lands
<!-- {: .-snippet} -->

```text
docs/superpowers/specs/2026-12-05-sso-design.md
# goals, non-goals, constraints, approaches
```
<!-- {: data-highlight="docs/superpowers/specs/"} -->

**Commits the design.** Small changes get agreed in chat; projects get a committed doc a builder can plan from. See [design doc rules](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/SKILL.md).

### Visual companion
<!-- {: .-snippet} -->

```bash
bash <skill-dir>/scripts/start-server.sh \
  --project-dir /path/to/project --open
```
<!-- {: data-highlight="start-server.sh"} -->

**Shows screens in a browser.** Run the script by absolute path; `--project-dir` is the project root. The server serves HTML from `screen_dir` and records clicks in `state_dir/events`; add `.superpowers/` to `.gitignore`. See [visual companion](https://github.com/obra/superpowers/blob/v7.0.2/skills/brainstorming/visual-companion.md).
