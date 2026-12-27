---
title: How to build Rattle without proofs
link_title: Rattle unproved build
subtitle: Iterate without waiting
category: C-like
layout: snippet
parent: /rattle
logo: { set: icon-park-outline, name: certificate }
description: "Set `proved = False` in a Bazel target to skip proofs, use `.dev` targets to recheck changed items, and run a normal build for the final verdict."
last_verified_with: "Rattle research preview."
created_at: 2026-12-24
updated: 2026-12-27
links:
  - title: Building without proofs
    url: https://github.com/anthropics/rattle/blob/main/rattle/README.md#building-without-proofs
  - title: Rattle skill
    url: https://github.com/anthropics/rattle/blob/main/skills/rattle/SKILL.md
---

## Build without proofs
<!-- {: .-snippets} -->

### Skip a target's proofs
<!-- {: .-snippet} -->

```python
rattle_binary(
    name = "bench",
    deps = ["@rattle//library/std"],
    proved = False,
    o3 = True,
)
```
<!-- {: data-highlight="proved = False"} -->

**Build a target without proofs.** `proved = False` skips this crate's and its dependencies' proofs. No guarantees hold, even for safe code. See [Bazel rules](https://github.com/anthropics/rattle/blob/main/rattle/bazel/rules.bzl).

### Recheck changes only
<!-- {: .-snippet} -->

```sh
bazel run //sift:sift.dev
bazel run //sift:sift.dev -- --only small
```
<!-- {: data-highlight="bazel run //sift:sift.dev"} -->

**Use `.dev` while editing.** It rechecks changed items, prints goals, and skips tests; `--only` narrows to one function. A normal build gives the verdict. See [Guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md#setting-up-a-crate).

### Finish with a verdict
<!-- {: .-snippet} -->

```sh
bazel build //sift:sift
```
<!-- {: data-highlight="bazel build"} -->

**Finish with a proved build.** Never weaken a contract or mark a crate unproved to hide a failing proof; unproved builds are for iteration. See [Rattle skill](https://github.com/anthropics/rattle/blob/main/skills/rattle/SKILL.md#the-loop).
