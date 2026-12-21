---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/012 Weekly Mikan Problem Attempts 26 Wk 48](012%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2048.md)

Spawned in: [^spawn-entry-03a8b1](012%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2048.md#spawn-entry-03a8b1)

# Journal

2026-11-29 Wk 48 Sun - 13:37 +03:00

This is for `_::ₑₛ_`.

I got stuck defining it with this `swapₑₛ` in `EnumSet`:

````haskell
      swapₑₛ : (a₀ a₁ : A) → (as : List A)
             → dataₑₛ ((a₀ :: a₁ :: as)) ≡ dataₑₛ (a₁ :: a₀ :: as)
````

So I tried swapping it for a more symmetrical one swap clause:

````haskell
module _
  {ℓ : Level}
  where
    data EnumSet (A : Type ℓ) : Type (ℓ-suc ℓ) where
      dataₑₛ : List A → EnumSet A
      swapₑₛ : (a₀ a₁ : A) → (as₁ as₂ : List A)
             → (dataₑₛ (as₁ ++ (a₀ :: a₁ :: []) ++ as₂)
             ≡  dataₑₛ (as₁ ++ (a₁ :: a₀ :: []) ++ as₂))
      uniqₑₛ : (a₀ a₁ : A) → (p : a₀ ≡ a₁)
                           → (as : List A)
                           → dataₑₛ (a₀ :: (a₁ :: as)) ≡ dataₑₛ (a₀ :: as)
      truncₑₛ : (es₁ es₂ : EnumSet A) → (p q : es₁ ≡ es₂) → p ≡ q
````

This is also all because we made `_::ₑₛ_` no longer a constructor in order to get access directly to the underlying data without the extra paths, so now we're trying to define it as a map on EnumSet instead.

I'm still unsure about this new swap clause, as it seems to include more complexity than necessary and this will then be mirrored in every definition we make on EnumSet. But with the prior clause, we're stuck here:

````haskell
module _
  {ℓ : Level}
  {A : Type ℓ}
  where
    []ₑₛ : EnumSet A
    []ₑₛ = dataₑₛ []

    _::ₑₛ_ : A → EnumSet A → EnumSet A
    a ::ₑₛ dataₑₛ as = dataₑₛ (a :: as)
    a ::ₑₛ swapₑₛ a₀ a₁ as i = p0 i
      where
        p0 : dataₑₛ (a :: a₀ :: a₁ :: as) ≡ dataₑₛ (a :: a₁ :: a₀ :: as)
        p0 = 
          dataₑₛ (a :: a₀ :: a₁ :: as)
            ≡⟨ {!!} ⟩
          dataₑₛ (a :: a₁ :: a₀ :: as)
            ∎
    a ::ₑₛ uniqₑₛ a₀ a₁ p as i = {!!}
    a ::ₑₛ truncₑₛ as as₁ p q i i₁ = {!!}
````

2026-11-29 Wk 48 Sun - 14:08 +03:00

Going to try to derive the symmetric swap from the first minimal one:

````haskell
    middle-swapₑₛ :
        (a₀ a₁ : A)
      → (as₀ as₁ : List A)
      → dataₑₛ (as₀ ++ (a₀ :: a₁ :: as₁))
      ≡ dataₑₛ (as₀ ++ (a₁ :: a₀ :: as₁))
````

Seems we get similarly stuck due to not yet having concatenation within `dataₑₛ`.

````haskell
    middle-swapₑₛ :
        (a₀ a₁ : A)
      → (as₀ as₁ : List A)
      → dataₑₛ (as₀ ++ (a₀ :: a₁ :: as₁))
      ≡ dataₑₛ (as₀ ++ (a₁ :: a₀ :: as₁))
    middle-swapₑₛ a₀ a₁ [] [] = swapₑₛ a₀ a₁ []
    middle-swapₑₛ a₀ a₁ [] (a₃ :: as₂) = swapₑₛ a₀ a₁ (a₃ :: as₂)
    middle-swapₑₛ a₀ a₁ (a₂ :: as₁) [] = {!!}
    middle-swapₑₛ a₀ a₁ (a₂ :: as₁) (a₃ :: as₂) = {!!}
````

2026-11-29 Wk 48 Sun - 14:33 +03:00

Gonna revert back to

````haskell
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
      truncₑₛ : (es₁ es₂ : EnumSet A) → (p q : es₁ ≡ es₂) → p ≡ q

    infixr 5 _::ₑₛ_
````

and instead attempt to define `dataₑₛ` in terms of it. And see if we can then rephrase single choice in terms of that.

````haskell
    EnumSet-singleChoice :
        (Aₑₛ : EnumSet A)
      → (Aₑₛ ≠ []ₑₛ)
      → ∃ A
````

More on the iterations to solve that problem in `/home/lan/src/cloned/cb/lan22h-experiments/note-files/lan/2026/proj/c06dcc-mikan-problem-logs/partial-dumps/terrance-tao/EnumSet-singleChoice.agda`.

2026-11-29 Wk 48 Sun - 14:42 +03:00

Oh we can't do `EnumSet→List` since this requires an operation that disrespects the paths in EnumSet. We end up having to provide:

````haskell
module _
  {ℓ : Level}
  {A : Type ℓ}
  where
    EnumSet→List : EnumSet A → List A
    EnumSet→List []ₑₛ = []
    EnumSet→List (a ::ₑₛ es) = a :: EnumSet→List es
    EnumSet→List (swapₑₛ a₀ a₁ es i) = {!!} -- Goal here
    EnumSet→List (uniqₑₛ a₀ a₁ p es i) = {!!}
    EnumSet→List (truncₑₛ es es₁ p q i i₁) = {!!}
	
-- Goal: List A
-- ———— Boundary (wanted) —————————————————————————————————————
-- i = i0 ⊢ a₀ :: a₁ :: EnumSet→List es
-- i = i1 ⊢ a₁ :: a₀ :: EnumSet→List es
````

But this is false. For the EnumSet, `{0, 1}` is identified with `{1, 0}`. Any map out of `EnumSet` better respect that it only has "one" input between these, not two here, since they're identified.

So we can't forget from this definition. That said, `dataₑₛ` constructed the enum set from the list, which is easy to do:

````haskell
module _
  {ℓ : Level}
  {A : Type ℓ}
  where
    List→EnumSet : List A → EnumSet A
    List→EnumSet [] = []ₑₛ
    List→EnumSet (a :: as) = a ::ₑₛ (List→EnumSet as)
````
