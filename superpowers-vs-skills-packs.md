---
title: How to choose between Superpowers and Matt Pocock skills
link_title: Superpowers vs Matt Pocock skills
subtitle: Compare two skill packs
logo: { set: icon-park-outline, name: power }
category: Agents
layout: snippet
parent: /superpowers
description: "Choose Superpowers for plugin-installed, model-invoked work with an SDD ledger; choose Matt Pocock skills for user-invoked spec-to-tickets work with ADRs."
last_verified_with: "obra/superpowers 7.0.2., mattpocock-skills 1.3.2."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
links:
  - title: Superpowers cheatsheet
    url: ./superpowers
  - title: Matt Pocock skills cheatsheet
    url: ./mattpocock-skills
---

## Compare
<!-- {: .-snippets} -->

### Compare the shape
<!-- {: .-snippet} -->

```text
Superpowers: plugin, model-invoked
Matt Pocock: user-invoked, tickets
```
<!-- {: data-highlight="Superpowers; Matt Pocock"} -->

**Compares invocation.** Superpowers skills fire from their descriptions; the other pack's engineering commands are invoked by the user. See [Superpowers](https://github.com/obra/superpowers) and [Matt Pocock skills](https://github.com/mattpocock/skills).

### Compare artifacts
<!-- {: .-snippet} -->

```text
docs/superpowers/specs/ → .superpowers/sdd/
GLOSSARY.md → docs/adr/
```
<!-- {: data-highlight=".superpowers/sdd/; docs/adr/"} -->

**Tracks work differently.** Superpowers keeps one ledger per plan; the other pack slices a spec into tracker tickets and records domain terms and ADRs. See [writing-plans](https://github.com/obra/superpowers/blob/v7.0.2/skills/writing-plans/SKILL.md) and [to-tickets](https://www.aihero.dev/skills-to-tickets).

### Read both references
<!-- {: .-snippet} -->

```text
/superpowers
/mattpocock-skills
```
<!-- {: data-highlight="/superpowers; /mattpocock-skills"} -->

**Uses both cheatsheets.** Each sheet owns its install and pipeline details; this page only names the seam. See [Superpowers cheatsheet](/superpowers) and [Matt Pocock skills cheatsheet](/mattpocock-skills).
