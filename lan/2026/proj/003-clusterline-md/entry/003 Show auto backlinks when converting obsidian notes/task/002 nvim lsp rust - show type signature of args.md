---
context_type: task
status: done
---

Parent: [[lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes]]

Spawned by: [[lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/task/001 Parse feature config for obsidian export]]

Spawned in: [[lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/task/001 Parse feature config for obsidian export#^spawn-task-612094|^spawn-task-612094]]

# Journal

2026-11-21 Wk 47 Sat - 22:10 +03:00

This does it:

https://github.com/ray-x/lsp_signature.nvim

Let's install it.

```lua
-- in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/plugin/init.lua
vim.pack.add{ { src = 'https://github.com/ray-x/lsp_signature.nvim' }, }
```

Could be useful to reference: https://sharksforarms.dev/posts/neovim-rust/

2026-11-21 Wk 47 Sat - 23:00 +03:00

Ended up referencing [[009 Configuring nvim rust_analyzer lsp on new gentoo install]] for `:map` in nvim. Put it in the dotfile since I can forget these keybindings with time.

2026-11-21 Wk 47 Sat - 23:12 +03:00

So this works but what there's an order precedence issue:

![[Pasted image 20261121231253.png]]

The black box is from lsp_signature and always appears, while the box behind it is `C-x C-o` manually invoked to get completion for `PathBuf::`. At least the one behind should take precedence, or both boxes should be manual.

```lua
-- in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/gh/ray-x/lsp_signature-nvim/init.lua
local cfg = {
  toggle_key = '<M-x>'
}

require "lsp_signature".setup(cfg)
```

This configuration suffices to resolve the issue. I can toggle it off with `M-x`, which is alt-x in my case.

Actually as I type it keeps coming back on and obscuring.

```lua
-- in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/gh/ray-x/lsp_signature-nvim/init.lua
local cfg = {
  toggle_key = '<M-x>',
  toggle_key_flip_floatwin_setting = true
}

require "lsp_signature".setup(cfg)
```

Now it won't bother us anymore until we toggle it back on!

OK