---
title: GNU grep
subtitle: Pattern search utility
logo: { set: icon-park-outline, name: search }
category: CLI
created_at: 2021-09-26
updated: 2026-12-06
last_verified_at: 2026-12-06
last_verified_with: "GNU grep 3.12."
tier: t3
intro: |
  [GNU grep](https://www.gnu.org/software/grep/) searches files with regular expressions. This sheet covers options, patterns, and common examples.
links:
  - title: GNU grep manual
    url: https://www.gnu.org/software/grep/manual/
  - title: grep(1) reference
    url: https://www.gnu.org/software/grep/manual/grep.html
---
## Usage

### Basic usage
<!-- {: .-prime} -->

```bash
grep <options> pattern <file...>
```
<!-- {: data-highlight="grep"} -->

[Usage examples](https://www.gnu.org/software/grep/manual/grep.html#Usage)

### Examples

#### Case insensitive

```bash
grep -i bar foo.txt
```
<!-- {: data-highlight="-i"} -->

#### Alternation

```bash
grep -E "foo|oof" bar.txt
```
<!-- {: data-highlight="foo|oof"} -->

#### Extract URLs

```bash
grep -oE "https?://((\w+[_-]?)+\.?)+" foo.txt
```
<!-- {: data-highlight="-oE"} -->

#### Pipelines

```bash
grep "export" .bash_profile | grep "PATH"
```

#### Follow and filter

```bash
tail -f server.log | grep -iC 5 error
```
<!-- {: data-highlight="-iC"} -->

[Usage examples](https://www.gnu.org/software/grep/manual/grep.html#Usage)

## Options

### Matching options

| Flag | Description |
| --- | --- |
| `-e, --regexp=PATTERN` | Use PATTERN as a search pattern |
| `-f, --file=FILE` | Read patterns from FILE |
| `-i, --ignore-case` | Ignore case in patterns and input |
| `-v, --invert-match` | Select non-matching lines |
| `-w, --word-regexp` | Match whole words only |
| `-x, --line-regexp` | Match whole lines only |

[Matching Control](https://www.gnu.org/software/grep/manual/grep.html#Matching-Control)

### Pattern options

| Flag | Description |
| --- | --- |
| `-F, --fixed-strings` | Treat pattern as a fixed string |
| `-G, --basic-regexp` | Use BRE (default) |
| `-E, --extended-regexp` | Use ERE |
| `-P, --perl-regexp` | Use PCRE |

[`grep` Programs](https://www.gnu.org/software/grep/manual/grep.html#grep-Programs)

### Expressions

#### Basic Regular Expressions (BRE)

| Pattern | Meaning |
| --- | --- |
| `^` `$` | Anchor only at line edges |
| `.` | Any single character |
| `*` | Repeats the previous item |
| `?` `+` `{` `\|` `(` `)` | Literal until backslashed |
| `[abc]` | Bracket expression |

#### Extended Regular Expressions (ERE)

| Pattern | Meaning |
| --- | --- |
| `foo\|oof` | Alternation without escaping |
| `(foo)` | Group without backslashes |
| `o{2,3}` | Interval without backslashes |
| `^` `$` `.` `*` | Same operators as BRE |

#### Perl Compatible Regular Expressions (PCRE)

| Syntax | Meaning |
| --- | --- |
| `\d` `\w` `\s` | Character classes (`\d` is ASCII) |
| `(?=foo)` `(?!foo)` | Lookahead |
| `(?<=foo)` `(?<!foo)` | Lookbehind |
| `(?# comment)` | Inline comment |

[Regular Expressions](https://www.gnu.org/software/grep/manual/grep.html#Regular-Expressions)

### Output options

| Flag | Description |
| --- | --- |
| `-c, --count` | Count matching lines per file |
| `--color[=WHEN]` | Color matches: never, always, or auto |
| `-m, --max-count=NUM` | Stop after NUM selected lines |
| `-o, --only-matching` | Print only matched parts |
| `-q, --quiet, --silent` | Write nothing to standard output |
| `-s, --no-messages` | Suppress errors on unreadable files |

[General Output Control](https://www.gnu.org/software/grep/manual/grep.html#General-Output-Control)

### Context options

| Flag | Description |
| --- | --- |
| `-B NUM, --before-context=NUM` | Print NUM lines before a match |
| `-A NUM, --after-context=NUM` | Print NUM lines after a match |
| `-C NUM, -NUM, --context=NUM` | Print NUM lines before and after |

[Context Line Control](https://www.gnu.org/software/grep/manual/grep.html#Context-Line-Control)
