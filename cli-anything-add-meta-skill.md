---
title: How to add the CLI-Hub meta-skill to your agent
link_title: Add the CLI-Hub meta-skill
subtitle: Agent skill for CLI discovery
description: 'Run `npx skills add HKUDS/CLI-Anything --skill cli-hub-meta-skill -g -y` to give your agent the CLI-Hub meta-skill for autonomous CLI discovery.'
logo: { set: icon-park-outline, name: application }
category: Agent skills
layout: snippet
parent: /cli-anything
last_verified_with: "cli-anything-hub 0.4.1."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: cli-hub-meta-skill
    url: https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md
---

## Adding the meta-skill
<!-- {: .-snippets} -->

### Add it for every project
<!-- {: .-snippet} -->

```bash
npx skills add HKUDS/CLI-Anything \
  --skill cli-hub-meta-skill -g -y
```
<!-- {: data-highlight="npx skills add"} -->

**Installs globally (`-g`).** Drop `-g` for a project-local skill. Works with Claude Code, Codex, OpenClaw, and other SKILL-compatible agents. See [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md).

### Prompt your agent to use it
<!-- {: .-snippet} -->

```text
Find appropriate CLI software in CLI-Hub
and complete the task: …
```

**Agent finds and installs it.** The meta-skill teaches it to search, preflight matrices, and scope installs to the capability the task needs. See [CLI-Anything](https://github.com/HKUDS/CLI-Anything#phase-15-empower-your-agents--install-in-one-command).
