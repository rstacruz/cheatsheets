---
title: Projectionist
seo_title: Projectionist cheatsheet — alternates, templates, commands
description: Vim-projectionist maps file paths to alternate files, templates, and commands. Configuration, available options, and added commands are covered.
subtitle: Vim file projection plugin
logo: { set: icon-park-outline, name: target }
category: Vim
tier: t3
last_verified_with: "vim-projectionist 1.3."
created_at: 2015-11-13
updated: 2026-11-25
intro: |
  Vim-projectionist maps file paths to alternate files, templates, and commands. This sheet covers configuration, available options, and the commands it adds.
links:
  - title: vim-projectionist repository
    url: https://github.com/tpope/vim-projectionist
---

### Basic usage

#### .projectionist.vim

```json
{
  "app/assets/react/components/*.jsx": {
    "type": "component",
    "template": [
      "import React from 'react'",
      "export default {} = React.createClass({ ... })"
    ]
  }
}
```
<!-- {: data-highlight="app/assets/react/components/*.jsx"} -->

See: [Configuration](https://github.com/tpope/vim-projectionist)

### Available options

```js
{
  "lib/*.rb": {
    "type": "lib", /* enables :Elib */
    "alternate": "test/{}_spec.rb", /* for :A */
    "template": [ ... ],

    "path": "include", /* for `gf` i think */

    "console": "node", /* for :Console */
    "dispatch": "node", /* for :Dispatch (dispatch.vim) */
    "start": "rails server", /* for :Start (dispatch.vim) */
    "make": "node", /* for makeprg */
  }
}
```

See: [Configuration](https://github.com/tpope/vim-projectionist)

### Commands

| Command | Description |
| --- | --- |
| `:A` | Edit alternate |
| `:A {file}` | Edit file |
| --- | --- |
| `:AS` | Edit in split |
| `:AV` | Edit in vsplit |
| `:AT` | Edit in tab |
| --- | --- |
| `:AD` | Replace with template |
| --- | --- |
| `:Cd` | cd to root |
| `:Cd {path}` | cd to path in root |
| `:Lcd` | cd to root using :lcd |
| --- | --- |
| `:ProjectDo {cmd}` | run command in root |

See: [Commands](https://github.com/tpope/vim-projectionist)
