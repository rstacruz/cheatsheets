---
title: How to find Shannon reports and findings
link_title: Find Shannon reports
subtitle: Locate Shannon scan reports
description: 'Find `Security-Assessment-Report.md` and `report.sarif` at the workspace root; only exploits Shannon reproduced appear in a pentest report.'
layout: snippet
category: Security
parent: /shannon
last_verified_with: "Shannon CLI 3.7.0."
created_at: 2026-12-17
updated: 2026-12-17
last_verified_at: 2026-12-17
links:
  - title: Source build and CLI commands
    url: https://keygraph.io/docs/how-to/source-build/
  - title: Configuration
    url: https://keygraph.io/docs/how-to/configuration/
---

## Reading the report
<!-- {: .-snippets} -->

### Locate the reports
<!-- {: .-snippet} -->

```text
~/.shannon/workspaces/q1-audit/
  Security-Assessment-Report.pdf
  Security-Assessment-Report.md
  report.sarif
```
<!-- {: data-highlight="Security-Assessment-Report"} -->

**Reports sit at the root.** Run internals, logs, and prompts live under `.shannon/`. See [Source build and CLI](https://keygraph.io/docs/how-to/source-build/).

### Confirm SARIF output
<!-- {: .-snippet} -->

```bash
ls ~/.shannon/workspaces/q1-audit/report.sarif
```
<!-- {: data-highlight="report.sarif"} -->

**Confirms the file exists.** Exploit runs emit SARIF 2.1.0 by default; open it in your code-scanning tool. See [Configuration](https://keygraph.io/docs/how-to/configuration/).

### Set the report output directory
<!-- {: .-snippet} -->

```bash
npx @keygraph/shannon@latest \
  start -u https://example.com \
  -r /path/to/repo -o ./my-reports
```
<!-- {: data-highlight="-o ./my-reports"} -->

**Applies to the next run.** `-o` places the final reports in a custom directory when the scan completes. See [CLI commands](https://keygraph.io/docs/reference/cli/).
