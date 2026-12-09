---
title: How to add a virtualenv to Jupyter as a kernel
link_title: Add virtualenv kernel
subtitle: Register a Python environment
logo: { src: /assets/logos/jupyter.svg }
category: Python
layout: snippet
parent: /jupyter
description: 'Run `python -m ipykernel install --user --name myenv` inside a virtualenv to register it as a Jupyter kernel in the menu.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "ipykernel 7.4.0."
links:
  - title: Installing the IPython kernel
    url: https://ipython.readthedocs.io/en/stable/install/kernel_install.html
  - title: Jupyter cheatsheet
    url: /jupyter
---

## Add a kernel
<!-- {: .-snippets} -->

### Register the environment
<!-- {: .-snippet} -->

```sh
python -m pip install ipykernel
python -m ipykernel install --user \
  --name myenv --display-name "Python (myenv)"
```
<!-- {: data-highlight="-m ipykernel install"} -->

**Creates a kernel spec.** Run this inside the environment you want notebooks to use. `--name` is the internal ID; `--display-name` is the menu label. See [Installing the IPython kernel](https://ipython.readthedocs.io/en/stable/install/kernel_install.html)

### Check the names
<!-- {: .-snippet} -->

```sh
jupyter kernelspec list
```
<!-- {: data-highlight="jupyter kernelspec list"} -->

**Shows every spec.** Each line names a kernel and its spec directory. See [Kernel specs](https://jupyter-client.readthedocs.io/en/latest/kernels.html)

### Remove a spec
<!-- {: .-snippet} -->

```sh
jupyter kernelspec uninstall myenv
```
<!-- {: data-highlight="jupyter kernelspec uninstall"} -->

**Deregisters the kernel.** The Python environment itself is left untouched. See [Installing the IPython kernel](https://ipython.readthedocs.io/en/stable/install/kernel_install.html)
