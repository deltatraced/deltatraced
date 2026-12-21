---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/016 Cubical Analysis I Thought Stream 26 Wk 46](016%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2046.md)

Spawned in: [^spawn-entry-ec0602](016%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2046.md#spawn-entry-ec0602)

# Journal

2026-11-14 Wk 46 Sat - 21:52 +03:00

So subst chains in some cases can just be replaced by path composition syntax in lines, and then a single transport in the end if needed.

We've been preferring to write equivalences between lines rather than equalities. Here's one restriction with equalities:

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  {f : A → B}
  where
    test :
        (a₀ a₁ : A)
      → (f a₀ ≡ f a₁)
      ≡ (a₀ ≡ a₁)
    test = {!!}
````

This will fail, due to universe levels of `B` and `A` differing, and equality requires points in the same universe level. Equivalence here would not fail.

* 

````haskell
─ℤ-swapSidesAndFlip-r :
    (a b c : ℤ)
  → (a ─ℤ b ≡ c)
  ≡ (a ≡ c +ℤ b)
````

But there are definitions like this that can be directly derived as a path composition. I guess we can keep the convention of using equivalence by default, and just use `au` here to try to avoid duplication in proof writing.

Many subst chains we've written can be rewritten accordingly as path compositions, with a context specifying `ap`, and maybe if we only care to subst across lines, then we can add a `subst-in-l`  and `subst-in-r` to do a final transport. These just are `subst` but taking the input first to then have a path.

But even in writing these, they would require that we're in the same universe level, unless we use equivalence.

As long as we accept that the definitions live in the same universe, we can just give a path in that universe of points themselves being definitions.

````haskell
module _
  {ℓ : Level}
  {A B : Type ℓ}
  where
    transport-in-l : A → (A ≡ B) → B
    transport-in-l a p = transport p a 

    transport-in-r : B → (A ≡ B) → A
    transport-in-r b p = transport (sym p) b
````

````haskell
    to' : 
        (a b c : ℤ)
      → (a ─ℤ b ≡ c)
      → (a ≡ c +ℤ b)
    to' a b c a-b≡c =
      transport-in-l
        a-b≡c ←|
      (a ─ℤ b ≡ c)
        ≡⟨ ap (λ s → s ≡ c)
           refl ⟩
      a +ℤ (-ℤ b) ≡ c
        ≡⟨ {!!} ⟩
      (a ≡ c +ℤ b)
        ∎
````

Anyway this means in a vast majority of the use cases of subst chains we've used, there was an alternative way, using fewer syntax we already had.

subst chains compute down to up, path composition up to down, so it brought some confusion in convention. We've mostly used subst chains in cases where complexity of proofs can be ignored, because the proofs are propositions. But in situations where we will need to simplify the proofs themselves, using path composition also has the advantage because it can be rewritten in terms of just path composition directly without the syntax.

subst-chains as implemented *always* require target specification. Here this can be omitted. We don't need to do a `(λ s → s)`, since that's just a no-op `ap` here.

So now it's unclear why we would use subst chains. It is the case that subst is universe polymorphic, while transport is not, so perhaps in such a scenario it might be useful, but I don't think I have encountered this issue yet.

This is the subst-chain syntax as of this writing:

````haskell
-- Let's get some syntax for chaining `subst`.

_ = step-≡

module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {a â : A}
  where
    -- subst chains have their goal above (following the direction
    -- of function application, not composition), so paths supplied
    -- should be from below to above,
    -- which is the opposite for step-≡.

    -- See entry 29ba8b (Version 2) in deltatraced for an explanation of how to use this.
    step-subst :
        (B : A → Type ℓ₂)
      → (p : a ≡ â)
      → (b : B a)
      → B â
    step-subst B p b = subst B p b

    syntax step-subst B p b = B subst⟨ p ⟩ b

    infixr 2 step-subst

module _
  {ℓ : Level}
  where
    -- Used at the goal to terminate the chain.
    _∎subst_ : (B : Type ℓ) → B → B
    B ∎subst b = b

    -- Use to determine the type of the subst at each transport.
    _↔subst_ : (B : Type ℓ) → B → B
    B ↔subst b = b

    -- Supply an initial definition to transport
    _→subst_ : (B : Type ℓ) → B → B
    B →subst b = b

    infixr 2 _∎subst_
    infixr 2 _↔subst_
    infix 3 _→subst_

module _ where private
  test :
      (a b : ℕ)
    → (a ≡ b)
    → (a +ℕ 0 ≡ b +ℕ 0)
  test a b a≡b =
    (a +ℕ 0 ≡ b +ℕ 0) ∎subst
      (λ s → a +ℕ 0 ≡ s)
      subst⟨ sym (+ℕ-idr b)  ⟩
    (a +ℕ 0 ≡ b) ↔subst
      (λ s → s ≡ b)
      subst⟨ sym (+ℕ-idr a) ⟩
    (a ≡ b) →subst
      a≡b
````

2026-11-14 Wk 46 Sat - 22:31 +03:00

The above is put here for reference. We will phase out this syntax and just use path composition like in the above to simplify the syntax.

2026-11-14 Wk 46 Sat - 22:48 +03:00

This phasing out will deprecate

* [009 Subst template strategy entry 26 wk 45 - Latest - Deprecated](009%20Subst%20template%20strategy%20entry%2026%20wk%2045%20-%20Latest%20-%20Deprecated.md)
* [010 Subst path obligations and direction of information flow entry 26 wk 45 - Deprecated](010%20Subst%20path%20obligations%20and%20direction%20of%20information%20flow%20entry%2026%20wk%2045%20-%20Deprecated.md)
* [019 Direction of construction comments entry 26 wk 45 - v1 - Deprecated](019%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20v1%20-%20Deprecated.md)

2026-11-14 Wk 46 Sat - 22:51 +03:00

So part of why we assume `≃` first rather than `≡` is because it can be the shorter computational path. That is, we start from proving an equivalence anyway. We found above a case where the entire thing can be directly given a path in a universe level but this is not always the case.

If the thing can be built directly by path composition, then we can prefer `≡` in that case. And in cases where we want generality, we can also prefer `≃` for universe polymorphism.

For example like in here:

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  {a₀ a₁ : A}
  {f : A → B}
  where
    -- requiring g as it can be blocked if unspecified
    retract-set→f-inj-≃ : 
        (sA : isSet A)
      → (sB : isSet B)
      → (g : B → A)
      → (ret : f hasRetract g)
      → (f a₀ ≡ f a₁)
      ≃ (a₀ ≡ a₁)
    retract-set→f-inj-≃ sA sB g ret = propExt (sB _ _) (sA _ _) to inv
      where
        to : (f a₀ ≡ f a₁) → (a₀ ≡ a₁)
        to fp = retract-inj g ret (ap g fp)

        inv : (a₀ ≡ a₁) → (f a₀ ≡ f a₁)
        inv p = ap f p
````

We can also offer a `≃` version for a `≡` version, since `≃` is treated as the primary thing we look for when we search theorems that relate lines (/paths) rather than points, although this is also redundant, since we can just use `au` ourselves.

We'll flip all theorems that use `≃` but ultimately build the whole thing with  `≡`. Some of these are redundant, and just a symmetric argument for the inv direction!

2026-11-15 Wk 46 Sun - 00:28 +03:00

Just gonna have `transport-in` which is `transport-in-l`. I don't think I intend to use it the other way. We can just sym the path then. Just like `transport` also picks a favorite direction of the left anyway.

Since we think of it like a module bolted on top of the path, we can also call it `transport-using`.

2026-11-15 Wk 46 Sun - 02:56 +03:00

Okay we should be good now, all subst chain syntax has been removed and replaced. Thankfully vim macros helped a lot with automating this refactor.

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn
$ git commit
[main 58634fe] tt-analysis-I: Replace all subst chains
````
