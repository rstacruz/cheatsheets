---
title: How to export Brakeman results as JSON
link_title: Export Brakeman JSON report
subtitle: Stable automation output
logo: { set: icon-park-outline, name: shield }
category: Rails
layout: snippet
parent: /brakeman
description: 'Run `brakeman -o report.json` to write a stable machine-readable report, then use `--compare old_report.json` to diff scans.'
last_verified_with: "Brakeman 8.1.1."
created_at: 2026-12-08
updated: 2026-12-08
links:
  - title: Automation
    url: https://brakemanscanner.org/docs/automation/
  - title: Output options
    url: https://brakemanscanner.org/docs/options/#output-options
---

## JSON reports
<!-- {: .-snippets} -->

### Write a JSON report
<!-- {: .-snippet} -->

```bash
brakeman -o report.json
```
<!-- {: data-highlight="-o report.json"} -->

**Writes a stable report.** The extension selects JSON; `-f json -o report` is equivalent. See [Automation](https://brakemanscanner.org/docs/automation/).

### Read warning fields
<!-- {: .-snippet} -->

```bash
jq -r '.warnings[] | [.confidence,
  .warning_type] | join(" ")' report.json
```
<!-- {: data-highlight=".warnings[]"} -->

#### Output

```text
Medium SQL Injection
Medium SQL Injection
High Cross-Site Scripting
```

**Prints each warning's fields.** JSON exposes `confidence`, `warning_type`, and `fingerprint` for every finding. See [Automation](https://brakemanscanner.org/docs/automation/).

### Compare two scans
<!-- {: .-snippet} -->

```bash
brakeman --compare old_report.json \
  -o diff.json
```
<!-- {: data-highlight="--compare"} -->

**Diffs scans by fingerprint.** The JSON output has `fixed` and `new` warning lists plus an `obsolete` list of ignore fingerprints. See [Output options](https://brakemanscanner.org/docs/options/#output-options).

### Write several formats
<!-- {: .-snippet} -->

```bash
brakeman -o report.json -o report.html
```
<!-- {: data-highlight="-o report.json -o report.html"} -->

**Writes two reports at once.** Each `-o` picks its format from the file extension. See [Output options](https://brakemanscanner.org/docs/options/#output-options).
