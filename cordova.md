---
title: Apache Cordova
seo_title: Cordova cheatsheet — commands, plugins, platforms
description: "Apache Cordova projects use CLI commands for plugins and platforms, with a list of common plugins for cross-platform mobile apps."
category: JavaScript libraries
subtitle: Cross-platform mobile app builder
logo: { src: /assets/logos/cordova.svg, mono: true }
intro: |
  A quick reference to common [Apache Cordova](https://cordova.apache.org/) commands.
last_verified_with: "Cordova CLI 13.0."
created_at: 2014-09-05
updated: 2026-11-25
tier: t3
links:
  - title: Apache Cordova
    url: https://cordova.apache.org/
---

### Common commands

#### Plugins

```
cordova plugin ls
cordova plugin add cordova-plugin-camera
```

#### Platforms

```
cordova platform add ios
cordova platform ls
cordova platform update ios
cordova platform check
```

See: [Cordova CLI reference](https://cordova.apache.org/docs/en/latest/reference/cordova-cli/)

### Common plugins

Some commonly-used plugins:

- [org.apache.cordova.console](https://github.com/apache/cordova-plugin-console)
- [org.apache.cordova.inappbrowser](https://github.com/apache/cordova-plugin-inappbrowser)
- [org.apache.cordova.statusbar](https://github.com/apache/cordova-plugin-statusbar)
- org.apache.cordova.splashscreen
