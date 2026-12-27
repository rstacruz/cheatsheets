---
title: Pandoc
subtitle: Universal document converter
category: Markup
created_at: 2026-12-06
updated: 2026-12-27
last_verified_at: 2026-12-27
last_verified_with: "Pandoc 3.15, Weavon 0.3.3."
tier: t2
logo: { set: icon-park-outline, name: file-text }
fragments:
  - "pandoc notes.md"
  - "-o out.pdf"
  - "-o out.docx"
  - "-t markdown"
  - "-s"
  - "--toc"
  - "--lua-filter=..."
  - "-V author=Ada"
  - "--template=..."
  - "--pdf-engine=..."
  - "--citeproc"
  - "--bibliography"
  - "--csl=..."
  - "weavon setup"
  - "--as-pandoc"
  - "--compat=pandoc"
keywords: [pandoc, markdown to pdf, pandoc filter, pandoc template, docx to markdown]
intro: |
  [Pandoc](https://pandoc.org/) converts Markdown, HTML, LaTeX, Word, and other documents. One command line drives formats, templates, filters, PDF engines, and citations.
links:
  - title: Pandoc User's Guide
    url: https://pandoc.org/MANUAL.html
  - title: Installing Pandoc
    url: https://pandoc.org/installing.html
  - title: Weavon documentation
    url: https://github.com/weavon/weavon#readme
---

## Quick start
<!-- {: .-three-column} -->

### Install

```sh
pandoc --version
```

Distro packages can lag; check the version after installing.

See: [Installing Pandoc](https://pandoc.org/installing.html)

### Convert a file

```bash
pandoc notes.md -o notes.html
```
<!-- {: data-highlight="-o notes.html"} -->

`-o` names the output; the extension chooses its format.

See: [Pandoc manual](https://pandoc.org/MANUAL.html)

### Standalone document

```bash
pandoc notes.md -s -o notes.html
```
<!-- {: data-highlight="-s"} -->

`-s` adds a `<head>` and uses `title` from YAML metadata.

See: [--standalone](https://pandoc.org/MANUAL.html#option--standalone)

## Convert formats
<!-- {: .-three-column} -->

### Markdown to PDF

```bash
pandoc notes.md --toc -o notes.pdf
```
<!-- {: data-highlight="-o notes.pdf"} -->

`--toc` adds a table of contents. PDF defaults to LaTeX; `typst` and `weasyprint` avoid LaTeX.

See: [--pdf-engine](https://pandoc.org/MANUAL.html#option--pdf-engine)

### Markdown to DOCX

```bash
pandoc notes.md -o notes.docx
```
<!-- {: data-highlight="-o notes.docx"} -->

Headings, lists, and tables become native Word structures.

See: [Pandoc manual](https://pandoc.org/MANUAL.html)

### Word to Markdown

```bash
pandoc doc.docx -t markdown -o doc.md
```
<!-- {: data-highlight="-t markdown"} -->

`-t` sets the writer when you want plain Markdown output.

See: [Pandoc manual](https://pandoc.org/MANUAL.html)

### Choose formats

```bash
pandoc -f markdown -t gfm notes.md
```
<!-- {: data-highlight="-f markdown; -t gfm"} -->

`-f` and `-t` override format detection when extensions differ.

See: [Pandoc manual](https://pandoc.org/MANUAL.html)

## Templates and variables

### Set a variable

```bash
pandoc notes.md -s -V author=Ada -o notes.html
```
<!-- {: data-highlight="-V author=Ada"} -->

`-V KEY=VALUE` sets a template variable; `--variable` is the long form.

See: [Variables](https://pandoc.org/MANUAL.html#variables)

### Use a custom template

```bash
pandoc notes.md -s --template=template.html -o notes.html
```
<!-- {: data-highlight="--template=template.html"} -->

`$body$` inserts converted content; `$title$` reads metadata.

See: [--template](https://pandoc.org/MANUAL.html#option--template)

## Filters

### Run a Lua filter

```bash
pandoc notes.md --lua-filter=upper.lua -t markdown -o out.md
```
<!-- {: data-highlight="--lua-filter"} -->

`-L` is the short form; filters transform the document tree.

See: [--lua-filter](https://pandoc.org/MANUAL.html#option--lua-filter)

### Write a Lua filter

```lua
function Str(elem)
  elem.text = elem.text:gsub("Pandoc", "PANDOC")
  return elem
end
```
<!-- {: data-highlight="function Str"} -->

A `Str` function visits text nodes; return `nil` to leave one alone.

See: [Lua filters](https://pandoc.org/lua-filters.html)

## PDF engines

### Use a LaTeX engine

```bash
pandoc notes.md -o notes.pdf --pdf-engine=xelatex
```
<!-- {: data-highlight="--pdf-engine=xelatex"} -->

`pdflatex`, `lualatex`, and `tectonic` are other common engines.

See: [--pdf-engine](https://pandoc.org/MANUAL.html#option--pdf-engine)

### TeX-free PDF with Weavon

```bash
weavon notes.md -o notes.pdf --pdf-engine=embedded
```
<!-- {: data-highlight="--pdf-engine=embedded"} -->

The embedded engine renders text, math, and SVG without TeX.

See: [Weavon README](https://github.com/weavon/weavon#readme)

## Citations

### Render citations

```bash
pandoc paper.md --citeproc --bibliography=refs.bib -o paper.html
```
<!-- {: data-highlight="--citeproc"} -->

`--citeproc` resolves `@key` references and appends the bibliography.

See: [Citations](https://pandoc.org/MANUAL.html#citations)

### Pick a style

```bash
pandoc paper.md --citeproc \
  --bibliography=refs.bib --csl=apa.csl \
  -o paper.html
```
<!-- {: data-highlight="--csl"} -->

`--csl` chooses a Citation Style Language file; set it explicitly.

See: [--csl](https://pandoc.org/MANUAL.html#option--csl)

## Weavon drop-in
<!-- {: .-three-column} -->

### Install in drop-in mode

```bash
curl -fsSL https://weavon.org/install.sh |
  sh -s -- --as-pandoc
```

The installer links `pandoc` into `~/.local/bin` and adds that folder to `$PATH`.

See: [Weavon install](https://weavon.org/install.html)

### Enable after manual install

```bash
weavon setup pandoc
```
<!-- {: data-highlight="setup pandoc"} -->

A `pandoc` link runs Weavon in 3.15 compatibility mode. Another `pandoc` in that folder is saved as `pandoc.weavon-saved`.

See: [Drop-in Pandoc](https://github.com/weavon/weavon#drop-in-pandoc)

### Select compatibility mode

```bash
weavon --compat=pandoc notes.md \
  -o notes.html
```
<!-- {: data-highlight="--compat=pandoc"} -->

`--compat` gives the same mode under any program name.

See: [Drop-in Pandoc](https://github.com/weavon/weavon#drop-in-pandoc)

## Also see

- [LaTeX cheatsheet](./latex)
- [Markdown cheatsheet](./markdown)
- [HTML cheatsheet](./html)
<!-- {: .-also-see} -->
