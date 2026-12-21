---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/023 Reading HoTT Book Thought Stream](023%20Reading%20HoTT%20Book%20Thought%20Stream.md)

Spawned in: [^spawn-entry-1d3deb](023%20Reading%20HoTT%20Book%20Thought%20Stream.md#spawn-entry-1d3deb)

Prev: [024 Reading Hott Book Thought Stream 26 Wk 47](024%20Reading%20Hott%20Book%20Thought%20Stream%2026%20Wk%2047.md)

# Journal

2026-11-24 Wk 48 Tue - 14:30 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 51, chp 1

Here the authors discuss how `J` (path induction) is interpreted. They have also based path induction, which is a repackaging of the same thing.

So for `ℕ`, its induction principle `ℕ-ind` asks an element in the zero case, and then for the induction of the prior case. For `_⊎_` it's for the two cases `inl` and `inr`.

They note that it can be confusing to interpret `J` this way, because one could think there's only one case, `refl`. But we know that in homotopy type theory equality may not be propositional, and so there are more paths than the constant path `refl`. And the way it is interpreted instead is as an induction over families of equalities, fixing the left endpoint: `a ≡ y`. This is a family of equalities indexed by `y`. `J` says it suffices to know `refl` for when `y ＝ a` for some definition `C a a refl` , and if we know `a ≡ y`, then we know
`C a y p`.

So this does allow us to have more than just the `refl` path, because it's not allowing multiple endpoints in the equality to vary, but only one. If the leftpoint is fixed, then the other endpoint doesn't have to be, and the definition can be inductively generated from the refl case.

They use the visual intuition of contractibility here, where if you fix two endpoints of rope around a disk for example, there is no way to pull that rope towards a centeral point, but if you only fix one point, then the family of equality types trace the pulling of that rope from any point back to the central point.

2026-11-24 Wk 48 Tue - 15:23 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 54, chp 1

Here they mention: Homotopy type theory builds on intensional Martin-Lof type theory. Extensional type theory has no proof irrelevance, and also no distinction
between judgmental and definitional equality it seems. So it is extensional because it assumes proof irrelevance, and so it can encode up to h-level 2 types (sets).

Also some intensional type theories also further impose Axiom K (refl is the only proof of equality) and uniqueness of identity proofs (UIP) (equating any two proofs of equality), destroying higher homotopical structure (> h-level 2).

2026-11-25 Wk 48 Wed - 02:15 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 59, chp 2

Suppose `(A : Type) (a₀ a₁ : A) (p : a₀ ≡ a₁)`,

Here they motivate homotopy as a notion of equality of paths because strict equality would require `p ∙ p⁻¹ ＝ refl` which is not necessarily true.

So a homotopy `H : A × [0, 1] → B` between two continuous maps `f₁ f₂ : A → B` satisfies by definition:

````
H a 0 ＝ f₁ a
H a 1 ＝ f₂ a
````

and can be seen as a continuous deformation from `f₁` to `f₂` as we progress across the interval `[0, 1]`.

We can show this in cubical agda, using propositional equality but where we agree upon ourselves meta-theoretically to only solve by `refl` so that `≡` coincides with `＝`:

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  where
    isHomotopy :
        (f₁ f₂ : A → B)
      → (H : A → I → B)
      → A
      → Type ℓ₂
    isHomotopy f₁ f₂ H a = (H a i0 ≡ f₁ a) × (H a i1 ≡ f₂ a)

module _ private
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  {f₁ f₂ : A → B}
  {H : f₁ ≡ f₂}
  {a : A}
  where
    H-isHomotopy : isHomotopy f₁ f₂ (λ a i → H i a) a
    H-isHomotopy .fst = refl
    H-isHomotopy .snd = refl
````

So we know that path equality between maps `H : f₁ ≡ f₂` is a homotopy satisfying our definition.

So now with equality of paths, instead of a strict equality where we expect `p ∙ p⁻¹ ＝ refl` which we don't want, instead we use a homotopy of paths.

````haskell
module _
  {ℓ : Level}
  {A : Type ℓ}
  where
    isPathHomotopy :
        (p₁ p₂ : I → A)
      → (H : I → I → A)
      → Type ℓ
    isPathHomotopy p₁ p₂ H = (H i0 ≡ p₁) × (H i1 ≡ p₂)

module _ private
  {ℓ : Level}
  {A : Type ℓ}
  {a₀ a₁ : A}
  {p₁ p₂ : a₀ ≡ a₁}
  {H : p₁ ≡ p₂}
  where
    H-isPathHomotopy : isPathHomotopy (λ i → p₁ i) (λ i → p₂ i) (λ i j → H i j)
    H-isPathHomotopy .fst = refl
    H-isPathHomotopy .snd = refl
````

Since we're operating on paths, this time our homotopy is a square path A, or a path of paths in A.

Notice in the above propositional equality `≡` coincides with judgmental equality `＝` due to solving by refl (after pattern matching),

so our condition for equality of paths in `A` is to get a homotopy `H : I → I → A`  such that, definitionally:

````
H i0 ＝ p
H i1 ＝ q
````

So this provides some motivation for why equality/paths are a map out of the interval! Since we want equalities to be determined by giving a homotopy,
and a homotopy is a relation on maps. And since its definition requires that endpoints are definitionally equal in that way,
the interval machinery is baked into the type theory, where judgmental equalities are determined.

This weaker notion of equality we're using (homotopies), tells us that two things are equal in so far they can be continuously deformed into one another. Or put another way, when they can losslessly encode one another. This is weaker in the sense this holds in cases where strict/judgmental equality does not. So judgmental equality would be too strong and thus restrict us out of higher order homotopical structures.

Now thanks to the homotopy as equality, we do have `p ∙ p⁻¹ ≡ refl` which itself asks for a square homotopy that we can provide, as we did in `∙-invr`.

2026-11-25 Wk 48 Wed - 04:07 +03:00

Spawn [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/026 Errata - Reading Hott Book Thought Stream 26 Wk 48](026%20Errata%20-%20Reading%20Hott%20Book%20Thought%20Stream%2026%20Wk%2048.md) ^spawn-entry-693b9a

2026-11-26 Wk 48 Thu - 09:56 +03:00

(aside)
https://1lab.dev/1Lab.Path.html#76869

Oooh! That `[ ] Equations` button! It displays the path justifications! I thought the justification was like auto-inferred or something!

You can also toggle this and hidden code through the `aA` which lets you view controls!
(/aside)

2026-11-26 Wk 48 Thu - 12:09 +03:00

(aside)
https://github.com/the1lab/1lab/blob/main/CONTRIBUTING.md#formatting-equational-reasoning This is a similar guideline to what I do, indent path justifications further in.

The first one is interesting, I tried this but moved away because I want to keep my code below 80 character, since I split my screen. I guess with no wrapping, it could work to let the justification be on its own to the right, and maybe it can be subject to its own 80 characters or something (so that we could go all the way to the right and still see all the paths, if
we want)

https://github.com/the1lab/1lab/blob/d45acb1d16acb2472ade6f1cfbad4ba00867ad1c/src/1Lab/Path.lagda.md

They use LaTeX drawing! Like this drawing code: https://github.com/the1lab/1lab/blob/d45acb1d16acb2472ade6f1cfbad4ba00867ad1c/src/1Lab/Path.lagda.md#L1922 and its corresponding drawing in https://1lab.dev/1Lab.Path.html#76869.

(/aside)

2026-11-26 Wk 48 Thu - 08:56 +03:00

Spawn [027 Impl for Well founded trees - Entry 26 Wk 48](027%20Impl%20for%20Well%20founded%20trees%20-%20Entry%2026%20Wk%2048.md) ^spawn-entry-7fe94a
