---
title: Git revisions
seo_title: Git revisions cheatsheet — refs, ranges, commits
subtitle: Revision syntax reference
logo: { set: icon-park-outline, name: list }
category: Git
last_verified_with: "Git 2.56.0."
created_at: 2015-09-10
updated: 2026-11-22
tier: t3
description: "Git revision syntax names commits by hash, reference, ancestor path or search, with range notation for git log and other commands."
intro: |
  A list of revision specifications you can use with `git log` and many other Git commands. Summarized from `gitrevisions(7)` man page.
links:
  - title: gitrevisions
    url: https://git-scm.com/docs/gitrevisions
---

### Example usages

| Example | Description |
| --- | --- |
| _`git log`_ `master...develop`  | inspect differences in branches         |
| _`git rebase -i`_ `HEAD~3`      | rebase last 3 commits                   |
| _`git reset --hard`_ `HEAD@{2}` | undo last operation that changed HEAD   |
| _`git checkout`_ `v2^{}`        | checkout the `v2` tag (not `v2` branch) |

<!-- {: .-mute-em} -->

The 3rd argument in each of these commands is a `gitrevision`. These gitrevisions can be passed to many Git commands.

See: [Specifying revisions](https://git-scm.com/docs/gitrevisions#_specifying_revisions)

### Common git revisions

| Reference                    | Description                                     |
| ---                          | ---                                             |
| _`git show`_ `dae68e1`       | sha1                                            |
| _`git show`_ `HEAD`          | reference                                       |
| _`git show`_ `v1.0.0`        | tag                                             |
| ---                          | ---                                             |
| _`git show`_ `master`        | local branch                                    |
| _`git show`_ `origin/master` | remote branch                                   |
| ---                          | ---                                             |
| _`git show`_ `master~2`      | 2 commits back from master                      |
| ---                          | ---                                             |
| _`git show`_ `master..fix`   | reachable from *fix* but not *master*           |
| _`git show`_ `master...fix`  | reachable from *fix* and *master*, but not both |

<!-- {: .-mute-em} -->

These are just the common ones, there's a lot more below! (These work in many other commands, not just `git show`.)

See: [Specifying revisions](https://git-scm.com/docs/gitrevisions#_specifying_revisions)

## Reference

### Commits

| Reference | Description |
| --- | --- |
| _`git checkout`_ `dae68e1` | sha1 |

<!-- {: .-mute-em} -->

See: [Specifying revisions](https://git-scm.com/docs/gitrevisions#_specifying_revisions)

### References

| Example                          | Description                       |
| ---                              | ---                               |
| _`git checkout`_ `HEAD`          | reference                         |
| _`git checkout`_ `master`        | branch                            |
| _`git checkout`_ `v1.0.0`        | tag                               |
| ---                              | ---                               |
| _`git checkout`_ `origin/master` | aka, *refs/remotes/origin/master* |
| _`git checkout`_ `heads/master`  | aka, *refs/heads/master*          |

<!-- {: .-mute-em} -->

See: [Specifying revisions](https://git-scm.com/docs/gitrevisions#_specifying_revisions)

### Searching back

| Example                               | Description                              |
| ---                                   | ---                                      |
| _`git checkout`_ `master@{yesterday}` | also *1 day ago*, etc                    |
| _`git checkout`_ `master@{2}`         | 2nd prior value                          |
| _`git checkout`_ `master@{push}`      | where *master* would push to             |
| ---                                   | ---                                      |
| _`git checkout`_ `master^`            | parent commit                            |
| _`git checkout`_ `master^2`           | 2nd parent, eg, what it merged           |
| _`git checkout`_ `master~5`           | 5 parents back                           |
| _`git checkout`_ `master^0`           | this commit; disambiguates from tags     |
| ---                                   | ---                                      |
| _`git checkout`_ `v0.99.8^{tag}`      | can be *commit*, *tag*, *tree*, *object* |
| _`git checkout`_ `v0.99.8^{}`         | defaults to *{tag}*                      |
| ---                                   | ---                                      |
| _`git checkout`_ `":/fix bug"`        | searches commit messages                 |

<!-- {: .-mute-em} -->

See: [Specifying revisions](https://git-scm.com/docs/gitrevisions#_specifying_revisions)

### Other

| Example | Description |
| --- | --- |
| `HEAD:README` | ...          |
| `0:README`    | (0 to 3) ... |

See: [Specifying revisions](https://git-scm.com/docs/gitrevisions#_specifying_revisions)

## Ranges

### Ranges

| Example | Description |
| --- | --- |
| _`git log`_ `master`       | reachable parents from master                   |
| _`git log`_ `^master`      | exclude reachable parents from master           |
| _`git log`_ `master..fix`  | reachable from *fix* but not *master*           |
| _`git log`_ `master...fix` | reachable from *fix* and *master*, but not both |
| _`git log`_ `HEAD^@`       | parents of *HEAD*                               |
| _`git log`_ `HEAD^!`       | *HEAD*, then excluding parents's ancestors      |
| _`git log`_ `HEAD^{:/fix}` | search previous *HEAD*s matching criteria       |

<!-- {: .-mute-em} -->

See: [Specifying ranges](https://git-scm.com/docs/gitrevisions#_specifying_ranges)

### Ranges illustration

```mermaid
flowchart LR
  accTitle: Ranges illustration
  accDescr: fix branches from A; master continues E, F, G.
  A["`**A**`"] --> E["`**E**`"] --> F["`**F**`"]
  F --> G["`**G**<br>master`"]
  A --> B["`**B**`"] --> C["`**C**`"]
  C --> D["`**D**<br>fix`"]
```

#### Examples

| Example | Description |
| --- | --- |
| _`git log`_ `master..fix`  | BCD         |
| _`git log`_ `master...fix` | BCD and EFG |

<!-- {: .-mute-em} -->

See: [Specifying ranges](https://git-scm.com/docs/gitrevisions#_specifying_ranges)

## References

* [Git Tools - Revision Selection](https://www.kernel.org/pub/software/scm/git/docs/gitrevisions.html) _(git-scm.com)_
* [gitrevisions(7)](https://www.kernel.org/pub/software/scm/git/docs/gitrevisions.html) _(kernel.org)_
