---
title: How to ignore a Brakeman warning
link_title: Ignore a Brakeman warning
subtitle: Manage false positives
logo: { set: icon-park-outline, name: shield }
category: Rails
layout: snippet
parent: /brakeman
description: 'Run `brakeman -I` to review warnings interactively, or add a `fingerprint` and `note` to `config/brakeman.ignore`.'
last_verified_with: "Brakeman 8.1.1."
created_at: 2026-12-08
updated: 2026-12-08
links:
  - title: Ignoring false positives
    url: https://brakemanscanner.org/docs/ignoring_false_positives/
  - title: Options source
    url: https://github.com/presidentbeef/brakeman/blob/main/lib/brakeman/options.rb
---

## Ignore warnings
<!-- {: .-snippets} -->

### Ignore interactively
<!-- {: .-snippet} -->

```bash
brakeman -I
```
<!-- {: data-highlight="-I"} -->

**Steps through every warning.** Press `i` to ignore a warning, or `n` to ignore it with a note; saving writes `config/brakeman.ignore`. See [Ignoring false positives](https://brakemanscanner.org/docs/ignoring_false_positives/).

### Ignore by fingerprint
<!-- {: .-snippet} -->

```json
{
  "ignored_warnings": [
    {
      "fingerprint": "<fingerprint>",
      "note": "Reviewed: parameterized query"
    }
  ]
}
```
<!-- {: data-highlight="fingerprint; note"} -->

**Pins one warning by fingerprint.** Copy the hash from a JSON report and record why the finding is safe. See [Ignoring false positives](https://brakemanscanner.org/docs/ignoring_false_positives/).

### Use a custom ignore file
<!-- {: .-snippet} -->

```bash
brakeman -i config/ci.ignore
```
<!-- {: data-highlight="-i config/ci.ignore"} -->

**Loads a specific file.** Brakeman reads `config/brakeman.ignore` by default; `-i` overrides that path. See [Ignoring false positives](https://brakemanscanner.org/docs/ignoring_false_positives/).

### Require notes in CI
<!-- {: .-snippet} -->

```bash
brakeman --ensure-ignore-notes
```
<!-- {: data-highlight="--ensure-ignore-notes"} -->

**Fails on undocumented ignores.** Every ignored warning needs a note before the scan passes. See [Options source](https://github.com/presidentbeef/brakeman/blob/main/lib/brakeman/options.rb).

### Drop obsolete entries
<!-- {: .-snippet} -->

```bash
brakeman --ensure-no-obsolete-ignore-entries
```
<!-- {: data-highlight="--ensure-no-obsolete-ignore-entries"} -->

**Fails on stale ignore entries.** A fingerprint that no longer matches a warning is reported for cleanup. See [Options source](https://github.com/presidentbeef/brakeman/blob/main/lib/brakeman/options.rb).
