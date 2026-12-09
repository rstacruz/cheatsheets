---
title: How to convert a Jupyter notebook to a Python script
link_title: Notebook to Python script
subtitle: ipynb to a .py file
logo: { set: devicon, name: jupyter }
category: Python
layout: snippet
parent: /jupyter
description: 'Run `jupyter nbconvert --to script demo.ipynb` to write `demo.py` from a notebook, keeping code cells and dropping outputs.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "nbconvert 7.17.2."
links:
  - title: nbconvert usage
    url: https://nbconvert.readthedocs.io/en/latest/usage.html
  - title: Jupyter cheatsheet
    url: /jupyter
---

## Convert to a script
<!-- {: .-snippets} -->

### Export code cells
<!-- {: .-snippet} -->

```sh
jupyter nbconvert --to script demo.ipynb
```
<!-- {: data-highlight="--to script"} -->

#### Output

```text
[NbConvertApp] Writing 15 bytes to demo.py
```

**Writes the source.** The exporter uses the notebook's language; a Python kernel produces `demo.py`. See [Executable script](https://nbconvert.readthedocs.io/en/latest/usage.html#executable-script)

### Inspect the result
<!-- {: .-snippet} -->

#### demo.py

```python
print("hello")
```

**Drops the outputs.** Only code cells become executable source; Markdown becomes comments. See [Executable script](https://nbconvert.readthedocs.io/en/latest/usage.html#executable-script)

### Watch for magics
<!-- {: .-snippet} -->

```python
%time sum(range(1_000_000))
```

**May not run directly.** Magics are kept verbatim, so the script can still require a Jupyter kernel. See [Executable script](https://nbconvert.readthedocs.io/en/latest/usage.html#executable-script)
