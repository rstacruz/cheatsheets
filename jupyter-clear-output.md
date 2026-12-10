---
title: How to clear all output in a Jupyter notebook
link_title: Clear notebook output
subtitle: Strip saved cell outputs
logo: { src: /assets/logos/jupyter.svg }
category: Python
layout: snippet
parent: /jupyter
description: 'Run `jupyter nbconvert --clear-output report.ipynb` to strip every cell output and execution count, saving the notebook in place.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "nbconvert 7.17.2."
links:
  - title: nbconvert configuration
    url: https://nbconvert.readthedocs.io/en/stable/config_options.html
  - title: Jupyter cheatsheet
    url: /jupyter
---

## Clear output
<!-- {: .-snippets} -->

### Clear one notebook
<!-- {: .-snippet} -->

```sh
jupyter nbconvert --clear-output report.ipynb
```
<!-- {: data-highlight="--clear-output"} -->

**Saves in place.** Outputs and execution counts are reset, so `--inplace` is not needed. See [CLI flags](https://nbconvert.readthedocs.io/en/stable/config_options.html)

### Clear every notebook
<!-- {: .-snippet} -->

```sh
for f in *.ipynb; do \
  jupyter nbconvert --clear-output "$f"; \
done
```
<!-- {: data-highlight="*.ipynb"} -->

**Loops over files.** The shell passes each notebook to nbconvert in turn. See [CLI flags](https://nbconvert.readthedocs.io/en/stable/config_options.html)

### Clear in JupyterLab
<!-- {: .-snippet} -->

```text
Ctrl+Shift+C → Clear Outputs of All Cells
```

**Uses the command palette.** Search for the command, then save the notebook. See [Commands](https://jupyterlab.readthedocs.io/en/stable/user/commands_list.html)
