---
title: How to enable Bash strict mode
link_title: Bash strict mode
subtitle: Fail fast in shell scripts
logo: { src: /assets/logos/bash.svg }
category: CLI
layout: snippet
parent: /bash
description: "Run `set -euo pipefail` to exit on errors, reject unset variables, and catch failures in pipelines."
last_verified_with: "Bash 5.3.20."
created_at: 2026-11-23
updated: 2026-12-29
last_verified_at: 2026-12-29
links:
  - title: Bash set builtin
    url: https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html
  - title: Bash for loop
    url: /bash-for-loop
---

## Strict mode
<!-- {: .-snippets} -->

### Enable checks
<!-- {: .-snippet} -->

```bash
set -euo pipefail
```
<!-- {: data-highlight="-euo pipefail"} -->

**Enables strict checks.** `-e` exits on errors, `-u` rejects unset variables, and `-o pipefail` catches pipeline failures. See [set](https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html).

### Catch errors
<!-- {: .-snippet} -->

```bash
set -Eeuo pipefail
trap 'echo "error on line $LINENO" >&2' ERR
```
<!-- {: data-highlight="ERR"} -->

**Adds an error trap.** It reports line numbers; `-E` makes the `ERR` trap fire inside functions and subshells. See [trap](https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html#index-trap).

### Safer word splitting
<!-- {: .-snippet} -->

```bash
IFS=$'\n\t'
```
<!-- {: data-highlight="IFS"} -->

**Restricts word splitting.** `IFS` becomes newline and tab, removing spaces from splitting. See [IFS](https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Variables.html#index-IFS).
