---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/012 Weekly Mikan Problem Attempts 26 Wk 48](012%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2048.md)

Spawned in: [^spawn-entry-07ba66](012%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2048.md#spawn-entry-07ba66)

# Journal

2026-11-29 Wk 48 Sun - 14:53 +03:00

Where we're currently at:

````haskell
module _
  {ℓ : Level}
  {A : Type ℓ}
  where
    EnumSet-singleChoice :
        (S : EnumSet A)
      → (S ≠ []ₑₛ)
      → ∃ A
    EnumSet-singleChoice []ₑₛ ¬p = ∅-rec (¬p refl)
    EnumSet-singleChoice (a ::ₑₛ S) ¬p = in-∃ a
    EnumSet-singleChoice (swapₑₛ a₀ a₁ S i) ¬p = squash (in-∃ a₀) (in-∃ a₁) i
    EnumSet-singleChoice (uniqₑₛ a₀ a₁ p S i) ¬p = in-∃ a₀
    EnumSet-singleChoice (truncₑₛ S₁ S₂ p q i j) ¬p =
      {! EnumSet-singleChoice S₂   !} -- Goal here
	  
-- Goal: ∃ A
-- ———— Boundary (wanted) —————————————————————————————————————
-- j = i0 ⊢ EnumSet-singleChoice S₁ ¬p
-- j = i1 ⊢ EnumSet-singleChoice S₂ ¬p
-- i = i0 ⊢ EnumSet-singleChoice (p j) ¬p
-- i = i1 ⊢ EnumSet-singleChoice (q j) ¬p
-- Have: S₂ ≠ []ₑₛ → ∃ A
-- ———— Boundary (actual) —————————————————————————————————————
-- j = i0 ⊢ EnumSet-singleChoice S₂
-- j = i1 ⊢ EnumSet-singleChoice S₂
-- i = i0 ⊢ EnumSet-singleChoice S₂
-- i = i1 ⊢ EnumSet-singleChoice S₂
-- ———— Context ———————————————————————————————————————————————
-- ¬p : truncₑₛ S₁ S₂ p q i j ≠ []ₑₛ
-- j  : I
-- i  : I
-- q  : S₁ ≡ S₂
-- p  : S₁ ≡ S₂
-- S₂ : EnumSet A
-- S₁ : EnumSet A
-- A  : Type ℓ
-- ℓ  : Level
````

2026-11-29 Wk 48 Sun - 14:54 +03:00

First, how is it that a term `EnumSet-singleChoice S₂ ¬p` even possible?  We can see that `EnumSet-singleChoice S₂` expects `S₂ ≠ []ₑₛ` next,
and `truncₑₛ S₁ S₂ p q i j ≠ []ₑₛ` is not that type!

2026-11-29 Wk 48 Sun - 15:13 +03:00

Oh it was because it was taking a square!

* `EnumSet-singleChoice (p j)` has type `p j ≠ []ₑₛ → ∃ A`
* `EnumSet-singleChoice (truncₑₛ S₁ S₂ p q i j)` has type `truncₑₛ S₁ S₂ p q i j ≠ []ₑₛ → ∃ A`

Because the input was a square, then it could take exactly the type of `¬p`!

That explains the type, but of course this is not a solution, since it is exactly the case we're in and won't terminate. But at least it explains the strange terms expected of us.

2026-11-29 Wk 48 Sun - 15:28 +03:00

Also rewriting

````diff
module _
  {ℓ : Level}
  where
    data EnumSet (A : Type ℓ) : Type (ℓ-suc ℓ) where
      []ₑₛ : EnumSet A
      _::ₑₛ_ : A → EnumSet A → EnumSet A
      swapₑₛ : (a₀ a₁ : A) → (as : EnumSet A)
                         → (a₀ ::ₑₛ (a₁ ::ₑₛ as)) ≡ (a₁ ::ₑₛ (a₀ ::ₑₛ as))
      uniqₑₛ : (a₀ a₁ : A) → (p : a₀ ≡ a₁)
                           → (as : EnumSet A)
                           → (a₀ ::ₑₛ (a₁ ::ₑₛ as)) ≡ (a₀ ::ₑₛ as)
-     truncₑₛ : (es₁ es₂ : EnumSet A) → (p q : es₁ ≡ es₂) → p ≡ q
+     truncₑₛ : isSet (EnumSet A)
````
