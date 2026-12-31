---
title: How to generate an OpenUI system prompt
link_title: Generate an OpenUI prompt
subtitle: Build prompts from a library
category: Agents
layout: snippet
parent: /openui
description: 'Run `npx @openuidev/cli@latest generate ./src/library.ts --out system-prompt.txt` to write a prompt and its `.spec.json` spec for `generateSystemPrompt`.'
last_verified_with: "@openuidev/cli 0.6.7, @openuidev/lang-core 1.4.3."
created_at: 2026-12-07
updated: 2027-01-01
last_verified_at: 2027-01-01
fragments:
  - "system-prompt"
  - "--out"
  - "--spec"
  - "system-prompt"
  - ".spec.json"
  - "library: spec"
  - "tools:"
  - "preamble"
  - "promptOptions"
  - "toolCalls"
  - "editMode"
  - "examples"
links:
  - title: OpenUI cheatsheet
    url: /openui
  - title: System prompts
    url: https://www.openui.com/docs/openui-lang/system-prompts
  - title: CLI reference
    url: https://www.openui.com/docs/api-reference/cli
---

## Prompting

<!-- {: .-snippets} -->

### Write both files

<!-- {: .-snippet} -->

```bash
npx @openuidev/cli@latest generate \
  ./src/library.ts --out system-prompt.txt
```
<!-- {: data-highlight="--out"} -->

**Writes prompt and spec.** The command emits `system-prompt.txt` and `system-prompt.spec.json`; the spec is the input to `generateSystemPrompt`. See [CLI prompt generation](https://www.openui.com/docs/openui-lang/system-prompts#1-cli-recommended-for-most-setups).

### Export a spec only

<!-- {: .-snippet} -->

```bash
npx @openuidev/cli@latest generate \
  src/lib/openui.ts --spec \
  --out src/lib/openui.spec.json
```
<!-- {: data-highlight="--spec"} -->

**Serializes the library.** Regenerate the spec whenever components or groups change. See [Export the library spec](https://www.openui.com/docs/getting-started#2-export-the-library-specification).

### Build a prompt in code

<!-- {: .-snippet} -->

```ts
import {
  generateSystemPrompt,
} from "@openuidev/lang-core"
import spec from "./system-prompt.spec.json"

const prompt = generateSystemPrompt({
  library: spec,
  promptOptions: {
    preamble: "You build dashboards.",
  },
})
```
<!-- {: data-highlight="generateSystemPrompt("} -->

**Builds the prompt per request.** Add tools, `editMode`, or `inlineMode` through `promptOptions`. See [Backend integration](https://www.openui.com/docs/openui-lang/system-prompts#2-generatesystemprompt-recommended-backend-integration).

### Send through Gateway

<!-- {: .-snippet} -->

```ts
const prompt = generateSystemPrompt({
  library: spec,
  promptOptions: { tools: myToolSpecs },
})
```
<!-- {: data-highlight="tools: myToolSpecs"} -->

**Works with every flag.** Gateway reads the library from the prompt and repairs invalid Lang as tokens stream; `cloud: true` is deprecated. See [Gateway and Autofix](https://www.openui.com/docs/openui-lang/system-prompts#gateway-and-autofix).
