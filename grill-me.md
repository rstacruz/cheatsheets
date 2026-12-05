---
title: Grill me
subtitle: Relentless design interview
logo: { set: icon-park-outline, name: people-speak }
category: Agent skills
tier: t2
created_at: 2026-11-22
updated: 2026-12-05
last_verified_at: 2026-12-05
last_verified_with: mattpocock-skills 1.3.2
fragments:
  - "/grill-me"
  - "grill-with-docs"
  - "design tree"
  - "frontier"
  - "rounds"
  - "Q1"
  - "recommendation"
  - "facts"
  - "decisions"
  - "understanding"
  - "I don't know"
  - "prototype"
  - "plan mode off"
  - "one at a time"
  - "GLOSSARY.md"
  - "docs/adr/"
  - "ungrillable"
  - "dumb zone"
keywords: [grill-me, grilling, design tree, frontier, requirements interview, plan review]
intro: |
  `/grill-me` interviews you about a loose idea in rounds until every branch of the design tree is settled. No repo or files are needed.
links:
  - title: Grilling docs
    url: https://www.aihero.dev/skills-grilling
  - title: SKILL.md
    url: https://github.com/mattpocock/skills/blob/v1.3.2/skills/productivity/grilling/SKILL.md
  - title: Agent skills format
    url: /skills
  - title: Matt Pocock skills
    url: /mattpocock-skills
---

## Start

### Pick a front door

```text
Grill me on the RSS feed design.
```
<!-- {: data-highlight="Grill me"} -->

#### What it does

1. `/grill-me` interviews a loose idea with no repo.
2. `/grill-with-docs` runs the same interview in a repo and writes the paper trail.
3. `/wayfinder` handles fog spanning sessions; `/prototype` answers a question you must see or feel.

Both front doors run the same interview. `/grilling` is the bare primitive underneath.

See: [Front doors](https://www.aihero.dev/skills-grilling)

### The round

```text
❓ **Q1** - **<question title>**: <question body>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body>

➡️ <your recommended answer>
```
<!-- {: data-highlight="➡️"} -->

The whole frontier arrives at once. Each question is numbered, titled, and followed by a recommendation on its own `➡️` line. Word questions so "yes" accepts the recommendation.

See: [grilling SKILL.md](https://github.com/mattpocock/skills/blob/v1.3.2/skills/productivity/grilling/SKILL.md)

### A worked round

```text
❓ **Q1** - **Identity provider**: Okta, or Google Workspace?
➡️ Google Workspace: staff already have accounts.

You: 1 yes

---

❓ **Q2** - **Existing passwords**: keep local login during rollout?
➡️ Keep it for one release, then remove it.

You: 2 keep it for one release
```
<!-- {: data-highlight="You:"} -->

The next round contains only questions those two answers unblocked. Later rounds build on earlier ones instead of restating them.

See: [grill-me docs](https://www.aihero.dev/skills-grill-me)

### Ask one question at a time

```text
# add to your global CLAUDE.md
When grilling, ask one question at a time.
```
<!-- {: data-highlight="ask one question at a time"} -->

The round-based default is a supported setting, not the only mode. Readers who prefer a slower cadence use this opt-out.

See: [One question at a time](https://www.aihero.dev/skills-grilling)

### Keep plan mode off

- **Plan mode on** The agent hurries to produce a plan
- **Plan mode off** Rounds continue until the frontier is empty
<!-- {: .-term-tiles} -->

The session ends when every branch is visited. The agent then asks you to confirm shared understanding before it acts; it does not start building on its own.

See: [Start a fresh conversation](https://www.aihero.dev/skills-grill-me)

## Run a session

### Answer a round

```text
1 yes
```
<!-- {: data-highlight="1 yes"} -->

#### What it does

1. `1 yes` accepts the recommendation for Q1.
2. `1 no` rejects it.
3. `2 the second option` picks a listed alternative.
4. "answer the recommendation" works when the recommendation argues against its own question.

Add a reason when it changes what the agent asks next.

See: [The round](https://www.aihero.dev/skills-grilling)

### Steer the session

```text
Push back on the retention question.
```
<!-- {: data-highlight="Push back"} -->

#### What it does

- **Push back on a vague question** Scope belongs to you.
- **Say "I don't know"** A real answer; often a prototype signal.
- **Count rounds, not questions** Forty-six questions over four rounds is ordinary.
- **Around 200 questions** Scope signal, not a cap: split the work.
- **No question cap** A cap is out of scope on purpose.

Long sessions drift into the dumb zone, where questions get worse. Ask it to wrap up, or accept the plan where it stands.

See: [Long sessions and passivity](https://www.aihero.dev/skills-grill-me)

### Avoid passive answers

```text
Agreed, agreed, agreed.
```

#### What it does

1. Push back or ask for more detail.
2. Say so when scope drifts in the round.
3. Treat no disagreement as a sign the session was not needed.

The quality of your answers decides the result. A long interview is not evidence that you decided anything.

See: [A conversation, not an interview](https://www.aihero.dev/skills-grill-me)

### Spot an ungrillable question

```text
How should the feed settings feel?
```
<!-- {: data-highlight="How should the feed settings feel?"} -->

#### What it does

1. Stop asking and build a throwaway.
2. Use `/prototype`, look at it, then answer in one line.

Talking cannot settle a question that needs something to react to. Building the throwaway is faster than rephrasing the same question.

See: [Grillable and ungrillable](https://www.aihero.dev/skills-grill-me)

## Paper trail

### What lands where

| Resolved | Lands in |
| --- | --- |
| A project term | `GLOSSARY.md`, inline, the moment it resolves |
| Hard to reverse, surprising, a real trade-off | An ADR under `docs/adr/NNNN-slug.md` |
| Everything else | The conversation, and nowhere else |

Only `grill-with-docs` writes these files. `/grill-me` leaves no workspace behind, so feed its conversation straight to `/to-spec` if you want a durable record.

See: [The paper trail](https://www.aihero.dev/skills-grill-with-docs)

### Glossary shape

#### GLOSSARY.md

```md
**Order**:
A request for goods from a customer.
_Avoid_: Purchase, transaction
```

One or two sentences define what a term *is*. Keep project-specific terms only; implementation detail and specs do not belong in the glossary.

See: [GLOSSARY-FORMAT.md](https://github.com/mattpocock/skills/blob/v1.3.2/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md)

### ADR shape

#### docs/adr/NNNN-slug.md

```md
# Short title of the decision

Context, decision, and reason in one to three sentences.
```
<!-- {: data-highlight="Context, decision, and reason"} -->

Files are numbered `docs/adr/NNNN-slug.md`. All three gates must pass, so most sessions produce none; a sharper glossary with zero ADRs is normal.

See: [ADR-FORMAT.md](https://github.com/mattpocock/skills/blob/v1.3.2/skills/engineering/domain-modeling/ADR-FORMAT.md)

## Reference

### What it does

- **Input** A loose idea, not a plan
- **Output** Decisions you can commit to
- **Constraint** No repo; nothing written to disk
<!-- {: .-term-tiles} -->

`/grill-me` runs the `grilling` primitive under another name. You type `/grill-me`; the agent never invokes it on its own. The session is stateless, so the result stays in the conversation.

See: [grill-me docs](https://www.aihero.dev/skills-grill-me)

[Agent skills cheatsheet](./skills)
<!-- {: .-crosslink} -->

### Tree and frontier

```text
storage
├── where: Postgres or SQLite?
│   └── migrations: which tool?
└── retention: how long?
    └── delete: hard or soft?
```

A decision branches into the decisions hanging off it. The frontier is every branch whose prerequisites are settled; a round asks all of it. Questions depending on another open question wait for a later round.

See: [Tree, frontier, rounds](https://www.aihero.dev/skills-grilling)

### Facts vs decisions

| Concern | Owner | Move |
| --- | --- | --- |
| **Fact** | Agent | Dispatch a sub-agent with fresh context |
| **Decision** | You | Put it to you, then wait |
| **Async mode** | Nobody | No consolidated memo in your absence |

<!-- {.-headers} -->

A running exploration is an unsettled prerequisite. Only the questions downstream of it wait; the rest of the frontier still gets asked. An agent answering its own decisions has broken the skill.

See: [Facts vs decisions](https://www.aihero.dev/skills-grilling)

### Dependencies

| Skill | Needs |
| --- | --- |
| `/grill-me` | `grilling` |
| `/grill-with-docs` | `grilling` and `domain-modeling` |

A one-line wrapper delegates with a Skill tool call. Selective installs miss the primitives; ask the agent which skills it loaded if the round has no recommendations.

See: [Invocation rules](https://github.com/mattpocock/skills/blob/v1.3.2/.agents/invocation.md)

[Matt Pocock skills cheatsheet](./mattpocock-skills)
<!-- {: .-crosslink} -->
