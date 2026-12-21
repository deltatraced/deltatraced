---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [011 Versions - Subst template strategy entry 26 wk 45](011%20Versions%20-%20Subst%20template%20strategy%20entry%2026%20wk%2045.md)

Spawned in: [^spawn-entry-3a8a23](011%20Versions%20-%20Subst%20template%20strategy%20entry%2026%20wk%2045.md#spawn-entry-3a8a23)

# What?

So the strategy here should change because we changed the syntax in accordance with [010 Subst path obligations and direction of information flow entry 26 wk 45 - Deprecated](010%20Subst%20path%20obligations%20and%20direction%20of%20information%20flow%20entry%2026%20wk%2045%20-%20Deprecated.md)

# Journal

2026-11-04 Wk 45 Wed - 01:43 +03:00

Hmm I talked about subst-chain building rules in [001 Cubical Analysis I Thought Stream 26 Wk 42](001%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2042.md). But anyway, I'm leaving the first `subst-refl` here even if it's redundant:
(d +ℕ b)

````
+ℕ-cancel-r-≃ : (a b c : ℕ) → (a +ℕ c ≡ b +ℕ c) ≃ (a ≡ b)
+ℕ-cancel-r-≃ a b c =
  ((a +ℕ c ≡ b +ℕ c) ≃ (a ≡ b))
    subst-refl
  (λ s → (s ≡ b +ℕ c) ≃ (a ≡ b))
    subst⟨ +ℕ-comm c a ⟩
  ((c +ℕ a ≡ b +ℕ c) ≃ (a ≡ b))
    subst-refl
  (λ s → (c +ℕ a ≡ s) ≃ (a ≡ b))
    subst⟨ +ℕ-comm c b ⟩
  ((c +ℕ a ≡ c +ℕ b) ≃ (a ≡ b))
    ∎subst +ℕ-cancel-l-≃ c a b
````

It's non-computational, and lets us just look at the `subst-refl` part only to see the full argument. And it's part of the skeleton.

(1) we start here

````haskell
+ℕ-cancel-r-≃ : (a b c : ℕ) → (a +ℕ c ≡ b +ℕ c) ≃ (a ≡ b)
+ℕ-cancel-r-≃ a b c =
  ((a +ℕ c ≡ b +ℕ c) ≃ (a ≡ b))
    subst-refl
  ((c +ℕ a ≡ b +ℕ c) ≃ (a ≡ b))
    subst-refl
  ((c +ℕ a ≡ c +ℕ b) ≃ (a ≡ b))
    ∎subst {!!}
````

(2) We fill in the middle, specifying where `s` is for the path we have to supply for `subst⟨_⟩`

````haskell
+ℕ-cancel-r-≃ : (a b c : ℕ) → (a +ℕ c ≡ b +ℕ c) ≃ (a ≡ b)
+ℕ-cancel-r-≃ a b c =
  ((a +ℕ c ≡ b +ℕ c) ≃ (a ≡ b))
    subst-refl
  (λ s → (s ≡ b +ℕ c) ≃ (a ≡ b))
    subst⟨ {!!} ⟩
  ((c +ℕ a ≡ b +ℕ c) ≃ (a ≡ b))
    subst-refl
  (λ s → (c +ℕ a ≡ s) ≃ (a ≡ b))
    subst⟨ {!!} ⟩
  ((c +ℕ a ≡ c +ℕ b) ≃ (a ≡ b))
    ∎subst {!!}
````

You just need to copy the above (/below) expression, put it inside `(λ s → ...)`, remove unnecessary parentheses, and replace the part to transport with `s`.

(3) Then we solve by filling in all holes.

We don't have to delete it, and we can quickly scan the original argument , since for pen/paper math, we would be manipulating these definitions directly like so. The middle tells us where the target of transport is, and the path of that target.

(0) Also if I was just investigating first if the argument would work, I don't yet put the `subst-refl`s if I don't yet need to check anything, but want to put in the algebraic manipulation structure:

````
+ℕ-cancel-r-≃ : (a b c : ℕ) → (a +ℕ c ≡ b +ℕ c) ≃ (a ≡ b)
+ℕ-cancel-r-≃ a b c =
  ((a +ℕ c ≡ b +ℕ c) ≃ (a ≡ b))
  ((c +ℕ a ≡ b +ℕ c) ≃ (a ≡ b))
  ((c +ℕ a ≡ c +ℕ b) ≃ (a ≡ b))
````

Then it is easy to follow with steps 1, 2. Or if I find while doing it it won't work, I can delete it and try something else, or temporarily comment it out if it's partial and I need to check some other work.

In step 0, as you do manipulations, you can copy the previous line, and perform another manipulation, until you reach a state you know you can supply with `∎subst`.

Now that we have a `∎subst`, we can fill in the structure according to steps 1, 2 and finally solve in step 3.
