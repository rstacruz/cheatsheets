---
title: Commander.js
seo_title: Commander.js cheatsheet — options, commands, help
description: "Commander.js defines Node.js CLI options, commands, help output, and process exit handling from a compact JavaScript API."
subtitle: Node.js CLI framework
logo: { set: icon-park-outline, name: keyboard }
category: Node.js libraries
last_verified_with: "Commander.js 15.1."
created_at: 2013-10-14
updated: 2026-11-25
tier: t3
intro: |
  Commander.js reference for defining CLI options, commands, help output, and process exit handling.
links:
  - title: https://github.com/tj/commander.js/
    url: https://github.com/tj/commander.js/
---

### Initialize

```
var cli = require('commander');
```

See: [Quick start](https://github.com/tj/commander.js#quick-start)

### Options

```
cli
  .version(require('../package').version)
  .usage('[options] <command>')
  .option('-w, --words <n>', 'generate <n> words')
  .option('-i, --interval <n>', 'interval [1000]', 1000)
  .option('-s, --symbols', 'include symbols')
  .parse(process.argv);
```

See: [Options](https://github.com/tj/commander.js#options)

### Help

```
.on('--help', function() {
  console.log('');
})
```

See: [Automated help](https://github.com/tj/commander.js#automated-help)

### Commands

```
cli.outputHelp();
cli.args == ["hello"];
```

See: [Commands](https://github.com/tj/commander.js#commands)

### Other useful things

```
process.exit(0);
```

See: [process.exit()](https://nodejs.org/api/process.html#processexitcode)


