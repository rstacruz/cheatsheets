---
title: Perl-pie
seo_title: Perl-pie cheatsheet — replace, backreferences
description: Perl one-liners edit files in place with search and replace across many files. Back-referencing patterns and inline substitution are shown.
subtitle: In-place file editing
logo: { set: icon-park-outline, name: edit }
category: CLI
intro: |
  Use `perl` to search and replace across many files.
links:
  - title: perlrun
    url: https://perldoc.perl.org/perlrun
tier: t3
last_verified_with: "Perl 5.44.0."
created_at: 2015-12-20
updated: 2026-11-25
---

### Search and replace

```sh
perl -p -i -e 's/hello/hola/g' *.txt
```
<!-- {: data-highlight="perl -p -i -e"} -->

See: [perlrun -p](https://perldoc.perl.org/perlrun#-p)

### Back-referencing

```sh
# '@include align-items(center);' => 'align-items: center;'
perl -p -i -e "s/\@include (align-items)\((.*)\);/\1: \2;/g"
```
<!-- {: data-highlight="\1: \2"} -->

Use `\1`, `\2` to reinsert capture groups.

See: [Capture groups](https://perldoc.perl.org/perlre#Capture-groups)
