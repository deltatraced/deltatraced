---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/010 Weekly Mikan Problem Attempts 26 Wk 46](010%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2046.md)

Spawned in: [^spawn-entry-babf0e](010%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2046.md#spawn-entry-babf0e)

# Journal

2026-11-10 Wk 46 Tue - 15:12 +03:00

````haskell
-- We will use a higher inductive type for an enumerable set.
-- We start with a definition similar to the list, but then we identify
-- permutations and duplications.
module _
  {ℓ : Level}
  where
    data EnumSet (A : Type ℓ) : Type (ℓ-suc ℓ) where
      []ₑₛ : EnumSet A
      _::ₑₛ_ : A → EnumSet A → EnumSet A
      swapₑₛ : (a b : A) → (cs : EnumSet A)
                         → (a ::ₑₛ (b ::ₑₛ cs)) ≡ (b ::ₑₛ (a ::ₑₛ cs))
      uniqₑₛ : (a₀ a₁ : A) → (p : a₀ ≡ a₁)
                           → (bs : EnumSet A)
                           → (a₀ ::ₑₛ (a₁ ::ₑₛ bs)) ≡ (a₀ ::ₑₛ bs)
````

I wonder if we're going to need to add a set truncation clause to this. I could try to prove it's a set given its payload is a set. This should be an enumerable set, we should be able to inspect its elements, it just will have fewer a list.

2026-11-10 Wk 46 Tue - 15:50 +03:00

````haskell
module _
  {ℓ : Level}
  {A : Type ℓ}
  where
    ∈ₑₛ-splitOnDec :
        {a b : A}
      → (Dec (a ≡ b))
      → (Dec≡ A)
      → EnumSet A
      → Type ℓ-zero

    ∈ₑₛ : (Dec≡ A) → A → EnumSet A → Type ℓ-zero
````

Not sure how to prove this. The `swap` and `uniq` obligations end up requiring paths in `Type`.

We can add

````haskell
      truncₑₛ : (a b : EnumSet A) → (p q : a ≡ b) → p ≡ q
````

to `EnumSet` for set truncation so we don't have to prove it's a set.

Instead of making a `⊤/∅` type code for `∈ₑₛ`, I thought to try to use an element's index, but that won't work, since `swap` makes it so that indices do not track elements. You'd get a contradiction if you trusted that there `a` is in index 0 here: `[a, b]`. Because this is equal to `[b, a]` and there's no `a` at index 0 anymore.

We can true code in Bool. Give `true` or `false`, but the same issue with establishing paths will be there.

2026-11-10 Wk 46 Tue - 16:13 +03:00

I remember encountering a "here there" way of encoding inclusion before as a data type. We can try this.

Maybe something like this:

````haskell
module _
  {ℓ : Level}
  {A : Type ℓ}
  where
    data ∈ₑₛ : Type (ℓ-suc ℓ) where
      ∈ₑₛ-here : A → EnumSet A → ∈ₑₛ
      ∈ₑₛ-there : EnumSet A → ∈ₑₛ
````

Maybe without a `nowhere` since that shouldn't be encodable.
