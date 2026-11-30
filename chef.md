---
title: Chef
seo_title: Chef cheatsheet — cookbooks, knife, recipes
description: "Chef Infra automates infrastructure with cookbooks, knife commands, recipes, resources, conditions, and chef-solo runs."
subtitle: Infrastructure automation platform
logo: { src: /assets/logos/chef.svg }
category: Devops
last_verified_with: "Chef Infra Client 19.4."
created_at: 2013-08-24
updated: 2026-11-25
tier: t3
intro: |
  Chef reference for installing Chef Infra, setting up cookbooks, using knife, and running chef-solo recipes.
links:
  - title: Chef install script
    url: https://docs.chef.io/chef_install_script/
  - title: Chef repository
    url: https://docs.chef.io/chef_repo/
  - title: knife
    url: https://docs.chef.io/workstation/latest/tools/knife/
---

### Install

#### Install curl

```bash
$ sudo apt-get install curl
```

#### Run the install script

```bash
$ url='https://chefdownload-community.chef.io/install.sh'
$ curl -L "$url?license_id=<LICENSE_ID>" \
    | sudo bash -s -- -P chef-ice
Thank you for installing Chef!
```

#### Verify

```bash
$ chef-solo -v
...
Chef Infra Client: 19.4.46
```

Run these commands on your server.

See: [Chef install script](https://docs.chef.io/chef_install_script/)

### Start the cookbook

```bash
 wget http://github.com/chef-cookbooks/chef-repo/tarball/master \
   -O - | tar xzf - --strip-components=1
```

See: [Chef repository](https://docs.chef.io/chef_repo/)

### Knife

```bash
$ knife supermarket download mysql
```

See: [knife](https://docs.chef.io/workstation/latest/tools/knife/)

### Invoking chef-solo

```bash
$ chef-solo -c solo.rb -j web.json
```

See: [chef-solo](https://docs.chef.io/client/19/features/chef_solo/ctl_chef_solo/)

## Examples

### Simple compile-from-source

#### Extract the source

```ruby
execute "tar --no-same-owner -zxf hi.tar.gz" do
  cwd "/usr/local/src"
  creates "/usr/local/src/node-v#{version}"
end
```

#### Compile

```ruby
bash "compile" do
  cwd "/usr/local/src/node-v#{version}"
  code %[
    PATH=/usr/local/bin:$PATH
    ./configure
    make
  ]
  creates "/usr/local/src/node-v#{version}/node"
end
```

See: [execute resource](https://docs.chef.io/resources/execute/)

### remote file

```ruby
remote_file "/usr/local/src/hi.tar.gz" do
  source "http://..."
  checksum "ab83be..."
  mode 0644
  action :create_if_missing
end
```

See: [remote_file resource](https://docs.chef.io/resources/remote_file/)

### ruby_block

```ruby
ruby_block "name" do
  block { File.read ... }
  not_if { File.exists?(...) }
end
```

See: [ruby_block resource](https://docs.chef.io/resources/ruby_block/)

### Execute

```ruby
execute "name" do
  cwd "..."
  environment({ "PATH" => "..." })
  command "make install"
  creates "..."
end
```

See: [execute resource](https://docs.chef.io/resources/execute/)

### Conditions

```ruby
  creates "/usr/local/src/node-v#{version}/node"
  not_if { File.exists?('...') }
```

See: [Guards](https://docs.chef.io/resources/execute/#guards)

## Also see

* [Learn Chef Rally](https://learn.chef.io) _(learn.chef.io)_
* [install_from_source.rb recipe](https://github.com/mdxp/nodejs-cookbook/blob/master/recipes/install_from_source.rb) _(github.com)_
