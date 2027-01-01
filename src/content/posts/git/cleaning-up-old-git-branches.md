---
title: Cleaning up old git branches
date: 2027-01-27
draft: true
description: "Don't let your git repository become a fossil record of forgotten branches. This guide provides the essential commands for cleaning up your old work and keeping your project pristine."
image: images/posts/cleaning-up-old-git-branches-banner.png
imageAltAttribute: A not-too-bad AI generated image of a dinosaur cleaning up some branches. It is both a metaphor for this post, and a metaphor for life.
tags:
   - blogumentation
   - git
---

Don't let your git repository become a fossil record of forgotten branches. This guide provides the essential commands for cleaning up your old work and keeping your project pristine.

## Show Me The Code

I get it - you just want to know how to clean up your git branches. Maybe you've read the whole blog post before, maybe you're just not bothered. Maybe you're me, trying to remember how to do this in the future. Regardless of the reason, here you go, the code:

```bash
function git-clean-local-branches() {
    git branch --merged main | \
    grep -Ev '^[*+]|^ *main$' | \
    xargs --no-run-if-empty git branch -d
}

function git-clean-remote-branches() {
    git fetch --prune
    git branch -r --merged origin/main --format='%(refname:lstrip=3)' | \
    grep -Ev '^(main|HEAD)$' | \
    xargs --no-run-if-empty git push origin --delete
}
```

One warning before you go and paste that anywhere: the second one deletes branches from the actual remote. For everybody. If you've got long-lived branches other than `main` that you want to keep, like `develop` or a release branch, add them to that `grep` first.

## Why Bother Tidying Up?

You might be wondering, "Why not just let old branches lie?". The answer is that a cluttered repository is like a digital tar pit: the more you let things accumulate, the harder it is to navigate. Keeping your branch list clean:

- **Reduces Confusion**: A long list of branches makes it hard to find what's current and what's from the cretaceous.
- **Prevents Errors**: You're less likely to accidentally check out or merge an old, irrelevant branch.
- **Keeps Things Fast**: While a minor factor, fewer branches can make some git operations feel a bit snappier.

## Finding the Fossils: Listing Branches

Before you can start cleaning, you need to set out your dig site. Here are the commands to see what branches you're dealing with.

### List Local Branches

First we'll look at the most basic command. To see all the branches that exist on your local machine, run:

```bash
git branch
```

This will show every single branch that you've got locally, but this doesn't help us know whether they're safe to be removed or not. For that, we need something else.

### List Merged Branches

One thing we can do is list the branches we have locally that have already been merged. Merged meaning specifically branches where the tips are reachable from a specific commit reference (`HEAD` by default). To see the local branches that have been merged in, run:

```bash
git branch --merged
```

Or we can be cooler and list all branches where the tips are reachable from `main`.

```bash
git branch --merged main
```

This of course _includes_ `main`, but it'll also tell you all the other branches that are already available in `main`.

## The Excavation: Deleting Branches Safely

Alright so we've now got our dig site up and running, we are able to identify the fossils that we want to remove. We can tell git to do that for us.

### Deleting a Local Branch

The `-d` flag is the safest way to delete a local branch. It will only succeed if the branch's changes have already been merged into the branch you're currently on.

```bash
git branch -d write-blog-post
```

Since we're checking this beforehand anyway, the command should always succeed. We could use `-D` to force the deletion but that's a little riskier, especially if we're going to be running things in scripts (Hint: we are).

### Deleting a Remote Branch

This is the one that catches people out. There are two different things that both sound like "the remote branch".

There's your local copy of where the remote branch was last time you looked, which is what `git branch -r` shows you. And there's the real one, on the server. Deleting the first one doesn't do anything to the second one, and the next time you fetch it'll come straight back. Like a zombie. A zombie dinosaur.

To delete the real one, you push a deletion:

```bash
git push origin --delete write-blog-post
```

And if somebody else has already deleted the real one, you can tidy up your leftover copies with:

```bash
git fetch --prune
```

## The Digger: Doing It All at Once

Nobody wants to do that one at a time, so let's go through what the functions at the top are actually doing.

```bash
git branch --merged main | \
grep -Ev '^[*+]|^ *main$' | \
xargs --no-run-if-empty git branch -d
```

First we list everything that's been merged into `main`. Then `grep -v` throws away the lines we _don't_ want to delete:

- `^[*+]` is the branch you're currently on, which git marks with a `*`, and any that are checked out in another worktree, which get a `+`
- `^ *main$` is `main` itself, because that'd be a bad day

That `$` on the end is important. My first version of this just looked for `main` anywhere in the name, which works great until you've got a branch called `maintenance` or `domain-model` and it quietly never gets cleaned up.

Then `xargs` hands whatever's left over to `git branch -d`. The `--no-run-if-empty` stops it from running with no branches at all, which would just be an error. That's a GNU thing, so if you're on a Mac and it complains, you can leave it out.

The remote one is the same idea with a couple of differences:

```bash
git fetch --prune
git branch -r --merged origin/main --format='%(refname:lstrip=3)' | \
grep -Ev '^(main|HEAD)$' | \
xargs --no-run-if-empty git push origin --delete
```

We fetch first so that we're not working from an old map. The `--format` bit turns `origin/write-blog-post` into just `write-blog-post`, since that's what `git push` wants. And then it's one push that deletes the lot.

If you're nervous (I was nervous), run it without the last line first and have a look at what it's going to delete.

## The Ones It Won't Find

If your team squashes pull requests when they merge them, git won't count those branches as merged. The changes are in `main`, but they're in there as a brand new commit, and the commits on your branch were never merged in. So `--merged` won't list them and `-d` will refuse to delete them.

For the remote side, the easy answer is to let someone else do it. GitHub has a setting to automatically delete the branch once a pull request is merged, and then `git fetch --prune` takes care of your copies. For your local ones you'll be looking at `-D`, and at that point you want to be really sure.

And that's it. One clean dig site. Until next time!
