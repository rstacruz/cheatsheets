---
title: How to install Lean 4
link_title: Install Lean 4
subtitle: VS Code or elan
description: 'Install the Lean 4 extension in VS Code, or run `curl https://elan.lean-lang.org/elan-init.sh -sSf | sh` to put `lean` and `lake` on your PATH.'
layout: snippet
parent: /lean
category: Others
logo: { set: icon-park-outline, name: check-one }
created_at: 2026-12-08
updated: 2026-12-08
last_verified_with: "Lean 4.35.0."
links:
  - title: Install Lean
    url: https://lean-lang.org/install/
  - title: elan
    url: https://github.com/leanprover/elan
  - title: Lean cheatsheet
    url: /lean
---

## Installing Lean
<!-- {: .-snippets} -->

### Install the extension
<!-- {: .-snippet} -->

```bash
code --install-extension leanprover.lean4
```

**Installs the VS Code extension.** It downloads Lean and configures each project you open. See [Install Lean](https://lean-lang.org/install/).

### Install from the terminal
<!-- {: .-snippet} -->

```bash
curl https://elan.lean-lang.org/elan-init.sh \
  -sSf | sh
source "$HOME/.elan/env"
```

**Installs elan, the version manager.** `elan` puts `lean` and `lake` on your PATH; `source` loads them in the current shell. See [elan](https://github.com/leanprover/elan).

### Check the install
<!-- {: .-snippet} -->

```text
#eval 1 + 1
-- 2
```
<!-- {: data-highlight="#eval"} -->

**Prints the result.** Open a project folder and save a `.lean` file; the Infoview shows the value. See [Installing Lean](https://lean-lang.org/install/manual).
