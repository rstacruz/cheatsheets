---
title: How to auto-reload changed modules in Jupyter
link_title: Auto-reload modules
subtitle: Pick up edits without restarting
logo: { src: /assets/logos/jupyter.svg }
category: Python
layout: snippet
parent: /jupyter
description: 'Run `%load_ext autoreload` and `%autoreload 2` in a cell to reload edited Python modules before each new cell runs.'
created_at: 2026-12-10
updated: 2026-12-10
last_verified_with: "IPython 9.19.1."
links:
  - title: autoreload extension
    url: https://ipython.readthedocs.io/en/stable/config/extensions/autoreload.html
  - title: Jupyter cheatsheet
    url: /jupyter
---

## Reload modules
<!-- {: .-snippets} -->

### Turn it on
<!-- {: .-snippet} -->

```python
%load_ext autoreload
%autoreload 2
```
<!-- {: data-highlight="%autoreload 2"} -->

**Reloads every run.** Mode `2` refreshes imported modules before each cell. See [autoreload](https://ipython.readthedocs.io/en/stable/config/extensions/autoreload.html)

### Pick a mode
<!-- {: .-snippet} -->

#### Explicit mode

```python
%aimport my_module
%autoreload 1
```
<!-- {: data-highlight="%autoreload 1"} -->

#### New objects

```python
%autoreload 3
```
<!-- {: data-highlight="%autoreload 3"} -->

**Controls the scope.** Mode `1` reloads only `%aimport` modules; mode `3` also picks up new names. See [autoreload](https://ipython.readthedocs.io/en/stable/config/extensions/autoreload.html)

### Exclude a module
<!-- {: .-snippet} -->

```python
%aimport -my_module
```
<!-- {: data-highlight="%aimport -"} -->

**Skips reloading.** `%aimport` marks modules to include or exclude. See [autoreload](https://ipython.readthedocs.io/en/stable/config/extensions/autoreload.html)

### Check the limits
<!-- {: .-snippet} -->

```python
%autoreload 0
```
<!-- {: data-highlight="%autoreload 0"} -->

**Turns reloading off.** C extensions cannot reload and changed enums may not compare equal; use `%autoreload 0` before a restart. See [autoreload](https://ipython.readthedocs.io/en/stable/config/extensions/autoreload.html)
