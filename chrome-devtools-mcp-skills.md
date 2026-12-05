---
title: How to install Chrome DevTools MCP skills
link_title: Install MCP skills
subtitle: Teach your agent the tools
category: Agents
layout: snippet
parent: /chrome-devtools-mcp
description: 'Copy `skills/chrome-devtools-cli` from the npm package into `~/.claude/skills` to teach Claude Code the CLI tools.'
last_verified_with: "chrome-devtools-mcp 1.15.0."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "cp -R"
  - "$(npm root -g)"
  - "~/.claude/skills"
  - "npm i"
  - "@latest"
  - "devtools-cli"
  - "a11y-debugging"
  - "cookie-debugging"
  - "memory-leak"
  - "troubleshooting"
  - "/skills"
  - "SKILLS"
links:
  - title: Chrome DevTools MCP cheatsheet
    url: /chrome-devtools-mcp
  - title: Skills
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp#skills
  - title: CLI guide
    url: https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md
---

## Agent skills
<!-- {: .-snippets} -->

### Copy one skill
<!-- {: .-snippet} -->

```bash
# install the package globally
npm i chrome-devtools-mcp@latest -g
```

```bash
# copy the CLI skill
SKILLS=$(npm root -g)/chrome-devtools-mcp/skills
mkdir -p ~/.claude/skills
cp -R "$SKILLS/chrome-devtools-cli" \
  ~/.claude/skills
```
<!-- {: data-highlight="cp -R"} -->

**Installs without a plugin.** Use your agent's skills directory in place of `~/.claude/skills`. See [CLI guide](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/main/docs/cli.md#agent-skill).

### Copy every skill
<!-- {: .-snippet} -->

```bash
SKILLS=$(npm root -g)/chrome-devtools-mcp/skills
cp -R "$SKILLS/." ~/.claude/skills
```

**Installs every bundled skill.** They cover a11y, cookies, LCP, memory leaks, and troubleshooting. See [Skills](https://github.com/ChromeDevTools/chrome-devtools-mcp#skills).

### Update the skills
<!-- {: .-snippet} -->

```bash
# upgrade the package
npm i chrome-devtools-mcp@latest -g
```
<!-- {: data-highlight="npm i chrome-devtools-mcp@latest -g"} -->

```bash
# refresh the copied skills
SKILLS=$(npm root -g)/chrome-devtools-mcp/skills
cp -R "$SKILLS/." ~/.claude/skills
```

**Re-copies after an upgrade.** Plugin managers update their own skills. See [Keep skills up to date](https://github.com/ChromeDevTools/chrome-devtools-mcp#keep-skills-up-to-date).
