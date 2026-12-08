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

A visual narrative sheet reads like a short deck: each card teaches one idea, a figure carries the explanation, and a sentence closes it. It is still a cheatsheet — headings scan, code copies — but the first read is a sequence.

### The rhythm

1. A figure opens the idea.
2. One code block gives the action.
3. One sentence closes the loop.

### Still a cheatsheet

- Keep commands, outputs, and `See:` links exact.
- The first code block on a card is the thing to copy; never hide it behind story.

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

Define a term on the card that first needs it; do not front-load a theory block.

### Check the rendered order

Cards should read in the order a person acts: install, do the smallest thing, name the parts, change the state, repeat, look up the rest.

Two-column masonry can move a card up or down. Reorder the source until the rendered page agrees with that sequence; the Markdown order alone is not enough.

### Keep acts short

Use H2s as chapters and keep the usual 2–7 cards. The first card is the common case; later cards add variants, not repeats.

## Figures

A figure earns its place when it carries an idea the prose cannot: a surface, a state change, or a syntax anatomy. See [Figures](figures.md).

### Syntax anatomy

Use numbered callouts when a line has parts a newcomer cannot name.

- Put each number directly over the segment it names.
- Put the legend below, in reading order; one row per number.
- Do not draw crossing leader lines; place the label under its segment or stack the legend.
- Keep one line per figure. If the syntax needs two lines, make two figures.

### State changes

Show before and after, not a paragraph about rewrites.

- Draw one panel per state, labelled `BEFORE` and `AFTER`.
- Put the tactic between the panels, on the arrow.
- Show only the lines that change; leave unchanged context quiet.
- Tint the token that moves or is replaced.
- When a tactic closes the goal, say `No goals`.
- When a tactic splits a goal, number the resulting goals.

### UI and flow

- Model the real surface: editor, Infoview, terminal, output panel. Not a generic box labelled “editor”.
- Use a flow only when the relationship is genuinely topological: what runs where, what depends on what.
- Do not draw a line of nouns or a config schema in boxes; see [Figures](figures.md).

### Figure limits

- Aim for one figure per key concept, not one per card.
- A sheet usually needs 3–7 figures. Past that, it becomes a slide deck with no reference value.
- Skip the figure when a table, list, or code block is shorter.
- Check every figure at card width and in both themes.

## Prose budget

- Aim for 20–30 words after the last block; the hard cap is 40.
- One paragraph per card. If you need a second, split the card.
- Do not restate the figure. Name the takeaway, then stop.
- Define jargon once, on first use, in plain language.
- Cut “as you can see”, “simply”, “just”, and history.

Code follows [Rules](rules.md): one verified example per block, setup and use split with H4s, and the teaching token highlighted. Use `text` when the language has no Prism grammar; the figure carries the vocabulary.

## Good and bad

### A card

#### Good

````md
### Rewrite a goal

[figure: before/after goal panels]

```lean
example (a b : Nat) (h : a = b) :
    a + 1 = b + 1 := by
  rw [h]
```

`rw [h]` replaces `a` with `b` in the goal.
````

#### Bad

````md
### Rewrite a goal

The rewrite tactic is one of the most important tactics in Lean.
It takes an equality hypothesis and replaces one side with the other.
[another paragraph explaining the same idea]

```lean
example (a b : Nat) (h : a = b) :
    a + 1 = b + 1 := by
  rw [h]
```

[paragraph repeating what the code does]
````

The bad card has no figure, two competing explanations, and spends its words on what the code already shows.

### A figure

#### Good

- Two panels, `BEFORE` and `AFTER`.
- Only the changed goal line is prominent; `a` is tinted before, `b` after.
- `rw [h]` sits on the arrow.

#### Bad

- One box labelled “Rewrite” between boxes “Hypothesis” and “Goal”.
- Arrows that cross, or labels that need a legend.
- No before/after state, so the reader still has to imagine the change.

### A sentence

#### Good

> `rw [h]` replaces `a` with `b` in the goal.

#### Bad

> The rewrite tactic is a fundamental part of Lean’s tactic language that allows you to replace equal terms in the goal, which is essential for many proofs, and it can use several hypotheses.

The good sentence names the takeaway the figure just showed. The bad sentence repeats the figure, the code, and the title.

## Checklist

- [ ] The first card in each act is the common case.
- [ ] Every term is defined before it is used.
- [ ] Each figure carries an idea a table or paragraph could not.
- [ ] Prose after the last block is under 40 words; most cards are under 30.
- [ ] The rendered page reads in source order; no card is stranded by column flow.
- [ ] Every code block is copyable, complete, and verified.
- [ ] Figures are legible at card width and in both themes.
- [ ] The sheet still scans as a reference: headings and `See:` links.

## Worked example

### Lean sheet

The [Lean](/lean) sheet is the reference implementation:

- `def` and “proofs are values” use numbered syntax anatomy.
- `theorem` uses the real Infoview surface.
- `rw`, `simp`, `intro`, `constructor`, `cases`, and `induction` use before/after goal panels.
- `calc` shows the chain, not a paragraph about transitivity.
- Mathlib uses a two-column setup sequence.

### Companion snippets

Snippets stay task pages. The narrative belongs on the sheet; do not turn every snippet into a slide.

See: [Snippets](snippets.md)
