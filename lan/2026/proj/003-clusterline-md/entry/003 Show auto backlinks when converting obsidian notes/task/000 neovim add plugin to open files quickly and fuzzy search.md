---
context_type: task
status: done
---

Parent: [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md)

Spawned by: [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md)

Spawned in: [^spawn-task-969971](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md#spawn-task-969971)

# Journal

2026-11-21 Wk 47 Sat - 03:54 +03:00

I have `fvis` and `fvio` that lets me do that in the terminal, but still wanna do it in neovim.

https://github.com/nvim-telescope/telescope.nvim

````lua
-- in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/plugin/init.lua
vim.pack.add{ { src = 'https://github.com/nvim-telescope/telescope.nvim' }, }
````

`:checkhealth telescope` shows

````
telescope:                                                          1 ⚠️  1 ❌

Checking for required plugins
- ❌ ERROR plenary not found.

Checking external dependencies
- ✅ OK rg: found ripgrep 15.2.0
- ⚠️ WARNING fd: not found. Install [sharkdp/fd](https://github.com/sharkdp/fd) for extended capabilities

===== Installed extensions =====
````

Ok, so let's instead add

````lua
-- in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/plugin/init.lua
vim.pack.add{ { src = 'https://github.com/nvim-lua/plenary.nvim' }, }
vim.pack.add{ { src = 'https://github.com/nvim-telescope/telescope.nvim' }, }
````

````

==============================================================================
telescope:                                                                1 ⚠️

Checking for required plugins ~
- ✅ OK plenary installed.

Checking external dependencies ~
- ✅ OK rg: found ripgrep 15.2.0
- ⚠️ WARNING fd: not found. Install [sharkdp/fd](https://github.com/sharkdp/fd) for extended capabilities

===== Installed extensions ===== ~
````

2026-11-21 Wk 47 Sat - 04:09 +03:00

Adding the recommended keybindings.

````sh
# in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/gh/nvim-telescope/telescope-nvim/init.lua

local builtin = require('telescope.builtin')
vim.keymap.set('n', '<leader>ff', builtin.find_files, { desc = 'Telescope find files' })
vim.keymap.set('n', '<leader>fg', builtin.live_grep, { desc = 'Telescope live grep' })
vim.keymap.set('n', '<leader>fb', builtin.buffers, { desc = 'Telescope buffers' })
vim.keymap.set('n', '<leader>fh', builtin.help_tags, { desc = 'Telescope help tags' })
````

This works!

OK

2026-11-23 Wk 48 Mon - 08:00 +03:00

There's some issues. For example, if the file names are too long (which we have a habit of doing with how our note paths are full sentences for cluster, full sentences for note), it will not show them fully.

The fzf interface is also nicer, with `'` allowing for exactness, `!` allowing to filter...

https://github.com/nvim-telescope/telescope.nvim/pull/3711

This fzf query syntax seems to be one part that we want. It seems to be called the `fzy sorter`. But in the README this only seems to refer to a sorting algorithm rather than the interface syntax.

So in normal mode we can do `?` to see the available keybindings, then we have `M-k` (alt-k for me) to scroll results file list to the right. and `M-f` to go to the left. Though this state resets every time you move.

`:help telescope.layout` for information on the layout strategies. These mostly affect positioning of the prompt line, and result and preview boxes

````lua
require('telescope').setup {
  defaults = {
    layout_strategy='vertical',
    layout_config = {
      vertical = { 
        width = 0.8,
        height = 0.8
      }
    },
  },
}
````

The width here helps with the too long entries a bit. Although we probably want to be able to use this at half screen (round 80 chars)

2026-11-23 Wk 48 Mon - 08:56 +03:00

We can try this too: https://github.com/ibhagwan/fzf-lua

It has directly an `fzf.vim` profile.

Disabling telescope in favor of this.

Ok so we have `FzfLua` which will open a fuzzy window of different pickers, which is nice. But we can also do `FzfLua files` and `FzfLua grep`. There's also just `Fzf` which quickly opens a files picker.

````lua
-- in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/gh/ibhagwan/fzf-lua/init0.lua
require('fzf-lua').setup({'fzf-vim'})

vim.keymap.set('n', '<leader>ff', FzfLua.files, { desc = 'fzf-lua files' })
vim.keymap.set('n', '<leader>fg', FzfLua.grep, { desc = 'fzf-lua grep' })
````

File renamed from the usual `init.lua` to `init0.lua` because it seems to be ignoring changes to the file when it's called `init.lua` here for some reason. It will also work with `fzf-lua0/init.lua`, so likely due to conflicting with `fzf-lua` plugin's files.

Okay so this gives us the nice syntax of `fzf` we're used to, so this is mirroring `fvis` and `fvio` that we have been using in the terminal, which themselves came out of our practice before in vim with `!f` and `!g`, but now the keybindings are borrowed from telescope: `\ff` and `\fg`, which is lighter to write.

OK
