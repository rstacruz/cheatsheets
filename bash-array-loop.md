---
title: How to loop over a Bash array
link_title: Bash array loop
subtitle: Iterate arrays safely
logo: { src: /assets/logos/bash.svg }
category: CLI
layout: snippet
parent: /bash
description: "Use `${fruits[@]}` in a `for` loop to iterate array values; quote the expansion to keep element spaces intact."
last_verified_with: "Bash 5.3.20."
created_at: 2026-11-23
updated: 2026-11-23
last_verified_at: 2026-12-29
links:
  - title: Bash arrays
    url: https://www.gnu.org/software/bash/manual/html_node/Arrays.html
  - title: Bash for loop
    url: /bash-for-loop
---

## Looping
<!-- {: .-snippets} -->

### Values
<!-- {: .-snippet} -->

```bash
fruits=("apple" "banana" "cherry")
for fruit in "${fruits[@]}"; do
  echo "$fruit"
done
```
<!-- {: data-highlight="${fruits[@]}"} -->

#### Output

```text
apple
banana
cherry
```

**Loops over array values safely.** Quoting `"${fruits[@]}"` keeps one element per iteration, even when values contain spaces; see [arrays](https://www.gnu.org/software/bash/manual/html_node/Arrays.html).

### Indices
<!-- {: .-snippet} -->

```bash
for i in "${!fruits[@]}"; do
  echo "$i: ${fruits[$i]}"
done
```
<!-- {: data-highlight="${!fruits[@]}"} -->

#### Output

```text
0: apple
1: banana
2: cherry
```

**Loops over array indices.** `!` expands to the indices, which is useful when the position matters; see [arrays](https://www.gnu.org/software/bash/manual/html_node/Arrays.html).

### C-style loop
<!-- {: .-snippet} -->

```bash
for ((i = 0; i < ${#fruits[@]}; i++)); do
  echo "${fruits[i]}"
done
```
<!-- {: data-highlight="${#fruits[@]}"} -->

**Loops with a numeric index.** `${#array[@]}` is the array length; this form is handy when you need the index. See [arrays](https://www.gnu.org/software/bash/manual/html_node/Arrays.html).
