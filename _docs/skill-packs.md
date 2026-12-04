# Skill pack sheets

A skill pack is a library of agent instructions: Superpowers, Matt Pocock skills, and similar packs. Its cheatsheet teaches the workflows the reader runs, not the pack's packaging.

## Put the work first

- **One H3 per workflow the reader performs.** Brainstorm, plan, execute, review, finish, debug, verify, write a skill, diagnose a session.
- **Name the card with the action.** `Brainstorm an idea`, not `The brainstorming skill`.
- **Lead with the invocation.** The first block shows what the reader types, with the harness-specific prefix and the artifact it produces.
- **Keep the reference last.** A trigger table or skill list belongs after the workflows, not before them.

```text
### Brainstorm an idea

/brainstorming <idea>
/superpowers:brainstorming <idea>
# same skill; the harness decides the prefix
```

## What to include

- **Invocation forms** for each harness the pack supports: slash command, native skill tool, or plugin command.
- **Artifacts and gates**: the design doc, plan, ledger, and the condition that ends each stage.
- **Stop conditions**: the failing test first, the three-fix debugging cap, the review severities, the finish menu.
- **Links to the pack's own skills** for detail rather than copying their bodies.
- **Sibling sheets**: the format standard (`/skills`), other packs, and the harness sheet that owns install and configuration.

## What to leave out

- **`SKILL.md` anatomy and frontmatter.** `/skills` owns the format.
- **Install and upgrade matrices.** A one-task snippet owns install; the hub links to it.
- **Skill counts, star counts, and release history.** They date the page without teaching the workflow.
- **Marketing and comparisons inside the hub.** Put a pack comparison in its own snippet, as with `dayjs-vs-moment`.
- **Model advice presented as fact.** Attribute it to the pack's docs or leave it out.

## Shape

- 3–4 H2s, each with 2–5 H3 cards; one workflow per card.
- Code or a table first, then one short paragraph, then a `See:` line.
- Keep the pack's reference table under 20 rows and label it `Find the right skill`.
- Name the sheet after the pack, not the methodology; put the methodology in the subtitle.

## Companion snippets

- Add 3–10 one-task pages for the copyable commands: install, verify, first workflow, helpers, review, comparison.
- Parent every snippet to the hub; keep install and verify separate when search intent differs (`install …` vs `not working`).
- Use the candidate evidence in the PR description, not in the sheet.

## Verify

- Pin the tag or version checked; record it in `last_verified_with`.
- Run every command against that version. If the pack is agent instructions with no CLI, say so instead of claiming a runtime check.
- Re-check paths and invocation names each release; they drift faster than the prose.

See: [Writing guidelines](writing-guidelines.md) · [Snippets](snippets.md) · [Review tiers](tiers.md)
