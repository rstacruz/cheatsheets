---
title: Matt Pocock skills
subtitle: Spec-to-PR agent workflow
logo: { set: icon-park-outline, name: toolkit }
category: Agent skills
tier: t2
created_at: 2026-11-22
updated: 2026-12-05
last_verified_at: 2026-12-05
last_verified_with: mattpocock-skills 1.3.2.
fragments:
  - "/grill-with-docs"
  - "/to-spec"
  - "/to-tickets"
  - "/implement"
  - "/tdd"
  - "/code-review"
  - "/pr"
  - "/triage"
  - "/wayfinder"
  - "/handoff"
  - "GLOSSARY.md"
  - "docs/adr/"
  - ".scratch/"
keywords: [mattpocock, agent skills, grill-me, to-spec, to-tickets, spec-driven development]
intro: |
  [Matt Pocock skills](https://github.com/mattpocock/skills) run a spec-to-PR workflow: grill the plan, write a spec, slice tickets, implement test-first, review, then open the PR.
links:
  - title: GitHub repository
    url: https://github.com/mattpocock/skills
  - title: Agent skills format
    url: /skills
  - title: Grilling sessions
    url: /grill-me
---

## Workflow

### Set up the repo

```text
/setup-matt-pocock-skills
```
<!-- {: data-highlight="/setup-matt-pocock-skills"} -->

#### What it does

1. Explores the repo.
2. Confirms answers one section at a time.
3. Writes the tracker, domain docs, and label mapping under `docs/agents/`.

Only the human can invoke it.

See: [Setup skill](https://www.aihero.dev/skills-setup-matt-pocock-skills)

### Grill the plan

```text
/grill-with-docs add SSO for the admin console
```
<!-- {: data-highlight="/grill-with-docs"} -->

#### What it does

1. Interviews you in rounds until the design frontier is empty.
2. Writes `GLOSSARY.md` terms as they settle, and an ADR only for hard-to-reverse decisions.
3. Hands shared understanding to `/to-spec`.

The next sheet covers how the interview runs.

See: [grill-with-docs](https://www.aihero.dev/skills-grill-with-docs)

[Grill me cheatsheet](./grill-me)
<!-- {: .-crosslink} -->

### Write the spec and tickets

```text
/to-spec add SSO for the admin console
/to-tickets #42
```
<!-- {: data-highlight="/to-spec; /to-tickets"} -->

#### What it does

1. `/to-spec` turns the conversation into a durable spec without a new interview.
2. `/to-tickets` slices it into demoable work with blocking edges.
3. Publishes the tickets as `ready-for-agent`.

See: [to-spec](https://www.aihero.dev/skills-to-spec)

### Implement and open the PR

```text
/implement #43
/code-review main
/pr
```
<!-- {: data-highlight="/implement; /code-review; /pr"} -->

#### What it does

1. `/implement` drives red-green tests for one ticket and commits.
2. `/code-review` checks standards and spec.
3. `/pr` writes the body and before/after evidence.

See: [pr](https://www.aihero.dev/skills-pr)

## Planning

### Spec

- **Problem Statement** The problem from the user's perspective
- **Solution** The solution from the user's perspective
- **User Stories** Numbered "As an actor, I want..." stories
- **Implementation Decisions** Modules, interfaces, constraints, no file paths
- **Testing Decisions** Good-test rule, modules, prior art
- **Out of Scope** Refused work
- **Further Notes** Anything left over
<!-- {: .-term-tiles} -->

See: [to-spec](https://www.aihero.dev/skills-to-spec)

### Tickets

- **Tracer bullet** Narrow path through schema, API, UI and tests
- **Demoable** Verifiable on its own
- **Single context** Sized for one fresh context window
- **Blocking edges** Prerequisites; work the frontier first
- **Wide refactor** Expand, migrate in batches, then contract
<!-- {: .-term-tiles} -->

See: [to-tickets](https://www.aihero.dev/skills-to-tickets)

### Domain docs

#### Glossary

```md
**Invoice**:
A request for payment sent to a customer after delivery.
_Avoid_: Bill, payment request
```
<!-- {: data-highlight="**Invoice**; _Avoid_"} -->

#### ADRs

```md
# Write model

Orders go to Postgres; the read model is projected into Redis.
```

Terms go into `GLOSSARY.md` inline. An ADR needs all three gates: hard to reverse, surprising, a real trade-off.

See: [domain-modeling](https://www.aihero.dev/skills-domain-modeling)

### Tracker

| Tracker | Ticket store |
| --- | --- |
| GitHub | Issues via `gh` |
| GitLab | Issues via `glab` |
| Local markdown | Files under `.scratch/<feature>/issues/NN-slug.md` |
| Other | Freeform workflow described in prose |

See: [Local tracker template](https://github.com/mattpocock/skills/blob/v1.3.2/skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md)

## Building

### Implement

| Command | Use |
| --- | --- |
| `/implement #43` | One ticket, one commit on the current branch |
| `/implement-spec` | Whole spec on an integration branch |
<!-- {: .-headers} -->

See: [implement](https://www.aihero.dev/skills-implement)

### TDD loop

```text
red   -> failing test at an agreed seam
green -> minimum code to pass
```
<!-- {: data-highlight="red; green"} -->

#### Pitfalls

- **One slice at a time** Repeat red-green; refactoring belongs in review
- **Implementation-coupled** Breaks on refactor, not behaviour
- **Tautological** Assertion recomputes the expected value
<!-- {: .-term-tiles} -->

See: [tdd](https://www.aihero.dev/skills-tdd)

### Review and PR

```md
## Summary
<diagram, diff-sketch, or tree>
## Evidence
**Before:** <screenshot or failing run>
**After:** <screenshot or passing run>
## Merge Danger
**Door:** two-way
**Blast Radius:** docs only
```
<!-- {: data-highlight="## Summary; ## Evidence"} -->

See: [code-review](https://www.aihero.dev/skills-code-review)

## Reference

### What setup writes

| File | Contents |
| --- | --- |
| `docs/agents/issue-tracker.md` | GitHub, GitLab, local markdown, or described workflow |
| `docs/agents/domain.md` | Single- or multi-context doc layout |
| `docs/agents/triage-labels.md` | Label mapping, only with `triage` installed |
| `CLAUDE.md` or `AGENTS.md` | `## Agent skills` block pointing at those files |

See: [Setup SKILL.md](https://github.com/mattpocock/skills/blob/v1.3.2/skills/engineering/setup-matt-pocock-skills/SKILL.md)

### Flow

```mermaid
flowchart LR
  accTitle: Matt Pocock skills flow
  accDescr: Spec-to-PR flow, with triage feeding implementation.
  G["`**/grill-with-docs**<br>shared understanding`"]
  S["`**/to-spec**<br>durable spec`"]
  T["`**/to-tickets**<br>demoable slices`"]
  I["`**/implement**<br>one ticket, one commit`"]
  C["`**/code-review**<br>standards and spec`"]
  P["`**/pr**<br>body and evidence`"]
  R["`**/retro**<br>environment changes`"]
  D["`**GLOSSARY.md, ADRs**<br>domain docs`"]
  W["`**/wayfinder**<br>multi-session fog`"]
  Q["`**/triage**<br>incoming issues`"]
  E["`**ready-for-agent**<br>queue`"]
  G --> S --> T --> I --> C --> P --> R
  G --> D
  G --> W
  Q --> E --> I
```

See: [Flow map](https://www.aihero.dev/skills-ask-matt)

### Gates

| Command | End state |
| --- | --- |
| `/grill-with-docs` | frontier empty, user confirms shared understanding |
| `/to-spec` | seam check confirmed, spec published `ready-for-agent` |
| `/to-tickets` | numbered breakdown approved, demoable slices with blocking edges |
| `/implement` | typecheck, single tests, full suite once, review, commit |
| `/code-review` | resolvable point, non-empty diff, Standards and Spec reports |
| `/pr` | body: Summary, before/after Evidence, door, blast radius |

See: [Flow map](https://www.aihero.dev/skills-ask-matt)

### Which command

#### Find the skill

| Command | Situation |
| --- | --- |
| `/ask-matt` | Unsure which skill fits |
| `/grill-me` | Idea is fuzzy, no repo |
| `/grill-with-docs` | Fuzzy, in a repo |
| `/wayfinder` | Fog spans sessions |
| `/to-spec` | Decided, need a durable spec |
<!-- {: .-headers} -->

#### Build the work

| Command | Situation |
| --- | --- |
| `/to-tickets` | Spec ready to slice |
| `/implement` | Decided, ready to code |
| `/implement-spec` | Whole spec, many tickets |
<!-- {: .-headers} -->

See: [Router](https://www.aihero.dev/skills-ask-matt)

### Around the flow

| Command | Role |
| --- | --- |
| `/triage` | Moves incoming issues through state roles to `ready-for-agent` |
| `/handoff` | Portable summary in the OS temp dir |
| `/retro` | Suggests environment changes after a session |

See: [Triage](https://www.aihero.dev/skills-triage)

### Invocation

- **Human only** `/grill-me`, `/grill-with-docs`, `/to-spec`, `/implement`, `/triage`, `/setup-matt-pocock-skills`
- **Model or human, via Skill tool** `grilling`, `tdd`, `code-review`, `pr`
- **Never** A Skill tool call to a user-invoked skill
<!-- {: .-term-tiles} -->

See: [Invocation rules](https://github.com/mattpocock/skills/blob/v1.3.2/.agents/invocation.md)
