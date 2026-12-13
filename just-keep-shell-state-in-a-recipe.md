---
title: How to keep shell state across lines in a just recipe
link_title: Shell state across recipe lines
subtitle: Shell state
description: 'Start a recipe with `#!/usr/bin/env bash` so all its lines run in one shell and `cd` and variables persist.'
logo: { src: /assets/logos/just.svg, mono: true }
category: Build tools
layout: snippet
parent: /just
last_verified_with: "just 1.59.0."
created_at: 2026-12-14
updated: 2026-12-14
last_verified_at: 2026-12-14
links:
  - title: Shebang recipes
    url: https://just.systems/man/en/shebang-recipes.html
---

## Keeping shell state across lines
<!-- {: .-snippets} -->

### Write it as a script
<!-- {: .-snippet} -->

```just
deploy:
    #!/usr/bin/env bash
    cd app
    ./build.sh
```
<!-- {: data-highlight="#!/usr/bin/env bash"} -->

**Runs in one shell.** A shebang body is saved to a temp file and run directly. See [shebang recipes](https://just.systems/man/en/shebang-recipes.html).

### See why lines lose state
<!-- {: .-snippet} -->

```just
deploy:
    cd app
    ./build.sh
```

**Loses state per line.** Each ordinary line gets a fresh shell, so `cd` is forgotten. See [shell](https://just.systems/man/en/shell.html).

### Join lines with &&
<!-- {: .-snippet} -->

```just
deploy:
    cd app && ./build.sh
```
<!-- {: data-highlight="&&"} -->

**Chains in one line.** `&&` keeps ordinary recipes in a single shell when one line suffices. See [shell](https://just.systems/man/en/shell.html).
