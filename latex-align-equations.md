---
title: How to align equations in LaTeX
link_title: LaTeX align equations
subtitle: Rows, numbers, and tags
category: Markup
layout: snippet
parent: /latex
description: "Load `\\usepackage{amsmath}` and write rows like `a &= b + c \\\\` inside an align environment to align equations."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Aligning equations with amsmath
    url: https://www.overleaf.com/learn/latex/Aligning_equations_with_amsmath
  - title: amsmath documentation
    url: https://ctan.org/pkg/amsmath
---

## Aligned math
<!-- {: .-snippets} -->

### Align rows
<!-- {: .-snippet} -->

```latex
\usepackage{amsmath}
\begin{align}
  a &= b + c \\
  d &= e - f
\end{align}
```
<!-- {: data-highlight="\begin{align}"} -->

**Aligns rows at `&`.** `\\` ends each row and `align` numbers every row. See [Aligning equations](https://www.overleaf.com/learn/latex/Aligning_equations_with_amsmath)

### Remove numbers
<!-- {: .-snippet} -->

```latex
\begin{align*}
  a &= b + c \\
  d &= e - f
\end{align*}
```
<!-- {: data-highlight="align*"} -->

**Drops equation numbers.** Load `amsmath` first; the starred form keeps alignment without tags. See [Aligning equations](https://www.overleaf.com/learn/latex/Aligning_equations_with_amsmath)

### Tag one row
<!-- {: .-snippet} -->

```latex
\begin{align}
  a &= b \tag{goal} \\
  c &= d
\end{align}
```
<!-- {: data-highlight="\tag{goal}"} -->

**Labels a single row.** `\tag` replaces that row's number and leaves the others numbered. See [amsmath documentation](https://ctan.org/pkg/amsmath)

### Split one equation
<!-- {: .-snippet} -->

```latex
\begin{equation}
  \begin{split}
    a &= b + c \\
      &= d + e
  \end{split}
\end{equation}
```
<!-- {: data-highlight="\begin{split}"} -->

**Breaks one equation.** `split` sits inside `equation` and shares its single number. See [Aligning equations](https://www.overleaf.com/learn/latex/Aligning_equations_with_amsmath)
