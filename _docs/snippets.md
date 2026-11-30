# Snippets

A snippet is a short, single-task sheet. Set `layout: snippet` to get a 900px page, an article-style H1 without "cheatsheet", and two-column cards: code on the left, a bold summary of at most five words, expounding text, and a `See [link](url)` on the right. Use exactly one H2 marked `.-snippets`, and mark every H3 `.-snippet`.

Set `title` to the article heading ("How to undo a Git commit") and `link_title` to the short label used in snippet lists ("Git undo commit"). All snippets are grouped by category on `/snippets`; the homepage shows a weekly rotating selection with a link to that page.

Snippets do not declare `tier:`; they inherit the review tier of the sheet named by `parent`, and `pnpm sheets:due` lists them alongside full sheets.

Keep each snippet to 1–6 H3 cards and under about 120 lines. Code lines stay at 49 characters or fewer, and the page ends with a Related links card.

For CLI snippets, show the command's real output in an `#### Output` block when it makes the answer clearer, such as listing remotes or reflog entries. Capture the output from the installed tool and paste it verbatim; see [workflow/verify-output-against-runtime](rules.md#workflowverify-output-against-runtime). Leave it out when the effect is obvious or the output is noisy.

See: [Writing guidelines](writing-guidelines.md) · [Review tiers](tiers.md)
