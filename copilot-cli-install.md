---
title: How to install GitHub Copilot CLI
link_title: Copilot CLI install
subtitle: Install and sign in
category: Agents
layout: snippet
parent: /github-copilot-cli
description: 'Run `npm install -g @github/copilot` to install GitHub Copilot CLI; sign in with `copilot login` and upgrade with `copilot update`.'
last_verified_with: "GitHub Copilot CLI 1.0.120."
created_at: 2026-12-05
updated: 2026-12-05
last_verified_at: 2026-12-05
fragments:
  - "npm install -g"
  - "@github/copilot"
  - "brew install"
  - "copilot-cli"
  - "copilot-install"
  - "winget install"
  - "copilot login"
  - "--device-code"
  - "copilot update"
  - "copilot version"
  - "/usr/local/bin"
  - "gh.io"
links:
  - title: Copilot CLI cheatsheet
    url: /github-copilot-cli
  - title: Installing Copilot CLI
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli
  - title: Authenticating Copilot CLI
    url: https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/authenticate-copilot-cli
---

## Install
<!-- {: .-snippets} -->

### npm
<!-- {: .-snippet} -->

```bash
npm install -g @github/copilot
```

**Installs the npm package.** Requires Node.js 22 or later. See [install guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli).

### Homebrew
<!-- {: .-snippet} -->

```bash
brew install --cask copilot-cli
```

**Installs via Homebrew.** Works on macOS and Linux. See [install guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli).

### Install script
<!-- {: .-snippet} -->

```bash
curl -fsSL https://gh.io/copilot-install | bash
```

**Installs with a script.** Add `| sudo bash` to install in `/usr/local/bin`. See [install guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli).

### Windows
<!-- {: .-snippet} -->

```powershell
winget install GitHub.Copilot
```

**Installs via WinGet.** PowerShell is required on Windows. See [install guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli).

### Sign in
<!-- {: .-snippet} -->

```bash
copilot login
```

**Opens the OAuth flow.** Use `copilot login --device-code` on remote shells. See [authentication](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/authenticate-copilot-cli).

### Update
<!-- {: .-snippet} -->

```bash
copilot update
```

**Upgrades the CLI.** `copilot version` prints the installed version. See [CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference).
