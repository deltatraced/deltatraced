---
context_type: task
status: todo
---

Parent: [001 Install a new Gentoo system](../001%20Install%20a%20new%20Gentoo%20system.md)

Spawned by: [011 Configuring emacs in main gentoo system](../entry/011%20Configuring%20emacs%20in%20main%20gentoo%20system.md)

Spawned in: [^spawn-task-d14016](../entry/011%20Configuring%20emacs%20in%20main%20gentoo%20system.md#spawn-task-d14016)

# Objective

We want to be able to toggle comment regions with a command.

# Journal

2026-12-01 Wk 49 Tue - 12:32 +03:00

Turns out even in nvim, it doesn't seem I can do this. I have `gc` for commenting lines, but what about regions?

* https://vi.stackexchange.com/questions/41873/how-to-comment-in-vim
* https://github.com/tpope/vim-commentary

So this is what we have without that plugin using `:map` in nvim with some `a.c` file (the mapping seems to change based on filetype):

````
o  gc          * <Lua 15: vim/_core/defaults:190>
                 Comment textobject
n  gcc         * <Lua 14: vim/_core/defaults:185>
                 Toggle comment line
x  gc          * <Lua 13: vim/_core/defaults:180>
                 Toggle comment
n  gc          * <Lua 12: vim/_core/defaults:180>
                 Toggle comment
````
