---
title: LaTeX
seo_title: LaTeX cheatsheet — math, tables, bibliographies
description: "LaTeX document syntax for sections, lists, math, tables and figures, with biblatex citations, custom commands and Beamer slides."
subtitle: Typesetting system for documents
category: Markup
created_at: 2026-11-29
updated: 2026-11-29
last_verified_at: 2026-11-29
last_verified_with: "TeX Live 2025, biblatex 3.21, biber 2.21, beamer 3.77."
tier: t2
logo: { set: simple-icons, name: latex }
fragments:
  - '\documentclass'
  - '\begin{document}'
  - '\maketitle'
  - '\section{...}'
  - '\textbf{...}'
  - '\emph{...}'
  - '\begin{itemize}'
  - '\frac{a}{b}'
  - '\sqrt{x}'
  - '\begin{align}'
  - '\begin{pmatrix}'
  - '\includegraphics'
  - '\begin{tabular}'
  - '\toprule'
  - '\usepackage{...}'
  - '\cite{key}'
  - '\label{fig:...}'
  - '\newcommand'
  - '\begin{frame}'
  - '\begin{figure}'
keywords: [LaTeX, TeX, typesetting, math, bibliographies, Overleaf]
intro: |
  [LaTeX](https://www.latex-project.org/) is a document preparation system for
  structured writing, mathematics, tables, bibliographies, and presentations.
links:
  - title: LaTeX documentation
    url: https://www.latex-project.org/help/documentation/
  - title: Overleaf LaTeX guides
    url: https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes
  - title: CTAN package archive
    url: https://ctan.org/
---

## Start writing
<!-- {: .-three-column} -->

### Minimal document

```latex
\documentclass{article}
\begin{document}
Hello, \LaTeX!
\end{document}
```
<!-- {: data-highlight="\documentclass"} -->

Packages, metadata, and settings go before `\begin{document}`; that part is the preamble.

See: [Learn LaTeX in 30 minutes](https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes)

### Build a PDF

```bash
pdflatex main.tex
biber main
pdflatex main
pdflatex main
```
<!-- {: data-highlight="pdflatex"} -->

Skip `biber` unless the document uses `biblatex`; repeat the final `pdflatex` pass to resolve references.

See: [Choosing a compiler](https://www.overleaf.com/learn/latex/Choosing_a_LaTeX_Compiler)

### Title and sections

```latex
\title{My paper}
\author{Ada Lovelace}
\date{\today}
\begin{document}
\maketitle
\section{Introduction}
\subsection{Background}
\end{document}
```
<!-- {: data-highlight="\maketitle; \section; \subsection"} -->

`\maketitle` uses metadata from the preamble; `\section` and `\subsection` control depth.

See: [Learn LaTeX in 30 minutes](https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes)

### Comments and paragraphs

```latex
% Ignored by TeX
First paragraph.

Second paragraph after a blank line.

Break a line\\inside a paragraph.
```

Blank lines start paragraphs; `\\` starts a new line without one.

See: [Learn LaTeX in 30 minutes](https://www.overleaf.com/learn/latex/Learn_LaTeX_in_30_minutes)

## Text
<!-- {: .-three-column} -->

### Emphasis

```latex
\textbf{bold}
\textit{italic}
\underline{underlined}
\emph{emphasized}
\texttt{monospaced}
\textsc{small caps}
```
<!-- {: data-highlight="\emph"} -->

`\emph` flips to upright inside italic text; prefer it for semantic emphasis.

See: [Bold, italics and underlining](https://www.overleaf.com/learn/latex/Bold%2C_italics_and_underlining)

### Bulleted and numbered lists

#### Bulleted

```latex
\begin{itemize}
  \item First item
  \item Second item
\end{itemize}
```
<!-- {: data-highlight="\begin{itemize}"} -->

#### Numbered

```latex
\begin{enumerate}
  \item First step
  \item Second step
\end{enumerate}
```
<!-- {: data-highlight="\begin{enumerate}"} -->

Both environments accept `\item[...]` to override the label.

See: [Lists](https://www.overleaf.com/learn/latex/Lists)

### Special characters

| Input            | Prints        |
| ---------------- | ------------- |
| `\&`             | ampersand     |
| `\%`             | percent       |
| `\$`             | dollar        |
| `\#`             | hash          |
| `\_`             | underscore    |
| `\{` and `\}`    | braces        |
| `\textbackslash` | backslash     |
| --- | --- |
| `~`              | nonbreaking space |
| `--`             | en dash       |
| `---`            | em dash       |
<!-- {: .-headers} -->

Reserved characters need a backslash; `~` joins words, and `--` and `---` make en and em dashes.

See: [Special characters](https://docs.overleaf.com/writing-and-editing/special-characters.md)

### Verbatim text

#### Inline

```latex
Use \verb|/tmp/report.txt| for the path.
```
<!-- {: data-highlight="\verb"} -->

#### Block

```latex
\begin{verbatim}
ls -la | grep report
\end{verbatim}
```
<!-- {: data-highlight="\begin{verbatim}"} -->

`verbatim` preserves spacing and prints commands literally.

See: [Code listing](https://www.overleaf.com/learn/latex/Code_listing)

## Math

### Inline and display math

#### Inline

```latex
Euler's identity is $e^{i\pi} + 1 = 0$.
```
<!-- {: data-highlight="$"} -->

#### Display

```latex
\[
  \int_0^1 x^2 \, dx = \frac{1}{3}
\]
```
<!-- {: data-highlight="\["} -->

Use `$...$` inline and `\[...\]` for display math; `$$...$$` is discouraged.

See: [Mathematical expressions](https://www.overleaf.com/learn/latex/Mathematical_expressions)

### Fractions and roots

```latex
\[\frac{a+b}{c} \quad x^2 \quad \sqrt[n]{x}\]
```
<!-- {: data-highlight="\frac; \sqrt"} -->

`\frac` and `\sqrt` work in both inline and display math.

See: [Fractions and binomials](https://www.overleaf.com/learn/latex/Fractions_and_Binomials)

### Greek letters and symbols

| Command   | Result      |
| --------- | ----------- |
| `\alpha`  | α           |
| `\beta`   | β           |
| `\pi`     | π           |
| `\Sigma`  | Σ           |
| `\infty`  | ∞           |
| --- | --- |
| `\times`  | ×           |
| `\leq`    | ≤           |
| `\geq`    | ≥           |
| `\neq`    | ≠           |
| `\in`     | ∈           |
| `\sum`    | ∑           |
| `\sin`    | sin         |
<!-- {: .-headers} -->

Capitalize the first letter (`\sigma` → `\Sigma`); Latin-shaped letters use `A` or `B`. Use `\sin` so function names stay upright.

See: [List of Greek letters and math symbols](https://www.overleaf.com/learn/latex/List_of_Greek_letters_and_math_symbols)

### Align equations

```latex
\usepackage{amsmath}
\begin{align}
  a &= b + c \\
  d &= e - f
\end{align}
```
<!-- {: data-highlight="\begin{align}"} -->

`&` sets the alignment point, `\\` ends a row, and `align*` drops numbering.

See: [Aligning equations with amsmath](https://www.overleaf.com/learn/latex/Aligning_equations_with_amsmath)

### Matrices and cases

#### Matrix

```latex
\begin{pmatrix}
  a & b \\
  c & d
\end{pmatrix}
```
<!-- {: data-highlight="\begin{pmatrix}"} -->

#### Cases

```latex
f(x) =
\begin{cases}
  1 & x \geq 0 \\
  0 & x < 0
\end{cases}
```
<!-- {: data-highlight="\begin{cases}"} -->

`amsmath` also provides `matrix`, `bmatrix`, `vmatrix`, and `gather`.

See: [Matrices](https://www.overleaf.com/learn/latex/Matrices)

## Tables and figures
<!-- {: .-three-column} -->

### Basic table

```latex
\begin{tabular}{lrr}
  Name & Qty & Price \\
  Beta & 2 & 3.50 \\
\end{tabular}
```
<!-- {: data-highlight="\begin{tabular}"} -->

`l`, `c`, and `r` set column alignment; `&` separates cells and `\\` ends a row.

See: [Tables](https://www.overleaf.com/learn/latex/Tables)

### Table rules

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

`booktabs` rules replace vertical lines and most `\hline` uses.

See: [booktabs documentation](https://ctan.org/pkg/booktabs)

### Insert an image

```latex
\usepackage{graphicx}
\includegraphics[width=.8\textwidth]{plot}
```
<!-- {: data-highlight="\includegraphics"} -->

Omit the file extension so TeX can find any supported format.

See: [Inserting images](https://www.overleaf.com/learn/latex/Inserting_Images)

### Caption and reference

```latex
\begin{figure}[htbp]
  \centering
  \includegraphics[width=\linewidth]{plot}
  \caption{Results from the experiment.}
  \label{fig:results}
\end{figure}

See Figure~\ref{fig:results}.
```
<!-- {: data-highlight="\caption; \label; \ref"} -->

`htbp` lets LaTeX place the float; `\label` must follow `\caption`.

See: [Inserting images](https://www.overleaf.com/learn/latex/Inserting_Images)

## References
<!-- {: .-three-column} -->

### Cite with biblatex

```latex
\usepackage[backend=biber,
  style=numeric]{biblatex}
\addbibresource{refs.bib}
\begin{document}
See \cite{einstein}.
\printbibliography
\end{document}
```
<!-- {: data-highlight="biblatex; \addbibresource; \printbibliography"} -->

`biber` reads `.bib` files listed by `\addbibresource`; `style=` selects the citation format.

See: [Bibliography management with biblatex](https://www.overleaf.com/learn/latex/Bibliography_management_with_biblatex)

### A bibliography entry

```latex
@article{einstein,
  author  = {Albert Einstein},
  title   = {Zur Elektrodynamik
             bewegter K{\"o}rper},
  journal = {Annalen der Physik},
  year    = {1905}
}
```
<!-- {: data-highlight="@article"} -->

The key `einstein` is what `\cite{einstein}` looks up.

See: [Bibliography management with biblatex](https://www.overleaf.com/learn/latex/Bibliography_management_with_biblatex)

### Links and contents

```latex
\usepackage{hyperref} % preamble
\begin{document}
\tableofcontents
See Figure~\ref{fig:results}
on page~\pageref{fig:results}.
\end{document}
```
<!-- {: data-highlight="hyperref; \tableofcontents"} -->

Load `hyperref` last among common packages; `\pageref` prints the referenced page.

See: [Cross referencing](https://www.overleaf.com/learn/latex/Cross_referencing_sections%2C_equations_and_floats)

## Reuse and extend
<!-- {: .-three-column} -->

### Custom commands

```latex
\usepackage{amssymb}
\newcommand{\R}{\mathbb{R}}
\newcommand{\grad}[1]{\nabla #1}
```
<!-- {: data-highlight="\newcommand"} -->

`[1]` declares one argument; use `[2][default]` for an optional first argument.

See: [Defining new commands](https://www.overleaf.com/learn/latex/Commands)

### Split into files

```latex
\input{preamble}
\include{chapter1}
```
<!-- {: data-highlight="\input; \include"} -->

`\input` inserts text in place; `\include` starts a new page and supports `\includeonly`.

See: [Large projects](https://www.overleaf.com/learn/latex/Management_in_a_large_project)

### Beamer slides

```latex
\documentclass{beamer}
\begin{document}
\frame{\titlepage}
\begin{frame}{Agenda}
  \begin{itemize}
    \item First point
  \end{itemize}
\end{frame}
\end{document}
```
<!-- {: data-highlight="\begin{frame}"} -->

A `frame` can produce more than one slide; `\pause` reveals content step by step.

See: [Beamer](https://www.overleaf.com/learn/latex/Beamer)

## Also see

<!-- {: .-one-column} -->

- [LaTeX align equations cheatsheet](./latex-align-equations)
- [LaTeX matrix cheatsheet](./latex-matrix)
- [LaTeX table cheatsheet](./latex-table)
- [LaTeX insert image cheatsheet](./latex-image)
- [LaTeX bibliography cheatsheet](./latex-bibliography)
- [LaTeX code block cheatsheet](./latex-code-block)
- [LaTeX custom command cheatsheet](./latex-newcommand)
- [LaTeX Beamer slides cheatsheet](./latex-beamer)

