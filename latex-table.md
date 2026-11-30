---
title: How to create a table in LaTeX
link_title: LaTeX table
subtitle: Captions, rules, and widths
category: Markup
layout: snippet
parent: /latex
description: "Use `tabular` inside a `table` float and add a caption to get a numbered table you can reference."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Tables
    url: https://www.overleaf.com/learn/latex/Tables
  - title: booktabs documentation
    url: https://ctan.org/pkg/booktabs
---

## Tables
<!-- {: .-snippets} -->

### Caption and label
<!-- {: .-snippet} -->

```latex
\begin{table}[htbp]
  \centering
  \begin{tabular}{lr}
    Name & Qty \\
    Beta & 2 \\
  \end{tabular}
  \caption{Inventory.}
  \label{tab:inventory}
\end{table}
```
<!-- {: data-highlight="\caption; \label"} -->

**Floats a numbered table.** `tabular` holds the cells; `table` makes a float and `\caption` adds the number. See [Tables](https://www.overleaf.com/learn/latex/Tables)

### Booktabs rules
<!-- {: .-snippet} -->

```latex
\usepackage{booktabs}
\begin{tabular}{lrr}
  \toprule
  Name & Qty & Price \\
  \midrule
  Beta & 2 & 3.50 \\
  \bottomrule
\end{tabular}
```
<!-- {: data-highlight="\toprule; \midrule; \bottomrule"} -->

**Uses publication-style rules.** `booktabs` replaces vertical lines and most `\hline` uses. See [booktabs documentation](https://ctan.org/pkg/booktabs)

### Merge cells
<!-- {: .-snippet} -->

```latex
\usepackage{multirow}
\begin{tabular}{ll}
  \hline
  \multicolumn{2}{c}{Group} \\
  \multirow{2}{*}{Label} & A \\
                         & B \\
  \hline
\end{tabular}
```
<!-- {: data-highlight="\multirow"} -->

**Spans rows and columns.** `\multicolumn` spans columns; `\multirow` spans rows. See [Tables](https://www.overleaf.com/learn/latex/Tables)

### Fixed width
<!-- {: .-snippet} -->

```latex
\usepackage{tabularx}
\begin{tabularx}{0.8\textwidth}{lX}
  Name & Long description \\
  Beta & Wraps to fit \\
\end{tabularx}
```
<!-- {: data-highlight="tabularx"} -->

**Wraps text to fit.** The `X` column expands to fill the requested table width. See [Tables](https://www.overleaf.com/learn/latex/Tables)
