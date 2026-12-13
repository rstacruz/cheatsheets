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

A figure earns its place when the picture carries an idea the prose cannot: a surface, a spatial action, or a topology. The reader should get the point before reading the labels.

- **UI as an image** — model the actual window, sidebar, tabs, or panes. The reader recognizes the surface and the action; this is the highest-value figure.
- **Spatial action** — drag a tab to an edge, drop a file, resize a pane. The arrow is a gesture, not "then".
- **Before/after** — one state visibly becomes another.
- **Topology** — what runs where, what contains what, what fans out and what waits.

## UI screenshots and facsimiles

Two ways to show a real surface:

- **Cropped screenshot** — when upstream ships a current, licensed screenshot, crop it to the relevant surface and credit the source and license in the caption (the Jupyter sheet does this).
- **Drawn facsimile** — when upstream screenshots lag UI renames or are unusable, draw the surface as SVG modeled on them, with labels from the current docs (the Herdr and Orca sheets draw theirs). Keep the layout recognizable; drop brand logos, real user data, and third-party icons.

A form or dialog earns a figure when filling it is the task (fields, toggles, tabs a reader must find). A metrics dashboard or a grid of catalog cards rarely does.

## What doesn't

- **A line of nouns.** Boxes joined by arrows that only mean "next" restate a list or table. If the boxes are flags or YAML keys, it is a config schema in a trench coat.
- **A hierarchy list.** A stack of files where "nearest wins" is the only idea is still a list; the caption can carry it.
- **A config schema re-laid out.** If every label is a field name, the figure adds no spatial idea.
- **Decoration.** Logos, mood art, or screenshots of output the code already shows.
- **UI chrome that will age** faster than the text — unless the surface is the lesson (see UI screenshots and facsimiles above).
- **A figure that needs a legend**, or repeats the caption. The H3 names the subject; the caption states the takeaway.

Reference: Orca's split view is the strong case; the config stack, prompt pipeline, and trigger schema in boxes are the weak ones.

## Making one

- Draw the surface first. If the idea is a window, show the window; reach for boxes and arrows only when the relationship is genuinely topological.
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

- Cover the labels. Does the shape still carry the idea?
- Is it a surface, or a line of nouns?
- Would a list or table be shorter?
- Does it survive dark mode and a 320px card?
- Does every arrow touch its target, and do connected boxes share a centreline?
