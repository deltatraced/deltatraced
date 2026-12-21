---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/008 Cubical Analysis I Thought Stream 26 Wk 45](008%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2045.md)

Spawned in: [^spawn-entry-fb7e29](008%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2045.md#spawn-entry-fb7e29)

# What?

## Deprecated

2026-11-14 Wk 46 Sat - 23:25 +03:00

Deprecated since we're phasing out the syntax: [018 subst chain phasing out - Entry 26 Wk 46](018%20subst%20chain%20phasing%20out%20-%20Entry%2026%20Wk%2046.md)

# Journal

2026-11-04 Wk 45 Wed - 12:49 +03:00

````haskell
  ((a +ℕ c) ≤ℕ (d +ℕ b))
    subst-refl
  (λ s → (a +ℕ c) ≤ℕ s)
    subst⟨ {!+ℕ-comm d b!} ⟩ -- Goal
  ((a +ℕ c) ≤ℕ (b +ℕ d))
    ∎subst ≤ℕ-inequal-+ℕ-l a b c d a≤b c≤d
	
-- Goal: b +ℕ d ≡ d +ℕ b
-- Have: d +ℕ b ≡ b +ℕ d
````

I didn't realize this. This is counterintuitive since it is opposite of path composition syntax!

````haskell
test : (b d : ℕ) → d +ℕ b ≡ b +ℕ d
test b d =
  d +ℕ b
    ≡⟨ {!!} ⟩ -- Goal
  b +ℕ d
    ∎
	
-- Goal: d +ℕ b ≡ b +ℕ d
-- ———— Context ———————————————————————————————————————————————
-- d : ℕ
-- b : ℕ
````

I need to swap the direction in `subst⟨_⟩`.

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {a â : A}
  where
    step-subst :
        (B : A → Type ℓ₂)
      → (p : a ≡ â)
      → (b̂ : B â)
      → B a
    step-subst B p b̂ = subst B (sym p) b̂
````

We begin taking from below, which should be `B â` not `B a`. So we need to apply `sym p`.

I'll have to fix the previous ones I made, but it's a good opportunity to be consistent with adding `subst-refl` between each transform to make it clear.

````haskell
        h0 : (a +ℕ zero) ≤ℕ (b +ℕ zero)
        h0 =
          (a +ℕ zero) ≤ℕ (b +ℕ zero)
            subst-refl
          (λ s → (a +ℕ zero) ≤ℕ s)
            subst⟨ +ℕ-idr b ⟩
          (a +ℕ zero) ≤ℕ b
            subst-refl
          (λ s → s ≤ℕ b)
            subst⟨ +ℕ-idr a ⟩
          a ≤ℕ b
            ∎subst a≤b
````

should be more clear than

````haskell
        h0 : (a +ℕ zero) ≤ℕ (b +ℕ zero)
        h0 =
          (λ s → (a +ℕ zero) ≤ℕ s)
            subst⟨ +ℕ-idr b ⟩
          (λ s → s ≤ℕ b)
            subst⟨ +ℕ-idr a ⟩
          a ≤ℕ b
            ∎subst a≤b
````

which would need more parsing, and more so in less trivial cases.

2026-11-05 Wk 45 Thu - 05:12 +03:00

Since transport moves from below to above, where the goal is at the first statement, I guess it should be as before. Path composition syntax has the goal *below* so we would expect paths to go up to down.

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {a â : A}
  where
    -- because the goal in a subst chain is below to above, we
    -- supply the symmetric path `p` so we can still read the
    -- path direction as above to below to be consistent with
    -- path composition chains.
    step-subst :
        (B : A → Type ℓ₂)
      → (p : â ≡ a)
      → (b : B a)
      → B â
    step-subst B p b = subst B (sym p) b
````

Anyway for now I think it is better to still be consistent with path composition chains when it comes to supply paths. When we're building subst chains, we will need to be aware that the type of our expression is from the furthest one up.

I'm still conflicted.  it still can bring confusion now, if we simultaneously think *we're reaching for the goal above* and *we need a path from above to below*. So I will revert this change not to introduce this discrepancy. When people notice the symmetry of obligations with path composition chains, it maybe better ought remind them of the direction of the goal.

This also means we should use `_∎subst_` *above* and we've been using it *below*!

2026-11-05 Wk 45 Thu - 06:05 +03:00

Hmm. Not sure how to go about trying to design this with function composition syntax right now to force the goal below. A map composition chain seems like it will have to deal with variance in the type definition of its previous map, which is more complicated than what we currently have.

Partial attempt at `/home/lan/src/cloned/cb/lan22h-experiments/note-files/proj/c06dcc-mikan-problem-logs/partial-dumps/general/step-subst.agda` `(1)`.

Anyway, I've already made the mistake of assuming `_∎subst_` is below, and writing the entire chain backwards. So it will be best to show it in alignment with the data processing direction, and have it above, even though it goes against path chains, because that's the direction of flow!

We're going to include this too.

````
    -- Supply an initial definition to transform
    _→subst_ : (B : Type ℓ) → B → B
    B →subst b = b
````

This will warrant a change to the explanation in [009 Subst template strategy entry 26 wk 45 - Latest - Deprecated](009%20Subst%20template%20strategy%20entry%2026%20wk%2045%20-%20Latest%20-%20Deprecated.md)

2026-11-05 Wk 45 Thu - 09:18 +03:00

To make the syntax more compact, we'll have `subst-refl` and friends in the start, rather than the middle, so it isn't awkward when they share the same line as the definitions. But we will keep `subst⟨` the same, so that we have one line for the target specification and another for the path obligation. Let's also rename `subst-refl` to `↔subst` to keep them all the same size and avoid annoying indentations.

Unfortunately according to https://agda.readthedocs.io/en/latest/language/mixfix-operators.html we can't setup prefix and postfix precedence, so we will go with putting `_↔subst_` and `_∎subst_` at the end of the same line after `B` is specified instead.

Snapshot at `/home/lan/src/cloned/cb/lan22h-experiments/note-files/proj/c06dcc-mikan-problem-logs/partial-dumps/general/step-subst.agda` `(2)`.

[009 Subst template strategy entry 26 wk 45 - Latest - Deprecated](009%20Subst%20template%20strategy%20entry%2026%20wk%2045%20-%20Latest%20-%20Deprecated.md) Version 3 should correspond.
