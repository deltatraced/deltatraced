---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/025 Reading Hott Book Thought Stream 26 Wk 48](025%20Reading%20Hott%20Book%20Thought%20Stream%2026%20Wk%2048.md)

Spawned in: [^spawn-entry-7fe94a](025%20Reading%20Hott%20Book%20Thought%20Stream%2026%20Wk%2048.md#spawn-entry-7fe94a)

# Journal

2026-11-26 Wk 48 Thu - 08:56 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 157 chp 5.3

Implementing natural numbers as well founded trees. It seems we're building trees in this shape to encode the naturals:

````
0    ∘
   /
  ∘

------------

1    ∘
       \
        ∘
       /
     ∘ 

------------

2     ∘
        \
          ∘
            \ 
              ∘
            /
           ∘ 

------------

n     ∘
        ⋱
           ∘
          /
         ∘ 
````

so `suc` will always take a prior tree, and just put it to the right one extra row above.

It is shaped this way because we're using a well founded tree with only 2 labels max (for each constructor) in each row, and also, the left label must be a leaf while the right label can be an arbitrary subtree of the same constraints!

With these constraints on the trees that can be made, they can all directly be assigned a unique natural number!

2026-11-26 Wk 48 Thu - 09:57 +03:00

Here they also implement `W` types, so we can be guided with this.

https://1lab.dev/Data.Wellfounded.W.html

Before checking it, I worked with the following as guided by the HoTT book:

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  where
    data WTree {Lbl : Type ℓ₁} (Arity : Lbl → Type ℓ₂)
               : Type (ℓ-max ℓ₁ ℓ₂) where
      -- *sup*remum
      wt-sup :
          (l : Lbl)
        → (Arity l → WTree (λ l' → Arity l'))
        → WTree (λ l' → Arity l')
````

which allowed us to instantiate it for the naturals:

````haskell
WTree-ℕ : Type
WTree-ℕ = WTree (λ (lbl : Fin 2) → Fin2-rec (Fin 0) (Fin 1) lbl)

WTree-ℕ-zero : WTree-ℕ
WTree-ℕ-zero = wt-sup zeroᶠ (λ ar₀ → Fin0-rec {A = WTree-ℕ} ar₀)

WTree-ℕ-suc : WTree-ℕ → WTree-ℕ
WTree-ℕ-suc n =
  wt-sup {Lbl = WTree-ℕ-Lbl} {Arity = WTree-ℕ-Arity} (sucᶠ zeroᶠ)
         (λ ar₁ → n)
````

But then I was not sure if this definition is general enough. Sure it works for `ℕ` because its subtrees share the same type as it. So the procedure is just mirrored one layer down. The HoTT book does show that this is as intended, they do not signify introducing a new `W`.

This definition below could allow that variability I was curious about:

````haskell
module _
  {ℓ₁ ℓ₂ ℓ₃ ℓ₄ : Level}
  where
    data WTree {Lbl : Type ℓ₁} (Arity : Lbl → Type ℓ₂)
               : Type (ℓ-max (ℓ-max ℓ₁ ℓ₂) (ℓ-max ℓ₃ ℓ₄)) where
      -- *sup*remum
      wt-sup :
          (l : Lbl)
        → {Lbl' : Type ℓ₁}
        → {Arity' : Lbl' → Type ℓ₂}
        → (Arity l → WTree (λ l' → Arity l'))
        → WTree (λ l' → Arity l')
````

But it doesn't seem to be the intended definition. https://1lab.dev/Data.Wellfounded.W.html confirms this too.

The reason I was thinking of that variant is because shouldn't we need the type for *all* trees? This should be a possible tree for some inductive type:

````
             ∘
           /   \ 
         /      \
        ∘        ∘
      / | \     / 
     ∘  ∘  ∘   ∘
````

Assume the above tree shows all possible options. To illustrate, let's redraw the encoded 2 from above, by showing all options, and the ones unchosen being marked `×`:

````
2     ∘
        \
          ∘
            \ 
              ∘
            /
           ∘ 

-->

2     ∘
    /   \
  ×       ∘
        /   \ 
      ×       ∘
            /   \
           ∘     ×
````

For the natural numbers, this is no option, because each subtree mirrors the same constraints as its parents (same number of labels, and same number of argument arity per label)

So this is the general shape for the natural number well founded tree, with unused options marked:

````
n     ∘
    /   ⋱
  ×        ∘
         /   ⋱
        ×      ∘
              /  \
             ∘    ×
````

(repeated twice so that repeating pattern is more clear by self-symmetry if shifted down to  second ⋱)

We have the 0 part in the bottom:

````
0    ∘
   /   \
  ∘     ×
````

And then we keep adding via succ the extra arms in the next row above. Importantly with the `×`s now, we can count the maximum number of labels on every row, and find out that they are always 2. And on every row, we will always find that the left choice will always either not be chosen or result in a leaf (termination) if chosen.

* 

Now for the below, it could be an inductive type with two constructors, the left constructor takes 3 arguments, and that's it. While the right constructor takes nullary 1 argument... and that's it.

````
             ∘
           /   \ 
         /      \
        ∘        ∘
      / | \     / 
     ∘  ∘  ∘   ∘
````

But nothing stops us from making these arguments more complicated, for example

````
             ∘
           /   \ 
         /      \
        ∘        ∘
      / | \     / 
     ∘  b  ∘   a
````

Make it so that node `a` (only argument of 2nd constructor) is the natural number well founded tree, while node `b` is `⊤ ⊎₃ ⊤ ⊎₃ ⊤` and has 3 nullary constructors.

These would be two possible instances (we use star `⋆` to clarify where a new subtype is put in, and also root.):

````
2nd constructor, which has the argument natural number 3.

                ⋆
             /     \
           /         \ 
         /            \
       ×               ∘
                      / 
                     ⋆
                   /   \
                 ×      ∘
                      /   \
                    ×      ∘ 
                         /   \
                        ∘     ×


--------------
1st constructor, its 2nd argument has `inr ⊤`

                ⋆
             /     \
           /         \ 
         /            \
        ∘              ×
      / | \             
     ∘  ⋆  ∘          
      / | \             
    ×   ×   ∘            
            |              
            ∘                
````

It has `2` for a and `inr ⊤` for `b`.

Note that for each odd row, there must exist only one `∘` and the rest must be `×`. This is because each odd row determines the choice of constructor, while each even row > 0 determines arguments (and row 0 is always present as star).

Let's say we want to show a tree diagram that encapsulates every possible instance of `⊤ ⊎ ⊤ ⊎ ⊤`. We can indicate this by using `⊕` on the odd row, to explicate the fact we're showing *alternatives* and so we cannot be an instance (and also we are aware of the rules, we could just use the same symbol `∘` but it could be mistaken for a mistyped tree diagram)

````
      ∘
    / | \          ∘            ∘            ∘ 
   /  |  \    ≡  / | \   XOR  / | \   XOR  / | \
  ⊕   ⊕   ⊕     ∘  ×  ×      ×  ∘  ×      ×  ×  ∘ 
  |   |   |     |               |               |
  ∘   ∘   ∘     ∘               ∘               ∘
````

Now we can show, in a single diagram, all possible forms our new inductive type is taking:

````
0                ⋆
              /     \
            /         \ 
          /            \
1        ⊕              ⊕
       / | \           / 
2     ∘  ⋆  ∘         ⋆
       / | \        /   ⋱
3    ⊕   ⊕   ⊕    ×       ⋆
     |   |   |          /   ⋱
4    ∘   ∘   ∘         ×      ⋆
                            /   \
5                          ∘     ×
````

So this is our counterexample, at last. Count the constructors (# labels) every odd row (per argument, dependant on prior choice for the label):

````
0
1 2
2 
3 (0 → 0 3 0) (1 → 2)
4
5 (1 → 2)
````

Our `WTree` type could not represent this inductive data type directly. becuse `Arity` as a type changes per label and per argument.

But anyway I think this initial definition doesn't intend to cover those.

2026-11-26 Wk 48 Thu - 13:58 +03:00

This is actually wrong. `suc` is a constructor, *then* it takes a subtree.

````
      ⋆
    /   ⋱
  ×        ⋆
         /   ⋱
        ×      ⋆
              /  \
             ∘    ×
````

It's like this:

````
      ⋆
    /   ⋱
  ×        ∘
           |
           ⋆
         /   ⋱
        ×     ∘
              |
              ⋆
            /   \
           ×     ∘
               /   \
              ∘     ×
````

2026-11-26 Wk 48 Thu - 18:30 +03:00

````
https://ncatlab.org/nlab/show/W-type

If one discards the requirement that the trees be well-founded, then the notion of 𝒲-type becomes that of a coinductive type called an M-type (presumably since “M” is like a “W” upside down).
````

Oh wow! That's a funny way to name these! They really are co!

* https://ncatlab.org/nlab/show/W-type
* -> 10.1016/S0049-237X(09)70189-2 `Constructive Mathematics and Computer Programming Per Martin-Löf`
