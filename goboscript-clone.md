---
title: How to create clones in Goboscript
link_title: Create Goboscript clones
subtitle: Clone sprites and remove them
logo: { src: /assets/logos/goboscript.svg }
category: C-like
layout: snippet
parent: /goboscript
description: "Call `clone` to copy the current sprite, run clone-only code in `onclone { ... }`, and remove each clone with `delete_this_clone`."
created_at: 2026-12-18
updated: 2026-12-18
last_verified_with: "goboscript 3.3.0 (6b93056)."
links:
  - title: Control blocks
    url: https://aspiz.uk/goboscript/docs/language/blocks/control.html
  - title: Hat blocks
    url: https://aspiz.uk/goboscript/docs/language/hat-blocks.html
---

## Clones
<!-- {: .-snippets} -->

### Create clones
<!-- {: .-snippet} -->

```goboscript
onflag {
    repeat 5 {
        clone;
        wait 0.2;
    }
}
```
<!-- {: data-highlight="clone"} -->

**Copies the current sprite.** Each call creates one clone, up to Scratch's clone limit. See [Control blocks](https://aspiz.uk/goboscript/docs/language/blocks/control.html).

### Run clone code
<!-- {: .-snippet} -->

```goboscript
onclone {
    set_x random(-200, 200);
    show;
}
```
<!-- {: data-highlight="onclone"} -->

**Runs only in clones.** The original sprite skips `onclone`; each clone gets its own position. See [Hat blocks](https://aspiz.uk/goboscript/docs/language/hat-blocks.html).

### Delete a clone
<!-- {: .-snippet} -->

```goboscript
onclone {
    wait 2;
    delete_this_clone;
}
```
<!-- {: data-highlight="delete_this_clone"} -->

**Removes the clone.** The original sprite keeps running and is untouched. See [Control blocks](https://aspiz.uk/goboscript/docs/language/blocks/control.html).
