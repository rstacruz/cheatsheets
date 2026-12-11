---
title: How to install a JupyterLab extension
link_title: Install JupyterLab extension
subtitle: Add a Lab plugin
logo: { src: /assets/logos/jupyter.svg }
category: Python
layout: snippet
parent: /jupyter
description: 'Run `pip install jupyterlab-git`, then `jupyter labextension list` to confirm it is enabled; restart Lab to load new extensions.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "JupyterLab 4.6.7."
links:
  - title: JupyterLab extensions
    url: https://jupyterlab.readthedocs.io/en/stable/user/extensions.html
  - title: Jupyter cheatsheet
    url: /jupyter
---

## Install an extension
<!-- {: .-snippets} -->

### Install from pip
<!-- {: .-snippet} -->

```sh
pip install jupyterlab-git
```

**Adds the package.** Most Lab 4 extensions are prebuilt and need no JavaScript build step. Restart Lab to load it. See [Installing extensions](https://jupyterlab.readthedocs.io/en/stable/user/extensions.html)

### List what is enabled
<!-- {: .-snippet} -->

```sh
jupyter labextension list
```
<!-- {: data-highlight="jupyter labextension list"} -->

**Shows each plugin.** The namespace can differ from the pip package name. See [Listing extensions](https://jupyterlab.readthedocs.io/en/stable/user/extensions.html)

### Toggle an extension
<!-- {: .-snippet} -->

```sh
jupyter labextension disable my-extension
jupyter labextension enable my-extension
```
<!-- {: data-highlight="disable; enable"} -->

**Changes activation.** Disabling stops the plugins without rebuilding Lab. See [Enabling and disabling](https://jupyterlab.readthedocs.io/en/stable/user/extensions.html)

### Use the manager UI
<!-- {: .-snippet} -->

```sh
jupyter lab --LabApp.extension_manager=readonly
```
<!-- {: data-highlight="--LabApp.extension_manager=readonly"} -->

**Makes the manager read-only.** The manager searches PyPI by default; `readonly` only shows installed extensions. See [Extension manager](https://jupyterlab.readthedocs.io/en/stable/user/extensions.html)
