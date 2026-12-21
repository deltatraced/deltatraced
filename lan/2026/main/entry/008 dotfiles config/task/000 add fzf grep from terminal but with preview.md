---
context_type: task
status: done
---

Parent: [008 dotfiles config](../008%20dotfiles%20config.md)

Spawned by: [008 dotfiles config](../008%20dotfiles%20config.md)

Spawned in: [^spawn-task-ee7529](../008%20dotfiles%20config.md#spawn-task-ee7529)

# Journal

2026-12-02 Wk 49 Wed - 16:39 +03:00

So far I have this:

````sh
# in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/bash/.config.d/gh/junegunn/fzf/config.sh

if $(has_keyword "$MOD_USE" "rg"); then
	# fvis - fuzzy vim search: uses ripgrep to search for content and then opens the result in vim
    fvis() {
        pat="$1"
        query="$2"

        # -m: enable multi-select
        res="$(rg --color=always --with-filename --column --line-number --no-heading --smart-case "$pat" | fzf -m --ansi -q "$query")"
        ec=$?
        if [ $ec -ne 0 ]; then
            echo "No results."
            return $ec
        fi

        echo \(res "$res"\) > ~/a
        nvim -q <(echo "$res")
    }
fi
````

which works alright, if we don't need preview.

My old vimrc config used to be able to do this. It was based off of `junegunn/fzf.vim`:

````vimrc
nmap !g :call SaveToJumplistIfOK("Rg")<cr>

function SaveToJumplistIfOK(command)
  " save this location to the jumplist first. see :jumps
  normal! m`

  try
    let l:cmd = ":" . a:command
    exec l:cmd
  endtry

  call ConsumeSaveToJumplistOnError()
endfunction
````

* The `:Rg` command is at https://github.com/junegunn/fzf.vim/blob/fe5f1fd45418c1a4d905f44a59357008058cc789/plugin/fzf.vim#L63
* $\to$ which uses `fzf#vim#with_preview`: https://github.com/junegunn/fzf.vim/blob/fe5f1fd45418c1a4d905f44a59357008058cc789/autoload/fzf/vim.vim#L165

Oh the same `Ctrl-/` works in vim with https://github.com/ibhagwan/fzf-lua!

Will do with that for now.

OK
