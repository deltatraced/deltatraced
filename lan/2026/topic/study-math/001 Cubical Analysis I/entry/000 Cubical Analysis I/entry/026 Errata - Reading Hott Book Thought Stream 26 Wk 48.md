---
context_type: entry
---

Parent: [[lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I]]

Spawned by: [[lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/025 Reading Hott Book Thought Stream 26 Wk 48]]

Spawned in: [[lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/025 Reading Hott Book Thought Stream 26 Wk 48#^spawn-entry-693b9a|^spawn-entry-693b9a]]

# Journal

2026-11-25 Wk 48 Wed - 04:07 +03:00

(quote)

2026-11-25 Wk 48 Wed - 02:15 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 59, chp 2

Suppose `(A : Type) (a₀ a₁ : A) (p : a₀ ≡ a₁)`,

Here they motivate homotopy as a notion of equality of paths because strict equality would result in `p ∙ p⁻¹ ≡ refl`, and this is not necessarily true.

Though it is true for sets:

```haskell
module _
  {ℓ₁ : Level}
  {A : Type ℓ₁}
  {a₀ a₁ : A}
  where
    forSets-∙-elim :
        (sA : isSet A)
      → (p : a₀ ≡ a₁)
      → (p ∙ (sym p)) ≡ refl
    forSets-∙-elim sA p i = sA a₀ a₀ (p ∙ sym p) (λ i → a₀) i
```

(/quote)

This is generally true too. See `∙-invr`. The point was more about `p ∙ p⁻¹ ＝ refl` being too strong. So we don't need that `forSets` definition either because we already have a more general theorem. We just construct that square with a 2D hcomp (filling a cube) as we did there.

