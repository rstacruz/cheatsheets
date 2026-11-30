---
title: How to write a matrix in LaTeX
link_title: LaTeX matrix
subtitle: Brackets, bars, and inline math
category: Markup
layout: snippet
parent: /latex
description: "Use `amsmath` to set a matrix in parentheses; swap in `bmatrix` or `Bmatrix` for square or double brackets."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Matrices
    url: https://www.overleaf.com/learn/latex/Matrices
  - title: amsmath documentation
    url: https://ctan.org/pkg/amsmath
---

## Matrices
<!-- {: .-snippets} -->

### Bracketed matrix
<!-- {: .-snippet} -->

```latex
\usepackage{amsmath}
\begin{pmatrix}
  a & b \\
  c & d
\end{pmatrix}
```
<!-- {: data-highlight="\begin{pmatrix}"} -->

**Adds parentheses.** `amsmath` also has `matrix`, `bmatrix`, and `Bmatrix`. See [Matrices](https://www.overleaf.com/learn/latex/Matrices)

### Determinant bars
<!-- {: .-snippet} -->

```latex
\begin{vmatrix}
  a & b \\
  c & d
\end{vmatrix}
```
<!-- {: data-highlight="vmatrix"} -->

**Draws determinant bars.** `vmatrix` uses single bars; `Vmatrix` uses double bars. See [Matrices](https://www.overleaf.com/learn/latex/Matrices)

### Inline matrix
<!-- {: .-snippet} -->

```latex
$\big(\begin{smallmatrix}
  a & b \\
  c & d
\end{smallmatrix}\big)$
```
<!-- {: data-highlight="smallmatrix"} -->

**Shrinks inline matrices.** `smallmatrix` adds no delimiters, so supply your own. See [Matrices](https://www.overleaf.com/learn/latex/Matrices)

### Divider column
<!-- {: .-snippet} -->

```latex
\left[
\begin{array}{cc|c}
  1 & 2 & 3 \\
  4 & 5 & 6
\end{array}
\right]
```
<!-- {: data-highlight="{cc|c}"} -->

**Adds a vertical rule.** `array` takes `tabular`-style column specs such as `cc|c`. See [amsmath documentation](https://ctan.org/pkg/amsmath)
