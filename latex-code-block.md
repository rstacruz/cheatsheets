---
title: How to show code in LaTeX
link_title: LaTeX code block
subtitle: Verbatim and listings
category: Markup
layout: snippet
parent: /latex
description: "Use `verbatim` to keep spacing and line breaks in code blocks; for inline code, pick a delimiter absent from the text."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Code listing
    url: https://www.overleaf.com/learn/latex/Code_listing
  - title: listings documentation
    url: https://ctan.org/pkg/listings
---

## Code blocks
<!-- {: .-snippets} -->

### Inline code
<!-- {: .-snippet} -->

```latex
Use \verb|npm test| to run it.
```
<!-- {: data-highlight="\verb"} -->

**Prints code in a sentence.** Pick a delimiter that does not appear in the code itself. See [Code listing](https://www.overleaf.com/learn/latex/Code_listing)

### Verbatim block
<!-- {: .-snippet} -->

```latex
\begin{verbatim}
npm test
npm run build
\end{verbatim}
```
<!-- {: data-highlight="\begin{verbatim}"} -->

**Keeps a block verbatim.** `verbatim` preserves line breaks, spacing, and special characters. See [Code listing](https://www.overleaf.com/learn/latex/Code_listing)

### Highlighted listing
<!-- {: .-snippet} -->

```latex
\usepackage{listings}
\begin{lstlisting}[language=Python]
def f(x):
    return x + 1
\end{lstlisting}
```
<!-- {: data-highlight="\begin{lstlisting}"} -->

**Highlights code by language.** `listings` also accepts `caption=` and `numbers=left`. See [listings documentation](https://ctan.org/pkg/listings)

### Code from a file
<!-- {: .-snippet} -->

```latex
\lstinputlisting[firstline=2,lastline=8]{a.py}
```
<!-- {: data-highlight="\lstinputlisting"} -->

**Imports part of a file.** Omit `firstline` or `lastline` to reach the file's start or end. See [Code listing](https://www.overleaf.com/learn/latex/Code_listing)
