---
context_type: task
status: done
---

Parent: [lan/2026/main/entry/007 Thought Stream Weeks/007 Thought Stream Weeks](../007%20Thought%20Stream%20Weeks.md)

Spawned by: [lan/2026/main/entry/007 Thought Stream Weeks/entry/022 TSW 26 Wk 48](../entry/022%20TSW%2026%20Wk%2048.md)

Spawned in: [^spawn-task-90d335](../entry/022%20TSW%2026%20Wk%2048.md#spawn-task-90d335)

# Journal

2026-11-27 Wk 48 Fri - 14:21 +03:00

We want folding in emacs that is vim-like.

https://github.com/alexmurray/evil-vimish-fold

https://github.com/matsievskiysv/vimish-fold

````lisp
; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/matsievskiysv/vimish-fold/init.el
(require 'vimish-fold)

; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/alexmurray/evil-vimish-fold/init.el
(require 'evil-vimish-fold)
````

Using `emacs --debug-init`,

````
Debugger entered--Lisp error: (file-missing "Cannot open load file" "No such file or directory" "vimish-fold")
````

That's because we additionally need to download them, like we did with the evil extension:

````lisp
; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/matsievskiysv/vimish-fold/init.el {
	; Download Extension
	(unless (package-installed-p 'vimish-fold)
	  (package-install 'vimish-fold))
	
	(require 'vimish-fold)
; }

; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/alexmurray/evil-vimish-fold/init.el {
	; Download Extension
	(unless (package-installed-p 'evil-vimish-fold)
	  (package-install 'evil-vimish-fold))
	
	(require 'evil-vimish-fold)
; }
````

````
Debugger entered--Lisp error: (error "Package ‘vimish-fold’ is unavailable")
````

Need to also temporarily enable this:

````lisp
; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/emacs-evil/evil/init.el
; ; Set up package.el to work with MELPA

; (require 'package)
; (add-to-list 'package-archives
;              '("melpa" . "https://melpa.org/packages/"))
; (package-initialize)
; (package-refresh-contents)
````

It can take a while if always enabled.

We still get `Enable one of the following modes for folding to owrk: vdiff-mode, vdiff-3way-mode, hs-minor-mode, hide-ifdef-mode, outline-mode, origami-mode` when we do `zM`.

````lisp
; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/matsievskiysv/vimish-fold/init.el {
	; Download Extension
	(unless (package-installed-p 'vimish-fold)
	  (package-install 'vimish-fold))
	
	(require 'vimish-fold)
	
	(vimish-fold-global-mode 1)
; }

; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/alexmurray/evil-vimish-fold/init.el {
	; Download Extension
	(unless (package-installed-p 'evil-vimish-fold)
	  (package-install 'evil-vimish-fold))
	
	(require 'evil-vimish-fold)
	
	(setq evil-vimish-fold-target-modes '(prog-mode conf-mode text-mode))
    (global-evil-vimish-fold-mode 1)
; }
````

Hmm. We have some zff which folds strangely with the next line.

https://github.com/alexmurray/evil-vimish-fold says `zf` creates folds and `zd` deletes them.

We can do `M-x customize-group vimish-fold`

I'm not sure I want manual folding creation/deletion. Just do it by a rule! Gonna remove these plugins.

* https://emacs.stackexchange.com/a/81788
* -> https://github.com/jamescherti/outline-indent.el

Requires `evil-collection`: https://github.com/emacs-evil/evil-collection

````lisp
; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/emacs-evil/evil-collection/init.el {
	; Download Extension
	(unless (package-installed-p 'evil-collection)
	  (package-install 'evil-collection))
	
	; Enable Evil
	(require 'evil-collection)
	
	(evil-collection-init)
; }

; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init_d/gh/jamescherti/outline-indent-el/init.el {
	; Download Extension
	(unless (package-installed-p 'outline-indent)
	  (package-install 'outline-indent))
	
	; Enable Extension
	(require 'outline-indent)
	
	; https://github.com/jamescherti/outline-indent.el/issues/5
	(add-hook 'prog-mode-hook #'outline-indent-minor-mode)
	(add-hook 'text-mode-hook #'outline-indent-minor-mode)
	
	(setq outline-indent-shift-width 2)
; }
````

This works! `zr`, `zM` and `zC` work as expected now. `zr` seems to behave like `zR`.

OK

2026-12-02 Wk 49 Wed - 13:30 +03:00

We want to also be able to close all folds (we can with `zM`) but then open all folds up to a fold level n. At least the ability to open all folds but just one level, so that we can repeat it.

It seems we can define new keybindings like this, from the README at https://github.com/jamescherti/outline-indent.el/

````lua
    (evil-define-key 'normal 'local (kbd "zc") #'outline-indent-close-fold)
````

We can use something like `:(outline-indent-close-level 5)`, or any fold-level we want. This I think only closes regions at or after 5 spaces.

There's apparently a way to make use of the count value in a vim keybinding: https://stackoverflow.com/a/27985162, though not sure if we can do this with emacs evil extension. At least, it doesn't come up here: https://doc.emacsen.de/evil/evil-define-key.html

This might be relevant, if we are to try:

* https://www.reddit.com/r/emacs/comments/53ptel/applying_evil_mode_count_to_user_functions/
* -> Points towards `evil-define-command`
