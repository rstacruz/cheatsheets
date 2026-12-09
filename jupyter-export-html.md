---
title: How to export a Jupyter notebook to HTML
link_title: Export notebook to HTML
subtitle: Static HTML from a notebook
logo: { set: devicon, name: jupyter }
category: Python
layout: snippet
parent: /jupyter
description: 'Run `jupyter nbconvert --to html report.ipynb` to write a static HTML file beside the notebook.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "nbconvert 7.17.2."
links:
  - title: nbconvert usage
    url: https://nbconvert.readthedocs.io/en/latest/usage.html
  - title: Jupyter cheatsheet
    url: /jupyter
---

## Export HTML
<!-- {: .-snippets} -->

### Render to HTML
<!-- {: .-snippet} -->

```sh
jupyter nbconvert --to html report.ipynb
```
<!-- {: data-highlight="--to html"} -->

**Writes an HTML file.** `report.html` lands beside the notebook, with images in a `report_files/` folder. See [nbconvert usage](https://nbconvert.readthedocs.io/en/latest/usage.html)

### Pick a template
<!-- {: .-snippet} -->

```sh
jupyter nbconvert --to html \
  --template classic report.ipynb
```
<!-- {: data-highlight="--template classic"} -->

**Chooses the look.** `lab` is the default; `classic` and `basic` are also built in. See [HTML export](https://nbconvert.readthedocs.io/en/latest/usage.html#html)

### Hide the code
<!-- {: .-snippet} -->

```sh
jupyter nbconvert --to html \
  --no-input report.ipynb
```
<!-- {: data-highlight="--no-input"} -->

**Keeps outputs only.** `--no-input` drops code cells and input prompts from the report. See [CLI flags](https://nbconvert.readthedocs.io/en/stable/config_options.html)

### Embed images
<!-- {: .-snippet} -->

```sh
jupyter nbconvert --to html \
  --embed-images report.ipynb
```
<!-- {: data-highlight="--embed-images"} -->

**Makes one file.** Images become base64 data URLs in the HTML. See [CLI flags](https://nbconvert.readthedocs.io/en/stable/config_options.html)
