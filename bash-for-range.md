---
title: How to loop over a range of numbers in Bash
link_title: Bash loop range
subtitle: Count between two numbers
logo: { src: /assets/logos/bash.svg }
category: Shell
layout: snippet
parent: /bash
description: 'Count from 1 to 10 with `for i in {1..10}; do echo "$i"; done`; brace expansion runs without an external command.'
last_verified_with: "Bash 5.3.20, GNU coreutils 9.12."
created_at: 2026-11-27
updated: 2026-12-28
last_verified_at: 2026-12-29
links:
  - title: Bash for loop cheatsheet
    url: /bash-for-loop
  - title: Brace expansion
    url: https://www.gnu.org/software/bash/manual/html_node/Brace-Expansion.html
---

## Ranges
<!-- {: .-snippets} -->

### Brace range
<!-- {: .-snippet} -->

```bash
for i in {1..10}; do
  echo "$i"
done
```
<!-- {: data-highlight="{1..10}"} -->

**Counts a range.** It runs from the first number to the last; brace expansion happens in the shell, so no command runs. See [brace expansion](https://www.gnu.org/software/bash/manual/html_node/Brace-Expansion.html).

### With a step
<!-- {: .-snippet} -->

```bash
for i in {0..10..2}; do
  echo "$i"
done
```
<!-- {: data-highlight="{0..10..2}"} -->

**Adds a step.** A third value sets the step, so this prints `0 2 4 6 8 10`. See [brace expansion](https://www.gnu.org/software/bash/manual/html_node/Brace-Expansion.html).

### Zero-padded
<!-- {: .-snippet} -->

```bash
for i in {01..10}; do
  echo "$i"
done
```
<!-- {: data-highlight="{01..10}"} -->

**Pads every number.** A leading zero sets the width, giving `01`, `02`, and so on. See [brace expansion](https://www.gnu.org/software/bash/manual/html_node/Brace-Expansion.html).

### Seq
<!-- {: .-snippet} -->

```bash
for i in $(seq 1 10); do
  echo "$i"
done
```
<!-- {: data-highlight="seq"} -->

**Generates a range with `seq`.** Use it when a bound is a variable, since `{1..$n}` does not expand. See [seq](https://www.gnu.org/software/coreutils/manual/html_node/seq-invocation.html).
