---
title: How to insert an image in LaTeX
link_title: LaTeX insert image
subtitle: Scaling, captions, and placement
category: Markup
layout: snippet
parent: /latex
description: "Use `graphicx` and set a relative width to scale an image; omit the file extension so TeX finds it."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Inserting images
    url: https://www.overleaf.com/learn/latex/Inserting_Images
  - title: graphicx documentation
    url: https://ctan.org/pkg/graphicx
---

## Images
<!-- {: .-snippets} -->

### Include and scale
<!-- {: .-snippet} -->

```latex
\usepackage{graphicx}
\includegraphics[width=0.6\textwidth]{plot}
```
<!-- {: data-highlight="\includegraphics"} -->

**Scales an image.** Widths are relative to `\textwidth`; omit the extension so TeX finds the file. See [Inserting images](https://www.overleaf.com/learn/latex/Inserting_Images)

### Caption and reference
<!-- {: .-snippet} -->

```latex
\begin{figure}[htbp]
  \centering
  \includegraphics[width=\linewidth]{plot}
  \caption{Experiment results.}
  \label{fig:results}
\end{figure}
```
<!-- {: data-highlight="\caption; \label"} -->

**Numbers a figure.** Put `\label` after `\caption`, then cite it with `\ref{fig:results}`. See [Inserting images](https://www.overleaf.com/learn/latex/Inserting_Images)

### Side by side
<!-- {: .-snippet} -->

```latex
\begin{figure}[htbp]
  \begin{minipage}{0.48\textwidth}
    \includegraphics[width=\linewidth]{a}
  \end{minipage}\hfill
  \begin{minipage}{0.48\textwidth}
    \includegraphics[width=\linewidth]{b}
  \end{minipage}
\end{figure}
```
<!-- {: data-highlight="\hfill"} -->

**Places two images together.** Each `minipage` takes 0.48 of the text width; `\hfill` fills the gap. See [Inserting images](https://www.overleaf.com/learn/latex/Inserting_Images)

### Force here
<!-- {: .-snippet} -->

```latex
\usepackage{float}
\begin{figure}[H]
  \includegraphics{plot}
\end{figure}
```
<!-- {: data-highlight="[H]"} -->

**Pins the float here.** The `float` package adds `[H]`; wait until the draft is final to use it. See [float documentation](https://ctan.org/pkg/float)
