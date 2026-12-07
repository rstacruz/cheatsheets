---
title: How to handle Brakeman exit codes
link_title: Handle Brakeman exit codes
subtitle: Keep CI steps meaningful
logo: { set: icon-park-outline, name: shield }
category: Rails
layout: snippet
parent: /brakeman
description: 'Use `brakeman --no-exit-on-warn` to report findings without failing when warnings are found (exit code 3).'
last_verified_with: "Brakeman 8.1.1."
created_at: 2026-12-08
updated: 2026-12-08
links:
  - title: Automation and exit codes
    url: https://brakemanscanner.org/docs/automation/
  - title: Options reference
    url: https://github.com/presidentbeef/brakeman/blob/main/OPTIONS.md
---

## Exit codes
<!-- {: .-snippets} -->

### Allow warnings in a shell step
<!-- {: .-snippet} -->

```bash
brakeman -q || test $? -eq 3
```
<!-- {: data-highlight="test $? -eq 3"} -->

**Ignores the warning exit code.** Codes 1 and 4 still fail the step because they signal a scan problem. See [Automation](https://brakemanscanner.org/docs/automation/).

### Let warnings and errors pass
<!-- {: .-snippet} -->

```bash
brakeman --no-exit-on-warn \
  --no-exit-on-error
```
<!-- {: data-highlight="--no-exit-on-warn; --no-exit-on-error"} -->

**Keeps warnings and errors non-blocking.** Warnings and scan errors stop failing the command; fatal exits such as 4 still do. See [Options reference](https://github.com/presidentbeef/brakeman/blob/main/OPTIONS.md).

