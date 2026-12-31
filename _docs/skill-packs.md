# Skill pack sheets

## Rules

Each rule has a stable slug that reviewers and the sheet skill link to. Rules describe sheets for agent skill packs: Superpowers, Matt Pocock skills, and similar packs. General authoring guidance is in [writing guidelines](writing-guidelines.md).

### skill-packs/workflow-first

Teach the workflows the reader runs, not the pack's packaging. Give each workflow its own H3, and lead the sheet with those cards.

```md
## Workflows

### Brainstorm an idea
### Plan the work
### Execute the plan
```

### skill-packs/action-titles

Name the card with the action, not the skill. A reader scans for what they are trying to do.

```md
### Brainstorm an idea
```

Avoid:

```md
### The brainstorming skill
```

### skill-packs/practical-examples

Every workflow card carries a concrete example: a command with a real target, a real filename, or a real payload. Placeholders such as `<idea>` belong only in syntax references, never in the only example.

````md
### Brainstorm an idea

```text
superpowers:brainstorming add an RSS feed
```
````

Avoid a card whose only example is:

```md
/brainstorming <idea>
```

### skill-packs/single-invocation

🤖 Check: `skill-packs/single-invocation`.

Show one invocation form per workflow card. Put alternate harness forms in the `Invocation forms` reference table, not beside the example.

```md
### Brainstorm an idea

superpowers:brainstorming add an RSS feed
```

### skill-packs/prompt-card

Start each workflow card with the prompt the user types, then an H4 `What it does`, then the actions the agent takes.

````md
### Review the branch

```text
Review the RSS feed branch before merging.
```

#### What it does

1. Computes the base and head SHAs.
2. Fills the reviewer brief.
3. Reports findings by severity.
````

### skill-packs/invocation-first

The first block shows what the reader types, with the harness-specific prefix and the artifact it produces. Put the explanation after the block.

````md
### Brainstorm an idea

```text
/superpowers:brainstorming add an RSS feed
```
````

### skill-packs/reference-last

Trigger tables, skill lists, frontmatter fields, and setup artifacts are reference material. Put them after the workflow cards, in their own `Reference` section.

```md
## Reference

### Find the right skill
### Invocation forms
```

### skill-packs/omit-packaging

Leave out `SKILL.md` anatomy, install matrices, skill counts, star counts, release history, and marketing. `/skills` owns the format; an install snippet owns installation; a comparison snippet owns pack comparisons.

```md
### Install

Use the [install snippet](./superpowers-install) instead of a harness matrix here.
```

### skill-packs/artifacts-and-gates

Name the artifact each stage produces and the condition that ends it. Keep the path and the gate in the card, not only in the skill body.

```md
Projects write `docs/superpowers/specs/2026-12-05-rss-feed-design.md`; no build starts before approval.
```

### skill-packs/stop-conditions

State the stopping rules readers must remember: failing test first, three failed fixes then question the architecture, Critical and Important findings block progress, discard needs explicit confirmation.

```md
After three failed fixes, question the architecture instead of trying a fourth.
```

### skill-packs/companion-snippets

Add 3–10 one-task snippets for the copyable commands: install, verify, first workflow, helpers, review, comparison. Parent every snippet to the hub, and keep install and verify separate when search intent differs.

```md
| Slug | Task |
| --- | --- |
| `superpowers-install` | Install the pack |
| `superpowers-verify-install` | Check it fires |
```

### skill-packs/verify

Pin the tag or version checked in `last_verified_with`. Run every command against that version; if the pack is agent instructions with no CLI, say so instead of claiming a runtime check.

```yaml
last_verified_with: "obra/superpowers 7.0.2."
```

## Checks

`skill-packs/single-invocation` is automated; the rest are prose rules. Run the sheet checks after editing:

```bash
pnpm vitest run src/lib/sheetValidation
```

See: [Writing guidelines](writing-guidelines.md) · [Snippets](snippets.md) · [Review tiers](tiers.md)
