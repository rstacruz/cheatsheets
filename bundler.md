---
title: Bundler
seo_title: Bundler cheatsheet — commands, gems, Gemfile
description: "Bundler manages Ruby gems with commands for installs, updates, Gemfile groups, Git sources, deployment, and local development."
subtitle: Ruby dependency manager
logo: { set: icon-park-outline, name: box }
category: Ruby
last_verified_with: "Bundler 4.1."
created_at: 2012-12-15
updated: 2026-11-25
tier: t3
intro: |
  Bundler reference for installing and updating gems, Gemfile groups, Git sources, deployment, and local development.
links:
  - title: The Gemfile
    url: https://guides.rubygems.org/gemfile/
  - title: bundle install
    url: https://guides.rubygems.org/command-reference/bundle-install/
  - title: Using git sources
    url: https://guides.rubygems.org/git/
---

### Commands

```
bundle                  # same as bundle install
bundle install          # installs gems
bundle install -j3      # faster (3 jobs)
bundle update           # update all gems
bundle update rails          # update one gem

bundle outdated         # show outdated gems
cd `bundle show rails`  # inspect a gem's dir

bundle gem              # new gem skeleton
```

See: [bundle install](https://guides.rubygems.org/command-reference/bundle-install/)

### Gems

```
gem 'hello'
gem 'hello', group: 'development'
```

See: [The Gemfile](https://guides.rubygems.org/gemfile/)

### Github support

```
gem 'hello', github: 'rstacruz/hello'
gem 'hello', github: 'rstacruz/hello', 'branch: master'
```

See: [Using git sources](https://guides.rubygems.org/git/)

### Grouping

```
group :development do
  gem 'hello'
end
```

See: [Groups](https://guides.rubygems.org/groups/)

### Deployment

```
$ bundle config set --local without 'test,development'
$ bundle config set --local deployment true
$ bundle install
```

See: [bundle install](https://guides.rubygems.org/command-reference/bundle-install/)

### Local gem development

#### Gemfile

```ruby
gem 'hello', github: 'rstacruz/hello', branch: 'master'
```

#### Terminal

```
# point Bundler at the local checkout
$ bundle config --global local.xxx ~/projects/xxx
```

See: [bundle config](https://guides.rubygems.org/command-reference/bundle-config/)

### Rake Gem tasks

#### Rakefile

```
require 'bundler/gem_tasks'
```

#### Terminal

```
$ rake release
$ rake build
```

See: [Starting with bundle gem](https://guides.rubygems.org/make-your-own-gem/#starting-with-bundle-gem)
