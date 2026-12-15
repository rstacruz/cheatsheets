---
title: Git tricks
subtitle: Assorted Git recipes
# Catch-all of niche Git recipes that go stale between releases.
category: Hidden
parent: /git
tags: [Archived]
archived: |
  This catch-all of niche Git recipes duplicates the maintained Git cheatsheet and ages poorly between releases; verified against Git 2.56.0 on 2026-11-23. Use the [Git cheatsheet](./git) and [Git's documentation](https://git-scm.com/docs) instead.
created_at: 2013-01-08
updated: 2026-12-13
last_verified_at: 2026-12-15
last_verified_with: "Git 2.56.1."
---

### Refs

```
HEAD^       # 1 commit before head
HEAD^^      # 2 commits before head
HEAD~5      # 5 commits before head
```

### Branches

```bash
# create a new branch
  git checkout -b $branchname
  git push origin $branchname --set-upstream
```

```bash
# get a remote branch
  git fetch origin
  git checkout --track origin/$branchname
```

```bash
# delete local remote-tracking branches (lol)
  git remote prune origin
```

```bash
# list merged branches
  git branch -a --merged
```

```bash
# delete remote branch
  git push origin :$branchname
```

```bash
# go back to previous branch
  git checkout -
```
      
### Collaboration

```bash
# Rebase your changes on top of the remote master
  git pull --rebase upstream master
```

```bash
# Squash multiple commits into one for a cleaner git log
# (on the following screen change the word pick to either 'f' or 's')
  git rebase -i $commit_ref
```

Submodules
----------

### Submodules

```bash
# Import .gitmodules
  git submodule init
```

```bash
# Clone missing submodules, and checkout commits
  git submodule update --init --recursive
```

```bash
# Update remote URLs in .gitmodules
# (Use when you changed remotes in submodules)
  git submodule sync
```

Diff
----

### Diff with stats

```
git diff --stat
 a.txt | 3 ++-
 b.txt | 3 ++-
 2 files changed, 4 insertions(+), 2 deletions(-)
```

### Just filenames

```bash
git diff --name-only
```

Log options
-----------

### Options

```
--oneline
  e11e9f9 Commit message here

--decorate
  shows "(origin/master)"

--graph
  shows graph lines

--date=relative
  "2 hours ago"
```

Misc
----

### Cherry pick

```bash
  git cherry-pick $commit
```

### Misc

```bash
# get current commit ID
  git rev-parse HEAD
```

```bash
# show single commit info
  git log -1 $commit
```

```bash
# Go back up to root directory
  cd "$(git rev-parse --show-toplevel)"
```

## Short log

### Grouped by author

```
git shortlog HEAD
Ada Lovelace (1):
      Initial files

Grace Hopper (3):
      Add more lines
      Follow-up 1
      Follow-up 2
```

### Count contributions

```
git shortlog -sne HEAD
     3	Grace Hopper <grace@example.com>
     1	Ada Lovelace <ada@example.com>
```

Use a range such as `HEAD~20..HEAD` to count a release.

## Bisect

```bash
git bisect start HEAD HEAD~6
git bisect run npm test
git checkout refs/bisect/bad   # this is where it screwed up
git bisect reset
```

### Manual bisection

```bash
git bisect start
git bisect good   # current version is good

git checkout HEAD~8
npm test          # see if it's good
git bisect bad    # current version is bad

git bisect reset  # abort
```

### Searching

```bash
git log --grep="fixes things"  # search in commit messages
git log -S"window.alert"       # search in code
git log -G"foo.*"              # search in code (regex)
```

### GPG signing

```bash
git config set user.signingkey "$KEY_ID"  # key to sign with
git commit -m "Implement feature Y" -S     # sign this commit
git config set commit.gpgsign true         # sign by default
git commit -m "Implement feature Y" --no-gpg-sign
```
    
