---
title: How to install one capability from a CLI-Hub matrix
link_title: Install one matrix capability
subtitle: Scoped matrix install
description: 'Run `cli-hub matrix preflight video-creation -c text.transcribe` to check coverage, then install only that capability with `matrix install`.'
logo: { set: icon-park-outline, name: application }
category: Agent skills
layout: snippet
parent: /cli-anything
last_verified_with: "cli-hub 0.4.1."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: cli-hub-meta-skill
    url: https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md
---

## Scoped matrix installs
<!-- {: .-snippets} -->

### Preflight the capability
<!-- {: .-snippet} -->

```bash
cli-hub matrix preflight \
  video-creation -c text.transcribe
```
<!-- {: data-highlight="matrix preflight"} -->

**Checks providers before installing.** Preflight lists which providers are usable and which capabilities have gaps; exit 3 means partial. See [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md).

### Install only what the task needs
<!-- {: .-snippet} -->

```bash
# preview the plan first
cli-hub matrix install \
  video-creation --capability \
  text.transcribe --dry-run
```

```bash
# then install for real
cli-hub matrix install \
  video-creation --capability \
  text.transcribe
```
<!-- {: data-highlight="--capability"} -->

**Scopes the install.** `--dry-run` previews the plan first; `--capability`, `--recipe`, and `--only a,b` avoid bulk-installing a whole matrix for a one-capability task. See [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md).

### Audit or resume the install
<!-- {: .-snippet} -->

```bash
cli-hub matrix doctor video-creation
```
<!-- {: data-highlight="matrix doctor"} -->

```bash
# retry only the failures
cli-hub matrix install \
  video-creation --resume
```
<!-- {: data-highlight="--resume"} -->

**Resumes only failures.** `doctor` audits which member CLIs are present; `--resume` retries just the ones that failed. See [cli-hub-meta-skill](https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-hub-meta-skill/SKILL.md).
