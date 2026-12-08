---
title: Visual narrative sheets
category: Hidden
intro: |
  A sheet style where cards read in sequence and figures carry the explanation. This playbook covers card order, figure types, and prose budgets.
links:
  - title: Figures
    url: /_docs/figures
  - title: Writing guidelines
    url: /_docs/writing-guidelines
  - title: Rules
    url: /_docs/rules
---

## What it is

A visual narrative sheet reads like a short deck: each card teaches one idea, and a figure does the explaining that prose would otherwise need a paragraph for. The cards still form a reference — headings are scan targets, and code is copyable — but the first read is a guided sequence, not an alphabetical dump.

The rhythm is consistent:

1. A figure opens the idea.
2. One short code block gives the action.
3. One sentence closes the loop.

Use it when the reader is learning a mental model, not only looking up a flag.

### Still a cheatsheet

- Keep commands and outputs exact; this is not a tutorial with filler.
- Keep every card independently useful to a reader who jumps straight to it.
- Keep the reference layer: headings, `See:` links, and a commands table where it helps.
- Do not hide the answer in the story. The first code block on a card must be the thing to copy.

### The reader's question

Each card should answer one question the reader actually has:

- What is this thing?
- What does this line mean?
- What happens when I run this?
- What changes in the state?

If a card answers two questions, split it. If it answers none, cut it.

## When to use it

### Good fit

- A language or proof assistant where state changes: goals, contexts, buffers, build output.
- Syntax whose parts are harder to name than to draw.
- A tool whose mental model is the hard part, not the command list.
- An onboarding sheet where the first ten minutes matter more than every option.

### Poor fit

- Reference-only sheets: status codes, flag tables, API lists.
- Topics with no visual idea; a figure would be decoration.
- Install-only pages; one command and a link is enough.
- Content a table or list already explains in fewer lines.

The style adds length. If the sheet does not need a sequence, use a normal sheet.

## Card order

### Open with the smallest action

Install, then the shortest command that does something visible. A reader should run something before reading a taxonomy.

### Define before you command

Put a concept card before the commands that depend on it. In the Lean sheet, `def`, `theorem`, and “proofs are values” come before `#check` and `#eval`, because those commands are opaque until the reader knows what a definition and a proof are.

Do not push all concepts into a front-loaded theory block. Define a term on the card that first needs it, then move on.

### Group cards into acts

Use H2s as chapters: getting started, essentials, inspect, definitions, proofs, patterns, reference. Keep each act to the usual 2–7 cards.

Within an act:

- The first card is the common case.
- Later cards add variants, not repeats.
- The last card can be a reference or a summary, but only if it is still useful.

### Close each card

End with a sentence, a `See:` link, or both. Do not end with a second unexplained example. The reader should know what the card taught and where to go next.

## Figures

A figure earns its place when it carries an idea the prose cannot: a surface, a state change, or a syntax anatomy. See [Figures](figures.md).

### Syntax anatomy

Use numbered callouts when a line has parts a newcomer cannot name.

- Put each number directly over the segment it names.
- Put the legend below, in reading order; one row per number.
- Use mono for the syntax and sans for the explanation.
- Do not draw crossing leader lines; either place the label under its segment or stack the legend.
- Keep one line per figure. If the syntax needs two lines, make two figures.

The Lean `def` and “proofs are values” cards are the worked examples.

### State changes

Show a before and an after, not a paragraph about rewrites.

- Draw one panel per state, labelled `BEFORE` and `AFTER`.
- Put the tactic or action between the panels, on the arrow.
- Show only the lines that change; leave unchanged context visible but quiet.
- Tint the token that moves or is replaced.
- When a tactic closes the goal, say `No goals` instead of drawing an empty panel.
- When a tactic splits a goal, number the resulting goals.

The Lean `rw`, `simp`, `intro`, and `constructor` figures follow this pattern.

### UI and flow

- Model the real surface: the editor, Infoview, terminal, or output panel. Do not draw a generic box labelled “editor”.
- Use a flow only when the relationship is genuinely topological: what runs where, what depends on what, what must happen first.
- Do not draw a line of nouns or a config schema in boxes; see [Figures](figures.md).

### Figure limits

- Aim for one figure per key concept, not one per card.
- A sheet usually needs 3–7 figures. More than that and the page becomes a slide deck with no reference value.
- Skip a figure when a table, list, or code block is shorter.
- Check every figure at card width and in both themes.

## Prose and code

### Prose budget

Visual narrative cards should be lighter than ordinary cards.

- Aim for 20–30 words after the last block; the hard cap is 40.
- One paragraph per card. If you need a second, you probably need a second card.
- Do not restate the figure. Name the takeaway, then stop.
- Define jargon once, on first use, in plain language. The figure carries the rest.
- Cut “as you can see”, “simply”, “just”, and history.

### Code blocks

- One example per block; verify it against the runtime.
- Split setup and use with H4 labels, especially when the second block depends on the first.
- Keep output comments on their own line and paste real output.
- Highlight the one token the card teaches.
- Use `text` when the language has no Prism grammar; the figure carries the vocabulary.
- Keep the shortest working version first; variants come after.

### Reading order

Cards should read in the order a person acts:

1. Install or open.
2. Do the smallest thing.
3. Name the parts.
4. Change the state.
5. Repeat the pattern.
6. Look up the rest.

If the visual order on the page disagrees with that sequence, reorder the source until it does. Two-column masonry can move a card up or down; check the rendered page, not only the Markdown.

## Checklist

### Before publishing

- [ ] Every card answers one question.
- [ ] The first card in each act is the common case.
- [ ] Every new term is defined before it is used.
- [ ] Each figure carries an idea a table or paragraph could not.
- [ ] Every code block is copyable, complete, and verified.
- [ ] Prose after the last block is under 40 words; most cards are under 30.
- [ ] The sheet still works as a reference: headings scan, `See:` links resolve.
- [ ] The rendered page reads in source order; no card is stranded by column flow.

### Figure check

- [ ] The figure sits directly under its H3, before the first code block.
- [ ] `alt` is the takeaway; `title` is the caption.
- [ ] Labels are legible at card width.
- [ ] The figure reads in light and dark themes.
- [ ] Arrows touch their targets and do not cross labels.
- [ ] The figure uses semantic tokens, not fixed colours.
- [ ] Cover the labels: does the shape still carry the idea?

## Worked example

### Lean sheet

The [Lean](/lean) sheet is the reference implementation:

- `def` and “proofs are values” use numbered syntax anatomy.
- `theorem` uses the real Infoview surface.
- `rw`, `simp`, `intro`, and `constructor` use before/after goal panels.
- `#check`, `#eval`, and `#print` split each command into its own labelled block.
- Mathlib uses a two-column setup sequence.

### Companion snippets

Snippets stay task pages. A visual narrative sheet can link to them, but the narrative belongs on the sheet; do not turn every snippet into a slide.

See: [Snippets](snippets.md)
