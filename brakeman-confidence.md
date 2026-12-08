---
title: How to filter Brakeman warnings by confidence
link_title: Filter Brakeman warnings
subtitle: Focus on likely issues
logo: { set: icon-park-outline, name: shield }
category: Rails
layout: snippet
parent: /brakeman
description: 'Run `brakeman -w3` for high-confidence findings; `brakeman -w2` adds medium, and `brakeman -w1` shows all warnings.'
last_verified_with: "Brakeman 8.1.1."
created_at: 2026-12-08
updated: 2026-12-08
links:
  - title: Confidence levels
    url: https://brakemanscanner.org/docs/options/#confidence-levels
  - title: Options reference
    url: https://github.com/presidentbeef/brakeman/blob/main/OPTIONS.md
---

## Confidence
<!-- {: .-snippets} -->

### Show high-confidence findings
<!-- {: .-snippet} -->

```bash
brakeman -w3
```
<!-- {: data-highlight="-w3"} -->

#### Output

```text
Security Warnings: 1
```

**Shows high-confidence findings only.** The sample app has one High XSS warning. See [Confidence levels](https://brakemanscanner.org/docs/options/#confidence-levels).

### Include medium findings
<!-- {: .-snippet} -->

```bash
brakeman -w2
```
<!-- {: data-highlight="-w2"} -->

#### Output

```text
Security Warnings: 3
```

**Includes medium-confidence findings.** Weak warnings are dropped; the sample app keeps three warnings. See [Confidence levels](https://brakemanscanner.org/docs/options/#confidence-levels).

### Show every confidence level
<!-- {: .-snippet} -->

```bash
brakeman -w1
```
<!-- {: data-highlight="-w1"} -->

#### Output

```text
Security Warnings: 3
```

**Shows all confidence levels.** The sample has no Weak warnings, so the count matches `-w2`; this is also Brakeman's default. See [Options reference](https://github.com/presidentbeef/brakeman/blob/main/OPTIONS.md).
