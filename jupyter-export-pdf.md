---
title: How to export a Jupyter notebook to PDF
link_title: Export notebook to PDF
subtitle: PDF from a notebook
logo: { src: /assets/logos/jupyter.svg }
category: Python
layout: snippet
parent: /jupyter
description: 'Run `jupyter nbconvert --to pdf report.ipynb` for a LaTeX PDF, or `jupyter nbconvert --to webpdf report.ipynb` for Chromium.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "nbconvert 7.17.2."
links:
  - title: nbconvert usage
    url: https://nbconvert.readthedocs.io/en/latest/usage.html
  - title: Jupyter cheatsheet
    url: /jupyter
---

## Export PDF
<!-- {: .-snippets} -->

### Render with LaTeX
<!-- {: .-snippet} -->

```sh
jupyter nbconvert --to pdf report.ipynb
```
<!-- {: data-highlight="--to pdf"} -->

**Needs a TeX install.** The PDF exporter runs LaTeX and uses the same templates as `--to latex`. See [PDF export](https://nbconvert.readthedocs.io/en/latest/usage.html#pdf)

### Render without TeX
<!-- {: .-snippet} -->

#### Install

```sh
pip install "nbconvert[webpdf]"
```

#### Export

```sh
jupyter nbconvert --to webpdf report.ipynb
```
<!-- {: data-highlight="--to webpdf"} -->

**Uses headless Chromium.** `--to webpdf` renders HTML instead of LaTeX. See [WebPDF export](https://nbconvert.readthedocs.io/en/latest/usage.html#webpdf)

### Choose a template
<!-- {: .-snippet} -->

```sh
jupyter nbconvert --to pdf \
  --template report report.ipynb
```
<!-- {: data-highlight="--template report"} -->

**Adds chapters.** The `report` template includes a table of contents; `article` is the default. See [LaTeX export](https://nbconvert.readthedocs.io/en/latest/usage.html#latex)
