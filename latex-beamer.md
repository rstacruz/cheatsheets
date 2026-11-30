---
title: How to create Beamer slides in LaTeX
link_title: LaTeX Beamer slides
subtitle: Frames, overlays, and themes
category: Markup
layout: snippet
parent: /latex
description: "Use `beamer` as the document class and place `titlepage` inside a `frame` to create a title slide."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Beamer
    url: https://www.overleaf.com/learn/latex/Beamer
  - title: Beamer documentation
    url: https://ctan.org/pkg/beamer
---

## Slides
<!-- {: .-snippets} -->

### Start a deck
<!-- {: .-snippet} -->

```latex
\documentclass{beamer}
\title{My talk}
\author{Ada Lovelace}
\begin{document}
\frame{\titlepage}
\end{document}
```
<!-- {: data-highlight="\documentclass{beamer}"} -->

**Creates a title slide.** Beamer is a document class, not a package. See [Beamer](https://www.overleaf.com/learn/latex/Beamer)

### Add a frame
<!-- {: .-snippet} -->

```latex
\begin{frame}{Agenda}
  \begin{itemize}
    \item First point
    \item Second point
  \end{itemize}
\end{frame}
```
<!-- {: data-highlight="\begin{frame}"} -->

**Builds one slide.** The argument to `frame` sets its title; `\frametitle{}` is the long form. See [Beamer](https://www.overleaf.com/learn/latex/Beamer)

### Reveal items
<!-- {: .-snippet} -->

```latex
\begin{frame}{Results}
  \begin{itemize}
    \item<1-> First
    \item<2-> Second
  \end{itemize}
\end{frame}
```
<!-- {: data-highlight="\item<2->"} -->

**Reveals bullets in steps.** `<2->` shows an item from the second slide onward in that frame. See [Beamer](https://www.overleaf.com/learn/latex/Beamer)

### Apply a theme
<!-- {: .-snippet} -->

```latex
\usetheme{Madrid}
\usecolortheme{beaver}
```
<!-- {: data-highlight="\usetheme"} -->

**Changes the look.** Put both commands in the preamble, after `\documentclass`. See [Beamer](https://www.overleaf.com/learn/latex/Beamer)
