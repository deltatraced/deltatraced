---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/002 Weekly Mikan Problem Attempts 26 Wk 45](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md)

Spawned in: [^spawn-entry-ec1d3c](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md#spawn-entry-ec1d3c)

# Journal

2026-11-08 Wk 45 Sun - 16:24 +03:00

A similar argument to [008 Mikan Problem Attempt Entry is-EuclidDiv-unique](008%20Mikan%20Problem%20Attempt%20Entry%20is-EuclidDiv-unique.md) works here!

````haskell
<ℕ-cancel-∙ℕ-l-pos :
    (a b c : ℕ)
  → (a ≠ 0)
  → (a ∙ℕ b) <ℕ (a ∙ℕ c)
  ≃ (b <ℕ c)
<ℕ-cancel-∙ℕ-l-pos a b c a≠0 = {!!}
  where
    to' : (a ∙ℕ b) <ℕₛ (a ∙ℕ c) → (b <ℕₛ c)
    to' (v , p) = {!!}
      where
        h0 : EuclidDiv (suc v) a a≠0 → b <ℕₛ c
        h0 (m , r , r<a , div) .fst = m
        h0 (m , r , r<a , div) .snd = {!!}
          where
            h00 : (Dec (r ≡ 0)) → (<ℕₛ-trichotomy-forgetDis-type c (b +ℕ suc m)) → c ≡ b +ℕ suc m
            h00 (yes r≡0) tri = {!!}
            h00 (no r≠0) (inl₃ (v₂ , p₂)) = {!!}
              where
                p₂-₁ : b +ℕ m ≡ c +ℕ v₂
                p₂-₁ = {!!}
              {-
                  (a ∙ℕ v₂ ≡ 0) × (r ≡ 0)
                  0 ≡ (a ∙ℕ v₂ +ℕ r) ↔subst
                  a ∙ℕ c ≡ a ∙ℕ c +ℕ (a ∙ℕ v₂ +ℕ r) ↔subst
                  a ∙ℕ c ≡ a ∙ℕ c +ℕ a ∙ℕ v₂ +ℕ r ↔subst
                  a ∙ℕ c ≡ a ∙ℕ (c +ℕ v₂) +ℕ r ↔subst
                  a ∙ℕ c ≡ a ∙ℕ (b +ℕ m) +ℕ r ↔subst
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ a ∙ℕ m +ℕ r ↔subst
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ m ∙ℕ a +ℕ r ↔subst
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ (m ∙ℕ a +ℕ r) ↔subst
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ suc v →subst
                    p
              -}
            h00 (no r≠0) (inc₃ c≡b+sm) = c≡b+sm
            h00 (no r≠0) (inr₃ (v₂ , p₂)) = {!!}
````

That is, once we do a trichotomy on the multiple, we can resolve it to contradiction!

In this case I made this decision around this point, which informed splitting on the trichotomy `c`  `(b +ℕ m)`

````haskell
{-
                  a ∙ℕ c ≡ a ∙ℕ (b +ℕ m) +ℕ r ↔subst
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ a ∙ℕ m +ℕ r ↔subst
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ m ∙ℕ a +ℕ r ↔subst
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ (m ∙ℕ a +ℕ r) ↔subst
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ suc v →subst
                    p
-}
````

Also using `<ℕₛ` which just uses `suc` instead of giving one more clause made this clear fast. Since the shift is positive, even though it is a decision point on `suc m`, we can obtain `b +ℕ m ≡ c +ℕ v₂` thanks to both sides having a suc cancelling.

2026-11-08 Wk 45 Sun - 16:25 +03:00

This is also a continuation of

````
-- [book] Proposition 2.3.6 (Multiplication preserves order):
-- (∀ a b c : ℕ) → (a ≠ 0) → (a ∙ℕ b) <ℕ (a ∙ℕ c) ≃ (b <ℕ c)
-- (∀ a b c : ℕ) → (c ≠ 0) → (a ∙ℕ c) <ℕ (b ∙ℕ c) ≃ (a <ℕ b)
-- See <ℕ-∙ℕ-l-pos and <ℕ-∙ℕ-r-pos.
````

The book only required one direction, but I tried to show they're equivalences before, and realized I can't without first solving euclid's lemma. Since I pretty much need to divide `(a ∙ℕ c) <ℕ (b ∙ℕ c)` by c to get back `(a <ℕ b)`!

2026-11-08 Wk 45 Sun - 16:30 +03:00

This case is not symmetric though. No suc on both sides for `p₂`:

````haskell
h00 (no r≠0) (inr₃ (v₂ , p₂)) = {!!} -- Goal

-- Goal: c ≡ b +ℕ suc m
-- ———— Context ———————————————————————————————————————————————
-- p₂  : c ≡ b +ℕ suc m +ℕ suc v₂
-- v₂  : ℕ
-- r≠0 : ¬ r ≡ 0
-- div : suc v ≡ m ∙ℕ a +ℕ r
-- r<a : r <ℕ a
-- r   : ℕ
-- m   : ℕ
-- p   : a ∙ℕ c ≡ a ∙ℕ b +ℕ suc v
-- v   : ℕ
-- a≠0 : a ≠ 0
-- c   : ℕ
-- b   : ℕ
-- a   : ℕ
````

But even if there was, this time we have to subst from the `c` side.

2026-11-08 Wk 45 Sun - 16:42 +03:00

Alright this can work.

````haskell
h00 (no r≠0) (inr₃ (v₂ , p₂)) = {!!}
  {-
      a +ℕ a ∙ℕ suc v₂ ≡ r ↔subst
      a ∙ℕ m +ℕ (a +ℕ a ∙ℕ suc v₂) ≡ a ∙ℕ m +ℕ r ↔subst
      a ∙ℕ m +ℕ a +ℕ a ∙ℕ suc v₂ ≡ a ∙ℕ m +ℕ r ↔subst
      a ∙ℕ suc m +ℕ a ∙ℕ suc v₂ ≡ a ∙ℕ m +ℕ r ↔subst
        a ∙ℕ b +ℕ (a ∙ℕ suc m +ℕ a ∙ℕ suc v₂)
      ≡ a ∙ℕ b +ℕ (a ∙ℕ m +ℕ r) ↔subst
        a ∙ℕ b +ℕ (a ∙ℕ suc m +ℕ a ∙ℕ suc v₂)
      ≡ a ∙ℕ b +ℕ a ∙ℕ m +ℕ r ↔subst
        a ∙ℕ b +ℕ a ∙ℕ suc m +ℕ a ∙ℕ suc v₂
      ≡ a ∙ℕ b +ℕ a ∙ℕ m +ℕ r ↔subst
        a ∙ℕ b +ℕ a ∙ℕ suc m +ℕ a ∙ℕ suc v₂
      ≡ a ∙ℕ (b +ℕ m) +ℕ r ↔subst
      a ∙ℕ (b +ℕ suc m +ℕ suc v₂) ≡ a ∙ℕ (b +ℕ m) +ℕ r ↔subst
      a ∙ℕ c ≡ a ∙ℕ (b +ℕ m) +ℕ r ↔subst
      a ∙ℕ c ≡ a ∙ℕ b +ℕ a ∙ℕ m +ℕ r ↔subst
      a ∙ℕ c ≡ a ∙ℕ b +ℕ m ∙ℕ a +ℕ r ↔subst
      a ∙ℕ c ≡ a ∙ℕ b +ℕ (m ∙ℕ a +ℕ r) ↔subst
      a ∙ℕ c ≡ a ∙ℕ b +ℕ suc v →subst
        p
  -}
````

We also have that `r < a` but since we know `a ≠ 0`,  then `a ∙ℕ suc v₂` must be positive. So we can package the final derivation to the top as `a <ℕ r`. Though, without a positivity argument, even `a ≤ℕ r` suffices to get a contradiction via `r < a`!

2026-11-09 Wk 46 Mon - 05:13 +03:00

Seems I got this wrong though.

````haskell
            h00 (yes r≡0) tri = {!!}
              {-
                c ≡ b +ℕ m ↔subst
                a ∙ℕ c ≡ a ∙ℕ (b +ℕ m) ↔subst -- ↑c
                a ∙ℕ c ≡ a ∙ℕ b +ℕ (a ∙ℕ m) ↔subst -- ↑c
                a ∙ℕ c ≡ a ∙ℕ b +ℕ (m ∙ℕ a) ↔subst -- ↑c
                a ∙ℕ c ≡ a ∙ℕ b +ℕ suc v →subst -- ↑c
                  p
              -}
````

The goal here is `c ≡ b +ℕ suc m `, so this would produce a contradiction. But there shouldn't be a contradiction in this case.

The `suc` requirement on `m` is a complication of using `<ℕₛ`. So we should have in fact gave it `predℕ m` so that `suc (predℕ m)` is `m`.

Saving current work snapshot to `/home/lan/src/cloned/cb/lan22h-experiments/note-files/proj/c06dcc-mikan-problem-logs/partial-dumps/terrance-tao/<ℕ-cancel-∙ℕ-l-pos.agda`.

Even `suc (predℕ m)` is a annoying to work with as it doesn't reduce. Let's handle the `m ≡ 0`
