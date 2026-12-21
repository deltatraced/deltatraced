# Objective

I've been focusing more on studying mathematics lately, but there's a feature I do want to add for my public notes.

I still use obsidian notes, so I still didn't do the move to silverbullet, or any other open source tool yet.

Back when I was testing silverbullet, they had this cool feature where every page shows its backlinks. Sometimes I encounter public notes that make use of this feature and it can be fun to browse through.

In obsidian there's an extension obsidian://show-plugin?id=auto-expand-backlinks (https://community.obsidian.md/plugins/auto-expand-backlinks) that automatically shows the backlinks at the end of the page, similar to how silverbullet did it.

One principle with the webview branches I have is I want them to look identical to what I see in obsidian, when I go to the browser. So we made it so that the links are converted so that markdown editors in github and codeberg can read them. Now we want to do the same but for backlinks.

# Journal

2026-11-21 Wk 47 Sat - 00:58 +03:00

Spawn [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/issue/000 auto-expand-backlinks at the bottom of page but we can't scroll without mouse](issue/000%20auto-expand-backlinks%20at%20the%20bottom%20of%20page%20but%20we%20can't%20scroll%20without%20mouse.md) ^spawn-issue-689a6f

2026-11-21 Wk 47 Sat - 00:59 +03:00

Turns out we don't need https://community.obsidian.md/plugins/auto-expand-backlinks. Core obsidian now has this option. But we can get https://github.com/calvinwyoung/obsidian-backlink-settings to retain the settings of the shown backlinks.

The context can be noisy. Especially with cluster metadata in the way too. Showing only the title works, and this can have interesting connections with well-scoped notes. Going this route is the cheapest. We might lose out on immediate and interesting connections in *how* the note is mentioned by showing context though. But that route is more expensive in that we will want to filter out metadata mentions and leave those just at the link level, while keeping the others. We also need to decide on how much context to show. Of course within a clusterline journal there is an answer: the timestamp card we're in. but then this will specialize this tool to clusterline.

https://github.com/mrversano/obsidian-better-backlinks Attempts to tackle the context issue of backlinks. Let's test this. Note we have to disable obisidan backlinks now.

Ok so this does show the metadata still, but at least it just shows as one block, which is less noisy. Let's try it on a hub: [007 Thought Stream Weeks](../../../../main/entry/007%20Thought%20Stream%20Weeks/007%20Thought%20Stream%20Weeks.md)

It automatically collapses in that case.

Alright we can do a similar rule. If the mention is in a list and there are sublists under it, show all of them, otherwise show nothing.

The reason I want this is because I don't want a dual path created whenever a page mentions another. I don't want to see metadata. Really maybe it should actually just explicitly be shown when these conditions are satisfied:

1. It is not in a blacklisted line (In our case lines starting with `Spawn `, `Parent:`, `Spawned By:` and `Spawned in:`)
1. If mentioned in a bullet point list, show the whole bullet list.
1. If it is only mentioned in a line alone, with nothing else, only show the mentioning note with no context.
1. If mentioned in a paragraph with more than the mention, show the pragraph. Paragraph is defined as the collection of lines without an empty line in between.

2026-11-21 Wk 47 Sat - 01:57 +03:00

Okay for now we will stick with the normal obsidian backlinks, and just collapse context. This is the currently cheapest method where showing the parents in one line is still acceptable. We use https://github.com/calvinwyoung/obsidian-backlink-settings to make sure the context is collapsed by default. This will at least give us new connections with time, as I tend to link back to entries that become useful later, and we definitely don't want to go to that page and start manually writing what other page found it useful. So we at least get that, without any fanciness, it still is a link and satisfies our basic need.

2026-11-21 Wk 47 Sat - 02:03 +03:00

Now that we have a scope, let's see how we can achieve this.

First we document how we've been syncing the webview branch

Spawn [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/entry/000 Documenting the current process I sync deltatraced webview branch - Entry 26 Wk 47](entry/000%20Documenting%20the%20current%20process%20I%20sync%20deltatraced%20webview%20branch%20-%20Entry%2026%20Wk%2047.md) ^spawn-entry-641009

(aside)
Also I'd like to say that one nice consequence of the scroll and cursor not syncing in obsidian is if the page is long enough you can do `gg` then `G` and now you don't see the backlinks anymore, and `Alt + PageDown` to see them (custom hotkey mentioned in the above issue with scroll)
(/aside)

2026-11-21 Wk 47 Sat - 02:21 +03:00

Okay so from the above workflow we've been following we can see the logic is under `/home/lan/src/forked/gh/LanHikari22/zoni/obsidian-export/target/release/obsidian-export` so let's go check that out, since that's where we're expected to add this new backlinks feature.

It's on a branch `fix-370-github-header-id-compliance` referencing (https://github.com/zoni/obsidian-export/pull/373, https://github.com/zoni/obsidian-export/issues/370) which is still open.

Now my issue is also mentioned in https://github.com/ONEGAYI/obsidian-export-desktop/commit/3b74e1b4dd40c31149621482a742072a62d6a1de

Anyway we now know this is also problematic for codeberg:

Spawn [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/issue/001 Codeberg does not interpret caret links with obsidian export](issue/001%20Codeberg%20does%20not%20interpret%20caret%20links%20with%20obsidian%20export.md) ^spawn-issue-3f9afc

Okay, so the above branch is also copied to `/home/lan/src/forked/gh/LanHikari22/zoni/branches/obsidian-export@fix-370-github-header-id-compliance`.

Given that it's been more than a year and the PR was never responded to, we will just maintain our own fork and add in to this. Let's have a `fork-main` branch.

````sh
# in /home/lan/src/forked/gh/LanHikari22/zoni/obsidian-export
git checkout -b fork-main
git remote add upstream git@github.com:zoni/obsidian-export.git
git config pull.rebase false # merge
git pull upstream main
git push origin fork-main
````

Okay so we now want a new branch `show-collapsed-backlinks` that proceeds from `fix-370-github-header-id-compliance`. So we copy over the `fork-main` project to branches.

````sh
# in /home/lan/src/forked/gh/LanHikari22/zoni/branches/obsidian-export@show-collapsed-backlinks
git checkout fix-370-github-header-id-compliance
git checkout -b show-collapsed-backlinks
cargo build
````

This is technically modifying the expected behavior in an opinionated way. Not everyone has backlinks or will likely want them how I am about to implement them.

2026-11-21 Wk 47 Sat - 03:26 +03:00

They have an interesting README generation scheme. The whole README is generated from `/home/lan/src/forked/gh/LanHikari22/zoni/branches/obsidian-export@show-collapsed-backlinks/docs/_combined.md`. We will add a file also explaining the fork feature being added. When we then build on top of this fork, this section will accumulate new opinionated features.

2026-11-21 Wk 47 Sat - 03:49 +03:00

Added a `fork-features.toml` file.

````toml
[show-collapsed-backlinks]
# Possible values: true, false
enable = true

# Backlink lists are numbered if true, otherwise they are bullets.
# Possible values: true, false
list-numbered = true

# Possible values: "descending", "ascending".
sort-order = "descending"

# Possible values: "alphabetical", "file modification date"
sort-by = "file modification date"
````

We should expect to be able to vary this feature. If we plan to add more features later on, we will do so incrementally. Ie each feature will include the last, and so they can all be toggled on or off.

2026-11-21 Wk 47 Sat - 03:52 +03:00

Spawn [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/task/000 neovim add plugin to open files quickly and fuzzy search](task/000%20neovim%20add%20plugin%20to%20open%20files%20quickly%20and%20fuzzy%20search.md) ^spawn-task-969971

2026-11-21 Wk 47 Sat - 04:19 +03:00

Spawn [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/task/001 Parse feature config for obsidian export](task/001%20Parse%20feature%20config%20for%20obsidian%20export.md) ^spawn-task-c1eb74
