---
title: How to loop over lines in a file in Bash
link_title: Bash loop lines
subtitle: Loop through a text file
logo: { src: /assets/logos/bash.svg }
category: Shell
layout: snippet
parent: /bash
description: "Use `while IFS= read -r line` with `< file.txt` to read one line per iteration, preserving leading spaces and backslashes."
last_verified_with: "Bash 5.3.20."
created_at: 2026-11-27
updated: 2026-12-29
last_verified_at: 2026-12-29
links:
  - title: Bash for loop cheatsheet
    url: /bash-for-loop
  - title: read builtin
    url: https://www.gnu.org/software/bash/manual/html_node/Bash-Builtins.html#index-read
---

## Reading lines
<!-- {: .-snippets} -->

### Read a file
<!-- {: .-snippet} -->

```bash
while IFS= read -r line; do
  echo "$line"
done < file.txt
```
<!-- {: data-highlight="IFS= read -r line"} -->

**Reads one line per iteration.** `IFS=` keeps leading spaces and `-r` keeps backslashes; see [read](https://www.gnu.org/software/bash/manual/html_node/Bash-Builtins.html#index-read).

### Lines from a variable
<!-- {: .-snippet} -->

```bash
while IFS= read -r line; do
  echo "$line"
done <<< "$text"
```
<!-- {: data-highlight='<<< "$text"'} -->

**Feeds lines from a string.** A here-string adds a newline, so a final line without one is still read. See [here strings](https://www.gnu.org/software/bash/manual/html_node/Redirections.html#Here-Strings).

### Skip blank lines
<!-- {: .-snippet} -->

```bash
while IFS= read -r line; do
  [ -n "$line" ] || continue
  echo "$line"
done < file.txt
```
<!-- {: data-highlight='[ -n "$line" ] || continue'} -->

**Ignores empty lines.** `-n` is true for a non-empty string, so `continue` skips the rest of the body; see [test](https://www.gnu.org/software/bash/manual/html_node/Bash-Conditional-Expressions.html).
