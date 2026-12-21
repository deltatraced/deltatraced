---
context_type: entry
---

Parent: [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md)

Spawned by: [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md)

Spawned in: [^spawn-entry-641009](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md#spawn-entry-641009)

# What?

2026-11-21 Wk 47 Sat - 02:05 +03:00

This repository is hardly navigable in github and codeberg unless viewed from the webview branch. As of this writing, I am documenting the tools and method used to sync it.

# Journal

2026-11-21 Wk 47 Sat - 02:09 +03:00

We start in `~/src/cloned/cb/deltatraced/branches`. I have a convention of putting the main repository in `~/src/cloned/{forgecode}/{org}/` while different branches go to `~/src/cloned/{forgecode}/{org}/branches`.

So for the `deltatraced` repository under the `deltatraced` organization (yes, maybe not the best first example), we have

* the main repository at `~/src/cloned/cb/deltatraced/deltatraced`. Usually has the main branch, or other branches if we expect to switch back to main.
* A permanent branch repository for some branch `{b0}` at `~/src/cloned/cb/deltatraced/branches/deltatraced@{b0}`

Okay, so in `~/src/cloned/cb/deltatraced/branches` we have this file `recreate_webview_branch.sh` which I made to recreate `~/src/cloned/cb/deltatraced/branches/deltatraced@webview` from the latest content of the current main branch. This includes unstaged changes that can be synced up in webview.

````sh
# in /home/lan/src/cloned/cb/deltatraced/branches/recreate_webview_branch.sh
#!/bin/sh

rm -rf deltatraced@webview && \
cp -r ../deltatraced deltatraced@webview && \
cd deltatraced@webview && git add . && \
git commit -m "save"; git checkout -b webview || \
git checkout -b webview
````

Okay so now we run this and have a fresh new `deltatraced@webview` repo.

Next, I've been using this local script:

````sh
# in /home/lan/src/cloned/local/lan/obsidian-webview-update/force-push.sh
#!/bin/bash

force_push() {
    base_location=$1
    repo_name=$2
    pull_branch=$3

    obsidian_export="/home/lan/src/forked/gh/LanHikari22/zoni/obsidian-export/target/release/obsidian-export"

    pushd "$base_location/branches/$repo_name@webview" || exit 1
    git checkout $pull_branch || exit 1
    git branch -D webview || exit 1
    git reset --hard origin/$pull_branch || exit 1
    git pull origin $pull_branch || exit 1
    git checkout -b webview || exit 1
    $obsidian_export "$base_location/$repo_name" "$base_location/branches/$repo_name@webview" || exit 1
    git add . || exit 1
    git commit -m "webview sync" || exit 1
    git push origin webview --force || exit 1
    git push ghmirror webview --force || exit 1
    git push ghmirror webview --force || exit 1
    popd || exit 1
}

  force_push ~/src/cloned/cb/deltatraced deltatraced main || exit 1
````

Run this and then codeberg and the github mirror webview branches update. I've had other scripts, but this workflow here suffices for this need of generating a webview branch.
