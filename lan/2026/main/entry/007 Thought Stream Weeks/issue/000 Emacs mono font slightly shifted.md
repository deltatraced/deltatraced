---
context_type: issue
status: done
---

Parent: [lan/2026/main/entry/007 Thought Stream Weeks/007 Thought Stream Weeks](../007%20Thought%20Stream%20Weeks.md)

Spawned by: [lan/2026/main/entry/007 Thought Stream Weeks/entry/018 TSW 26 Wk 46](../entry/018%20TSW%2026%20Wk%2046.md)

Spawned in: [^spawn-issue-a6629a](../entry/018%20TSW%2026%20Wk%2046.md#spawn-issue-a6629a)

# Journal

2026-11-15 Wk 46 Sun - 17:43 +03:00

![Pasted image 20261115174353.png](../../../../../../attachments/Pasted%20image%2020261115174353.png)

I need to change the default emacs font.  `ap` and `sym` should be in the same character position.

https://stackoverflow.com/a/6050987

2026-11-15 Wk 46 Sun - 17:57 +03:00

For some reason there's a split second message that I had to take a screen shot of to remember I need to do

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/index/g-mkn-index/mkn-index
emacs src/wip.agda --debug-init
````

````lisp
; Source - https://stackoverflow.com/a/6050987
; Posted by Dov Grobgeld, modified by community. See post 'Timeline' for change history
; Retrieved 2026-11-15, License - CC BY-SA 3.0
(set-frame-font "Liberation Mono Regular" nil t)
````

There's some issue with this, even though I saw the name of it in the defaults in emacs under `Options > Set Default Font`

````
Debugger entered--Lisp error: (error "Font not available" #<font-spec nil nil
				     Liberation\ Mono\ Regular nil nil nil nil nil nil nil nil nil
				     ((:name . "Liberation Mono Regular")
				      (:user-spec . "Liberation Mono Regular"))
				     >)
````

2026-11-15 Wk 46 Sun - 18:07 +03:00

I've looked into this before,

````sh
# in /usr/share/fonts
$ find . | grep 'Mono' | grep 'Regular'

./liberation-fonts/LiberationMono-Regular.ttf
./noto/NotoSansMono-Regular.ttf
./urw-fonts/NimbusMonoPS-Regular.ttf
./urw-fonts/NimbusMonoPS-Regular.t1
./urw-fonts/NimbusMonoPS-Regular.otf
./urw-fonts/NimbusMonoPS-Regular.afm
````

2026-11-15 Wk 46 Sun - 18:13 +03:00

````lisp
(set-frame-font "Liberation Mono" nil t)
````

This works, but we get another split-second warning that I had to capture. It says

````
Warning (files): Missing `lexical-binding` cookie in {init.el path}
You can add one with `M-x elisp-enable-lexical-binding RET`

See (elisp)Selecting Lisp Dialect` and `(elisp) Converting to Lexical Binding` for more information
````

Though this happens even if we comment it out, so it's unrelated to the font issue at hand.

2026-11-15 Wk 46 Sun - 18:20 +03:00

The same shifting issue is present with `Liberation Mono`. But if we change in to `DejaVu Sans Mono Book` in `Options > Set Default Font` then they're properly aligned:

in

````haskell
─ℤ-swapSidesAndFlip-r-≡ :
    (a b c : ℤ)
  → (a ─ℤ b ≡ c)
  ≡ (a ≡ c +ℤ b)
````

![Pasted image 20261115182218.png](../../../../../../attachments/Pasted%20image%2020261115182218.png)

2026-11-15 Wk 46 Sun - 18:24 +03:00

````lisp
; in /home/lan/src/cloned/cb/lan22h/dotfiles/etc/emacs/init.el

; Source - https://stackoverflow.com/a/6050987
; Posted by Dov Grobgeld, modified by community. See post 'Timeline' for change history
; Retrieved 2026-11-15, License - CC BY-SA 3.0
(set-frame-font "DejaVu Sans Mono Book" nil t)
````

Ok this works fine to make it default.

OK
