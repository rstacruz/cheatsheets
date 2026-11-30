---
title: Figures
category: Hidden
intro: |
  When a card earns an illustration, and how to make one that works in both themes.
links:
  - title: Markdown dialect
    url: /_docs/markdown-dialect
  - title: Writing guidelines
    url: /_docs/writing-guidelines
---

## What deserves a figure

A figure earns its place when the relationship is the lesson. If the prose needs a sentence like "which contains which", "which wins", or "what runs where", draw it.

- **Precedence** — settings or config layers where the nearest file wins.
- **Flow** — ordered stages, especially with a branch, fallback, or handoff.
- **Topology** — what runs where: local, remote, containers, worktrees.
- **State** — a before/after of a layout or process.
- **Selection** — fallback and merge rules that are dense inline.

## What doesn't

- A list, table, or code block that already fits on one screen. Restating it adds height, not clarity.
- Decoration: logos, mood art, or screenshots of output the code already shows.
- UI chrome that will date faster than the text.
- A figure that needs a legend. If the labels don't carry it, split the card.
- A figure that repeats the caption. The H3 names the subject; the caption states the takeaway.

## Making one

- Canvas around 420×200; it renders at card width.
- Inline SVG under `public/assets/illustrations/`, referenced with `.-figure`; see [Figures](markdown-dialect.md#figures).
- Put it directly after the H3, before the first list, table, or code block.
- Use semantic tokens (`var(--card)`, `var(--border)`, `var(--foreground)`, `var(--muted-foreground)`, `var(--primary)`), never fixed colours.
- Default to sans (`var(--font-body)`) for labels and UI chrome. Use mono (`var(--font-mono)`) only for terminal output, commands, flags, paths, and identifiers.
- Scope the SVG's `<style>` selectors to a root class so several figures can share a page.
- Write `alt` as the takeaway and `title` as the caption; don't repeat the H3.
- Test both themes. Fixed-dark artwork gets `.-mono`.

## Arrows and alignment

- Start an arrow at its source's centreline and stop its head on the target's border. A gap or an overlapping head reads as a mistake.
- Connect boxes that share a centreline; if they do not, move the box rather than bending the arrow.
- Leave at least 16px between boxes so the shaft is visible. Eight pixels renders as a chevron.
- Route a fallback with one 90° elbow, then land on the target's centreline.
- Centre a label over the segment it names, not over the whole canvas.
- Check at card width: 420 units is roughly 320px in a three-column card.

## Checklist

- Can the card lose its first paragraph and still make sense with the figure?
- Would a table be shorter?
- Does it survive dark mode and a 320px card?
- Does every arrow touch its target, and do connected boxes share a centreline?
