---
title: Brakeman
subtitle: Rails security scanner
logo: { set: icon-park-outline, name: shield }
category: Rails
created_at: 2026-12-08
updated: 2026-12-08
last_verified_at: 2026-12-08
last_verified_with: "Brakeman 8.1.1."
tier: t2
fragments:
  - "brakeman"
  - "brakeman -p"
  - "brakeman -w3"
  - "-f json"
  - "-o report.json"
  - "-o report.html"
  - "-q"
  - "--no-pager"
  - "-I"
  - "-i config/"
  - "fingerprint"
  - "note:"
  - "ignored_warnings"
  - "--format github"
  - "::warning file="
  - "exit code 3"
  - "-t SQL"
  - "-A"
keywords:
  - Brakeman cheatsheet
  - brakeman ignore file
  - Brakeman confidence levels
  - Brakeman JSON report
intro: |
  [Brakeman](https://brakemanscanner.org/) statically scans Rails code for security vulnerabilities. This reference covers scans, reports, confidence, ignore files, and CI.
links:
  - title: Brakeman documentation
    url: https://brakemanscanner.org/docs/
  - title: Options reference
    url: https://brakemanscanner.org/docs/options/
  - title: Automation and exit codes
    url: https://brakemanscanner.org/docs/automation/
---

## Getting started

### Install

```bash
gem install brakeman
```

#### In a Gemfile

```ruby
gem "brakeman"
```

Bundler installs it with `bundle install`.

See: [Quickstart](https://brakemanscanner.org/docs/quickstart/)

### Scan a Rails app

```bash
brakeman
brakeman path/to/app
brakeman -p path/to/app -q
```
<!-- {: data-highlight="brakeman"} -->

Brakeman scans the current directory by default. `-p` sets the app path; `-q` suppresses progress notes, but the report still goes to stdout.

See: [Quickstart](https://brakemanscanner.org/docs/quickstart/#run-brakeman)

### Read the report

```text
Confidence: High
Category: Cross-Site Scripting
Check: CrossSiteScripting
Message: Unescaped parameter value
Code: params[:q]
File: app/views/users/index.html.erb
Line: 1
```

Each warning shows its confidence, check, and location. Fix High findings first, then work down.

See: [Remediation](https://brakemanscanner.org/docs/quickstart/#remediation)

## Scan options

### Filter by confidence

```bash
brakeman -w1
brakeman -w2
brakeman -w3
```
<!-- {: data-highlight="-w1; -w2; -w3"} -->

#### Levels

| Flag  | Warnings shown          |
| ----- | ----------------------- |
| `-w1` | High, Medium, and Weak  |
| `-w2` | High and Medium         |
| `-w3` | High only               |

Confidence estimates how certain a warning is, not how severe the bug is.

See: [Confidence levels](https://brakemanscanner.org/docs/options/#confidence-levels)

### Choose an output format

```bash
brakeman -f json -o report.json
brakeman -o report.html
```
<!-- {: data-highlight="-f json; -o report.json"} -->

#### Formats

| Value      | Report                  |
| ---------- | ----------------------- |
| `text`     | Terminal text (default) |
| `html`     | Browsable HTML          |
| `json`     | Stable machine-readable |
| `csv`      | Spreadsheet rows        |
| --- | ---                     |
| `junit`    | JUnit XML               |
| `markdown` | Markdown report         |
| `sarif`    | Code scanning           |
| `github`   | Actions annotations     |

`-o` infers the format from the file extension; `-f` sets it explicitly. Repeat `-o` to write several reports in one scan.


See: [Output options](https://brakemanscanner.org/docs/options/#output-options)

### Run selected checks

```bash
brakeman -t SQL
brakeman -x SQL
brakeman -A
```
<!-- {: data-highlight="-t; -x; -A"} -->

`-t` runs only the named checks, `-x` skips them, and `-A` adds optional checks. The `Check` prefix is optional.

See: [Scanning options](https://brakemanscanner.org/docs/options/#scanning-options)

### Skip files

```bash
brakeman --skip-files app/assets/,spec/
brakeman --only-files app/controllers/
```
<!-- {: data-highlight="--skip-files; --only-files"} -->

Directories are app-relative and must end in `/`. Brakeman analyzes the whole program, so skipping files can change other results.

See: [Scanning options](https://brakemanscanner.org/docs/options/#scanning-options)

## Ignore warnings

### Create an ignore file

```bash
brakeman -I
brakeman -i config/ci.ignore
```
<!-- {: data-highlight="-I; -i config/ci.ignore"} -->

`-I` steps through warnings and saves the default `config/brakeman.ignore`. `-i` loads a different file.

See: [Ignoring false positives](https://brakemanscanner.org/docs/ignoring_false_positives/)

### Ignore by fingerprint

```json
{
  "ignored_warnings": [
    {
      "fingerprint": "<sha256-from-json-report>",
      "note": "Reviewed: sanitized by helper"
    }
  ]
}
```
<!-- {: data-highlight="ignored_warnings; fingerprint; note"} -->

Copy the 64-character fingerprint from a JSON report into the entry; the note records why the warning is safe.

See: [Ignoring false positives](https://brakemanscanner.org/docs/ignoring_false_positives/)

### Validate ignore entries

```bash
brakeman --ensure-ignore-notes
brakeman --ensure-no-obsolete-ignore-entries
```
<!-- {: data-highlight="--ensure-ignore-notes; --ensure-no-obsolete-ignore-entries"} -->

`--ensure-ignore-notes` fails on a missing note; `--ensure-no-obsolete-ignore-entries` fails on an entry that no longer matches.

See: [Options source](https://github.com/presidentbeef/brakeman/blob/main/lib/brakeman/options.rb)

## CI and automation

### Control the exit code

```bash
brakeman
brakeman --no-exit-on-warn
brakeman --no-exit-on-error
```
<!-- {: data-highlight="--no-exit-on-warn; --no-exit-on-error"} -->

#### Exit codes

| Code  | Meaning                       |
| ----- | ----------------------------- |
| `0`   | Clean scan                    |
| `1`   | Unhandled exception           |
| `3`   | Warnings reported             |
| `4`   | Path is not a Rails app       |
| --- | ----------------------------- |
| `5`   | Newer Brakeman with `--ensure-latest`           |
| `6`   | Non-existent checks specified                   |
| `7`   | Recoverable scan errors                         |
| `8`   | Empty note with `--ensure-ignore-notes`         |
| `9`   | Obsolete entry with `--ensure-no-obsolete-ignore-entries` |
| --- | ----------------------------- |
| `255` | Non-recoverable failure       |

Warnings and scan errors fail a scan by default; an exit code 3 means warnings were found.

See: [Automation](https://brakemanscanner.org/docs/automation/)

### Annotate pull requests

```bash
bundle exec brakeman --format github --no-pager
```
<!-- {: data-highlight="--format github"} -->

The `github` format prints `::warning file=...,line=...::` workflow commands that become pull-request annotations. Warnings still produce exit code 3.

See: [Run Brakeman in GitHub Actions](./brakeman-github-actions), [workflow commands](https://docs.github.com/en/actions/reference/workflow-commands-for-github-actions#setting-a-warning-message)

### Export and compare JSON

```bash
brakeman -o report.json
brakeman --compare old_report.json -o diff.json
```
<!-- {: data-highlight="--compare"} -->

JSON is the stable format for automation. `--compare` takes an earlier JSON report and emits `fixed` and `new` warnings plus an `obsolete` list of ignore fingerprints.

See: [Automation](https://brakemanscanner.org/docs/automation/)
