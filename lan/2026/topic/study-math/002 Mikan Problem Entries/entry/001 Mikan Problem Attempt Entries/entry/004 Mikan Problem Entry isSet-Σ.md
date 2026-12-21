---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned in: [^spawn-entry-813ad6](../001%20Mikan%20Problem%20Attempt%20Entries.md#spawn-entry-813ad6)

# Journal

2026-11-04 Wk 45 Wed - 04:22 +03:00

Through [002 Weekly Mikan Problem Attempts 26 Wk 45](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md)

## isSet-Σ

2026-11-03 Wk 45 Tue - 05:20 +03:00

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : A → Type ℓ₂}
  where
    isSet-Σ :
        (sA : isSet A)
      → (sB : (a : A) → isSet (B a))
      → isSet (Σ[ a ∈ A ] B a)
    isSet-Σ sA sB (a₁ , b₁) (a₂ , b₂) p q = h0
      where
        fst[p≡q] : (ap fst p) ≡ (ap fst q)
        fst[p≡q] i j = isSet→Square sA (ap fst p) (ap fst q) refl refl j i
        h0 : p ≡ q
        h0 i j .fst = fst[p≡q] i jmodule _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : A → Type ℓ₂}
  where
    isSet-Σ :
        (sA : isSet A)
      → (sB : (a : A) → isSet (B a))
      → isSet (Σ[ a ∈ A ] B a)
    isSet-Σ sA sB (a₁ , b₁) (a₂ , b₂) p q = h0
      where
        fst[p≡q] : (ap fst p) ≡ (ap fst q)
        fst[p≡q] i j = isSet→Square sA (ap fst p) (ap fst q) refl refl j i
        h0 : p ≡ q
        h0 i j .fst = fst[p≡q] i j
        h0 i j .snd = {!isSet→Square (sB (fst[p≡q] j i)) (ap snd p)!}
          -- isProp→any-SquareP (λ i' j' → (prB (fst[p≡q] j' i')))
          --   (ap snd p) (ap snd q) refl refl j i

        h0 i j .snd = {!isSet→Square (sB (fst[p≡q] j i)) (ap snd p)!}
          -- isProp→any-SquareP (λ i' j' → (prB (fst[p≡q] j' i')))
          --   (ap snd p) (ap snd q) refl refl j i
````

We were able to solve this for `isSet-subtype` thanks to `isProp→any-SquareP`. But we don't have this for Set. The above would just give an error:

````haskell
/home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/lib/g-mkn-comm/mkn-comm2/src/mkn-comm2.agda:29.58-66: error: [UnequalTerms]
The terms
  p i₁ .fst
and
  primHComp
  (λ i' →
     Agda.Primitive.Cubical.primPOr (i ∨ ~ i) (j ∨ ~ j)
     (λ o →
        hcomp-sys.sys (∂ i)
        (λ { j₁ (i = i0) → refl
           ; j₁ (i = i1)
               → lect-2-8-sets-and-higher-types.p1 sA (ap (λ r → fst r) p)
                 (ap (λ r → fst r) q) refl refl i j refl refl j₁
           ; j₁ (j₁ = i0)
               → transport-filler
                 (λ i₂ → ap (λ r → fst r) p i₂ ≡ ap (λ r → fst r) q i₂) refl i
           })
        i' o j)
     (Agda.Primitive.Cubical.primPOr j (~ j)
      (λ o → ap (λ r → fst r) q i) (λ o → ap (λ r → fst r) p i)))
  ((λ { (i = i0) → refl
      ; (i = i1)
          → lect-2-8-sets-and-higher-types.p1 sA (ap (λ r → fst r) p)
            (ap (λ r → fst r) q) refl refl i j refl refl i0
      ; (i0 = i0)
          → transport-filler
            (λ i₂ → ap (λ r → fst r) p i₂ ≡ ap (λ r → fst r) q i₂) refl i
      })
   _ j)
are not equal at type A
when checking that the expression ap snd p has type _a_116 ≡ _c_118
````

The main issue is that because this is a dependant pair, we *are* required a square in `B (fst[p≡q] i j)` so we have to give a SquareP in order to solve this.

Anyway for now at least, we do not need this. `isSet-subtype` suffices.
