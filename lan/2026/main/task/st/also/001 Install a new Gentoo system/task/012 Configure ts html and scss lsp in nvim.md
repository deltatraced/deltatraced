---
context_type: task
status: todo
---

Parent: [lan/2026/main/task/st/also/001 Install a new Gentoo system/001 Install a new Gentoo system](../001%20Install%20a%20new%20Gentoo%20system.md)

Spawned by: [lan/2026/main/task/st/also/001 Install a new Gentoo system/entry/006 Configuring nvim on new gentoo install](../entry/006%20Configuring%20nvim%20on%20new%20gentoo%20install.md)

Spawned in: [^spawn-task-789bb3](../entry/006%20Configuring%20nvim%20on%20new%20gentoo%20install.md#spawn-task-789bb3)

# Journal

2026-12-18 Wk 51 Fri - 23:18 +03:00

Checking [009 Configure haskell lsp for neovim](009%20Configure%20haskell%20lsp%20for%20neovim.md),

* https://github.com/neovim/nvim-lspconfig

* $\to$ https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md

* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#superhtml

* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#html

* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#somesass_ls
  
  * scss
* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#eslint

* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#ts_ls

* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#tsc

Let's do

* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#html
* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#tsc
* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#eslint
* https://github.com/neovim/nvim-lspconfig/blob/master/doc/configs.md#somesass_ls

````sh
su
npm install -g npm@12.2.3
npm i -g vscode-langservers-extracted
npm install -g typescript
npm i -g some-sass-language-server
````

2026-12-19 Wk 51 Sat - 00:09 +03:00

Adding configuration

* `/home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/lsp/html/init.lua`
* `/home/lan/src/cloned/cb/lan22h/dotfiles/etc/nvim/init_d/lsp/tsc/init.lua`
