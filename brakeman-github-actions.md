---
title: How to run Brakeman in GitHub Actions
link_title: Run Brakeman in GitHub Actions
subtitle: Scan Rails apps in CI
logo: { set: icon-park-outline, name: shield }
category: Rails
layout: snippet
parent: /brakeman
description: 'Use `bundle exec brakeman --format github --no-pager` to turn findings into GitHub Actions annotations on a pull request.'
last_verified_with: "Brakeman 8.1.1."
created_at: 2026-12-08
updated: 2026-12-08
links:
  - title: GitHub Actions format
    url: https://github.com/presidentbeef/brakeman/pull/1580
  - title: Uploading SARIF files
    url: https://docs.github.com/en/code-security/how-tos/find-and-fix-code-vulnerabilities/integrate-with-existing-tools/upload-sarif-file
---

## GitHub Actions
<!-- {: .-snippets} -->

### Annotate findings
<!-- {: .-snippet} -->

```yaml
- uses: actions/checkout@v4
- uses: ruby/setup-ruby@v1
  with:
    bundler-cache: true
- run: >-
    bundle exec brakeman
    --format github --no-pager
```
<!-- {: data-highlight="--format github"} -->

**Creates inline annotations.** The formatter emits workflow commands that appear on the pull request. See [GitHub Actions format](https://github.com/presidentbeef/brakeman/pull/1580).

### Report without failing CI
<!-- {: .-snippet} -->

```yaml
- run: >-
    bundle exec brakeman
    --format github --no-pager
    --no-exit-on-warn
```
<!-- {: data-highlight="--no-exit-on-warn"} -->

**Keeps warnings non-blocking.** By default a warning exits 3; this flag leaves the step green. See [Automation](https://brakemanscanner.org/docs/automation/).

### Upload SARIF results
<!-- {: .-snippet} -->

```yaml
- run: >-
    bundle exec brakeman
    -f sarif -o results.sarif
- if: always()
  uses: github/codeql-action/upload-sarif@v4
  with:
    sarif_file: results.sarif
```
<!-- {: data-highlight="-f sarif"} -->

**Publishes code scanning alerts.** Use `if: always()` because Brakeman exits 3 when warnings exist; the job needs `security-events: write` permission. See [Uploading SARIF files](https://docs.github.com/en/code-security/how-tos/find-and-fix-code-vulnerabilities/integrate-with-existing-tools/upload-sarif-file).
