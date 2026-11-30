---
title: Emacs
seo_title: Emacs cheatsheet — shortcuts, movement, packages
description: "Emacs keyboard shortcuts move the cursor, run commands, edit text, and install packages from the built-in package manager."
subtitle: Extensible text editor
logo: { src: /assets/logos/emacs.svg, mono: true }
category: Apps
last_verified_with: "GNU Emacs 31.1."
created_at: 2014-02-25
updated: 2026-11-25
tier: t3
intro: |
  Navigate files, run commands, and install packages with keyboard shortcuts in Emacs.
links:
  - title: GNU Emacs manual
    url: https://www.gnu.org/software/emacs/manual/html_node/emacs/
  - title: Moving Point
    url: https://www.gnu.org/software/emacs/manual/html_node/emacs/Moving-Point.html
---

### Movements

^n ^p    # up/down
^f ^b    # left/right

^v Mv    # up/down page

^a ^e    # begin/end of line
Ma Me    # begin/end of sentence

See: [Moving Point](https://www.gnu.org/software/emacs/manual/html_node/emacs/Moving-Point.html)

### Basic

^x ^f    # find file
^x ^s    # save file

See: [File handling](https://www.gnu.org/software/emacs/manual/html_node/emacs/Files.html)

### Command line

Mx

See: [M-x](https://www.gnu.org/software/emacs/manual/html_node/emacs/M_002dx.html)

### Packages

Mx package-install RET evil RET

See: [Packages](https://www.gnu.org/software/emacs/manual/html_node/emacs/Packages.html)
