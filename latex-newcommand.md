---
title: How to define a custom LaTeX command
link_title: LaTeX custom command
subtitle: Macros with arguments
category: Markup
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: Defining new commands
    url: https://www.overleaf.com/learn/latex/Defining_new_commands_and_environments
  - title: LaTeX macros guide
    url: https://www.overleaf.com/learn/latex/Macros
---

## Custom commands
<!-- {: .-snippets} -->

### Define a shortcut
<!-- {: .-snippet} -->

```latex
\usepackage{amssymb}
\newcommand{\R}{\mathbb{R}}
```
<!-- {: data-highlight="\newcommand"} -->

**Names a reusable snippet.** `\R` now expands to the blackboard-bold real numbers. See [Defining new commands](https://www.overleaf.com/learn/latex/Defining_new_commands_and_environments)

### Add an argument
<!-- {: .-snippet} -->

```latex
\newcommand{\grad}[1]{\nabla #1}
$\grad{f}$
```
<!-- {: data-highlight="[1]"} -->

**Takes one argument.** `[1]` declares the count; `#1` is replaced with the caller's value. See [Defining new commands](https://www.overleaf.com/learn/latex/Defining_new_commands_and_environments)

### Give a default
<!-- {: .-snippet} -->

```latex
\newcommand{\diff}[2][d]{#1#2}
$\diff{x}$ and $\diff[\delta]{x}$
```
<!-- {: data-highlight="[2][d]"} -->

**Makes an optional argument.** `[2][d]` means two arguments, with `d` as the first default. See [Defining new commands](https://www.overleaf.com/learn/latex/Defining_new_commands_and_environments)

### Redefine safely
<!-- {: .-snippet} -->

```latex
\providecommand{\R}{R}
\renewcommand{\R}{\mathbb{R}}
```
<!-- {: data-highlight="\renewcommand"} -->

**Replaces an existing definition.** `\providecommand` defines the name only if it is still free. See [Defining new commands](https://www.overleaf.com/learn/latex/Defining_new_commands_and_environments)
