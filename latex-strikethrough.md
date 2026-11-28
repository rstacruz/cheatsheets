---
title: How to strike through text in LaTeX
link_title: LaTeX strikethrough
subtitle: Text and math marks
category: Markup
layout: snippet
created_at: 2026-11-29
updated: 2026-11-29
links:
  - title: ulem documentation
    url: https://ctan.org/pkg/ulem
  - title: cancel documentation
    url: https://ctan.org/pkg/cancel
---

## Strikethrough
<!-- {: .-snippets} -->

### Strike text
<!-- {: .-snippet} -->

```latex
\usepackage[normalem]{ulem}
\sout{deleted text}
```
<!-- {: data-highlight="\sout"} -->

**Strikes out text.** `normalem` keeps `\emph` italic instead of replacing it with a wave. See [ulem documentation](https://ctan.org/pkg/ulem)

### Strike math
<!-- {: .-snippet} -->

```latex
\usepackage{cancel}
$x + \cancel{y} = z$
```
<!-- {: data-highlight="\cancel"} -->

**Cancels a math term.** `cancel` draws a diagonal line; `\bcancel` and `\xcancel` change its shape. See [cancel documentation](https://ctan.org/pkg/cancel)

### Wavy underline
<!-- {: .-snippet} -->

```latex
\underline{plain} and \uwave{wavy}
```
<!-- {: data-highlight="\uwave"} -->

**Adds a wavy mark.** `\uwave` comes from `ulem`; `\underline` is built in. See [ulem documentation](https://ctan.org/pkg/ulem)
