---
title: How to add a bibliography in LaTeX
link_title: LaTeX bibliography
subtitle: biblatex, Biber, and citations
category: Markup
layout: snippet
parent: /latex
description: "Configure `biblatex` with the `biber` backend and list `refs.bib` as the resource to enable citations."
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Bibliography management with biblatex
    url: https://www.overleaf.com/learn/latex/Bibliography_management_with_biblatex
  - title: biblatex documentation
    url: https://ctan.org/pkg/biblatex
---

## Bibliography
<!-- {: .-snippets} -->

### Configure biblatex
<!-- {: .-snippet} -->

```latex
\usepackage[backend=biber]{biblatex}
\addbibresource{refs.bib}
```
<!-- {: data-highlight="\addbibresource"} -->

**Points to the .bib file.** Add both lines to the preamble; `biber` is the modern backend. See [biblatex guide](https://www.overleaf.com/learn/latex/Bibliography_management_with_biblatex)

### Cite and print
<!-- {: .-snippet} -->

```latex
See \cite{einstein} and \autocite{knuth}.
\printbibliography
```
<!-- {: data-highlight="\cite; \autocite; \printbibliography"} -->

**Inserts citations and references.** `\autocite` adapts to the chosen style; `\printbibliography` lists cited entries. See [biblatex guide](https://www.overleaf.com/learn/latex/Bibliography_management_with_biblatex)

### Write a .bib entry
<!-- {: .-snippet} -->

```latex
@article{einstein,
  author  = {Albert Einstein},
  title   = {Zur Elektrodynamik
             bewegter K{\"o}rper},
  year    = {1905}
}
```
<!-- {: data-highlight="@article"} -->

**Defines one cited work.** The key `einstein` is what `\cite{einstein}` looks up. See [biblatex guide](https://www.overleaf.com/learn/latex/Bibliography_management_with_biblatex)

### Build with Biber
<!-- {: .-snippet} -->

```bash
pdflatex main.tex
biber main
pdflatex main
pdflatex main
```
<!-- {: data-highlight="biber"} -->

**Runs the required passes.** Biber reads the `.bib` file between two TeX runs. See [biblatex guide](https://www.overleaf.com/learn/latex/Bibliography_management_with_biblatex)
