---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/000 Cubical Analysis I Thought Stream](000%20Cubical%20Analysis%20I%20Thought%20Stream.md)

Spawned in: [^spawn-entry-cdefae](000%20Cubical%20Analysis%20I%20Thought%20Stream.md#spawn-entry-cdefae)

Prev: [016 Cubical Analysis I Thought Stream 26 Wk 46](016%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2046.md)

Next: [028 Cubical Analysis I Thought Stream 26 Wk 48](028%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2048.md)

General: [021 TSW 26 Wk 47](../../../../../../main/entry/007%20Thought%20Stream%20Weeks/entry/021%20TSW%2026%20Wk%2047.md)

# Journal

2026-11-18 Wk 47 Wed - 22:09 +03:00

On the proof `ℤ≃ℤ─`, and building related lemmas. We're getting blocked on the `to` definition not evaluating because we don't know if an expression `(pos a+ ─ℤ pos a-)` is positive or strictly negative, and `to` evaluates at those two cases (because we define `ℤ` inductively as being either positive or strictly negative). So I'm building the trichotomy and dichotomy of `ℤ` to be able to align things so that `to` evaluates. This sort of obstacle comes up when we require that definitions evaluate. When we're trying to prove that `to` is a section, we generally do want it to evaluate and show that its internals either definitionally or propositionally cancel `inv` to recover the `ℤ─` input.

This obstacle came up before also when proving things about definitions which split on cases of a decision point, or trichotomy.

There's also a lot of accessory lemmas we can prove alongside trichotomy and dichotomy of the integers `ℤ`:

1. Provide a nice interface for those proofs. Often we don't need the disjunction proofs because we just need to split on the cases. So we use `_⊎₃_⊎₃_`.
1. Provide definitions `ℤ-is-positive, ℤ-is-strictly-positive, ℤ-is-strictly-negative` and prove they are all propositions, so that we can prove the entire trichotomy itself is propositional.
1. It helps to create definitions like `ℤ-trichotomy-type : (a : ℤ) → Type ℓ-zero` so that we don't have to rewrite nested dependent pairs and exclusive union every time.
1. We do the above also for the dichotomy on `ℤ`.

2026-11-18 Wk 47 Wed - 22:36 +03:00

It is also interesting how thinking of `ℤ-is-strictly-positive` proposition can inform theorem API design. What came to mind first was that any `a : ℤ` can be written as either `negsuc n`, `pos 0`, or `pos (suc n)`. And then I also thought that we also know that this `n` is unique. So this is framed with rewriting in mind, where we want to reduce any integer term into `negsuc/pos/pos suc n`. But this is also equivalent to thinking in terms of propositions directly, that `a` *is* strictly positive is the same meaning as there's some natural `n` where `a ≡ pos n`.

If I start from a definition `ℤ-is-strictly-positive`, then I also want to say it *is* a proposition. But if I only do this starting from rewriting, I may not care about the uniqueness of `n`. Though in this case I did want to say that `n` is unique in these cases, and so then I came up with the names `ℤ-is-strictly-positive`, etc. What I first tried was some definition name involving `unique`, but uniqueness is implied through propositions (and the fact we didn't have to use propositional truncation).

Also `isProp-ℤ-is-positive` is inconsistent in naming conventions. Let's make it `ℤ-isPositive`, etc.

2026-11-18 Wk 47 Wed - 23:32 +03:00

Spawn [022 Removing repetition with isPropositionalMap for ℤ-is-positive and friends - Entry 26 Wk 47](022%20Removing%20repetition%20with%20isPropositionalMap%20for%20%E2%84%A4-is-positive%20and%20friends%20-%20Entry%2026%20Wk%2047.md) ^spawn-entry-29d1ca

2026-11-19 Wk 47 Thu - 23:21 +03:00

Renaming a bunch of `{fun}-inj-≃` to `isInjection-≃-{fun}`, and using our new `isInjection` and `isInjection-≃` definitions. If the function is already an equivalence map between sets, we can also use `isSet-retract→isInjection-≃` to get that it's also an injection, and this injection is an equivalence.

2026-11-20 Wk 47 Fri - 00:41 +03:00
(update)

Renaming `isInjection-≃` to `isInvInjection`, which means the injection is *invertible*. Should be more readable, and more clear where that equivalence is applying.

Definitions like `sucℤ-≃` also means that `sucℤ` is invertible, but we add `-≃` there because also `sucℤ` is an equivalence map. This is how we named it as we did the CQTS coursework. But I think here we want to emphasize the invertability/reversability of being injective instead. For example `suc` is not invertible, but it is an injection, and it operates on sets, so its injection is invertible.

--/ 2026-11-20 Wk 47 Fri - 02:20 +03:00

Hmm... We have other definitions, like `<ℕ-cancel-suc-≃` which behave similarly. We will revert back to `isInjection-≃` to maintain consistency with these. We add that `-≃` in the end in general to upgrade a mapping definition to an equivalence definition, so it often applies at the definition level.

We can read `-≃` as "invertible".

--/

(/update)

2026-11-20 Wk 47 Fri - 01:16 +03:00

Let's also change `isSet-...` to `forSets-...` whenever we include this prefix only to mean that the theorem applies for when some or all of the types in question are sets.

2026-11-20 Wk 47 Fri - 03:17 +03:00

We can compose injections, and they will remain injections: `isInjection-∘`. And if we're operating under sets, we're `forSets-isInjection-≃-∘` then they're invertible too. It might be that injections are always invertible but I don't yet have a proof nor a refutation of this.

2026-11-20 Wk 47 Fri - 04:23 +03:00

I accidentally made emacs open a window where it tracks all the mappings of agda unicode. Not sure how I did it though.

2026-11-20 Wk 47 Fri - 21:54 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf > 6.10 Quotients. This suggests we could try packaging all `SetQuotients` as records with maps for their inductive cases. They also discuss the integers as a set quotient there, which is what I'm currently working on.

They did induction principle on integers by 3 cases, zero, proceeding from positive, proceeding from negative. I did the recursion with some "widen" map that takes either, but probably should just make it two maps.

I guess packaged like this:

````haskell
record SetQuotient : Type (ℓ-suc ℓ-zero) where
  constructor newSetQuotient
  field
    SQ-Carrier : Type ℓ-zero
    SQ-Quotient : Type ℓ-zero
    SQ-isSet-Carrier : isSet SQ-Carrier
    SQ-isSet-Quotient : isSet SQ-Quotient
    SQ-~ : SQ-Carrier → SQ-Carrier → Type ℓ-zero
    SQ-~-refl : (a : SQ-Carrier) → SQ-~ a a
    SQ-~-sym : (a b : SQ-Carrier) → SQ-~ a b → SQ-~ b a
    SQ-~-trans : (a b c : SQ-Carrier) → SQ-~ a b → SQ-~ b c → SQ-~ a c
    SQ-data : SQ-Carrier → SQ-Quotient
    SQ-quotient : (a b : SQ-Carrier) → (SQ-~ a b) → (SQ-data a ≡ SQ-data b)

open SetQuotient

SetQuotient-ℤ─ : SetQuotient
SetQuotient-ℤ─ .SetQuotient.SQ-Carrier = ℤ─ₛ
SetQuotient-ℤ─ .SetQuotient.SQ-Quotient = ℤ─
SetQuotient-ℤ─ .SetQuotient.SQ-isSet-Carrier = isSet-ℤ─ₛ
SetQuotient-ℤ─ .SetQuotient.SQ-isSet-Quotient = ℤ─-set-trunc
SetQuotient-ℤ─ .SetQuotient.SQ-~ = ~ℤ─ₛ
SetQuotient-ℤ─ .SetQuotient.SQ-~-refl = ~ℤ─ₛ-refl
SetQuotient-ℤ─ .SetQuotient.SQ-~-sym = ~ℤ─ₛ-sym
SetQuotient-ℤ─ .SetQuotient.SQ-~-trans = ~ℤ─ₛ-trans
SetQuotient-ℤ─ .SetQuotient.SQ-data = ℤ─-data
SetQuotient-ℤ─ .SetQuotient.SQ-quotient = ℤ─-quotient
````
