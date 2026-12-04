---
title: How to turn on strict mypy
link_title: Strict mypy
subtitle: Check every annotated function
category: Python
layout: snippet
parent: /python-typing
description: 'Set `strict = true` under `[tool.mypy]` in `pyproject.toml`, then run `mypy` to check the listed paths.'
created_at: 2026-12-04
updated: 2026-12-04
last_verified_with: "mypy 2.4.1."
links:
  - title: mypy configuration
    url: https://mypy.readthedocs.io/en/stable/config_file.html
  - title: Python typing cheatsheet
    url: /python-typing
---

## Strict checking
<!-- {: .-snippets} -->

### Turn it on
<!-- {: .-snippet} -->

#### pyproject.toml

```toml
[tool.mypy]
strict = true
files = ["src", "tests"]
```
<!-- {: data-highlight="strict = true"} -->

#### Terminal

```bash
mypy
```

**Checks every listed path.** Strict mode enables untyped-def warnings and more. See [mypy strict](https://mypy.readthedocs.io/en/stable/command_line.html#cmdoption-mypy-strict).

### Run the checker
<!-- {: .-snippet} -->

```bash
mypy
mypy src/app.py
mypy --strict src/
```
<!-- {: data-highlight="mypy --strict"} -->

**Fails on errors.** Each command exits non-zero when a check fails. See [mypy command line](https://mypy.readthedocs.io/en/stable/command_line.html).

### Relax one module
<!-- {: .-snippet} -->

```toml
[[tool.mypy.overrides]]
module = "tests.*"
disallow_untyped_defs = false
```
<!-- {: data-highlight="disallow_untyped_defs = false"} -->

**Keeps tests loose.** Overrides replace checks for matching modules. See [mypy overrides](https://mypy.readthedocs.io/en/stable/config_file.html#per-module-and-global-options).
