---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/021 Cubical Analysis I Thought Stream 26 Wk 47](021%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2047.md)

Spawned in: [^spawn-entry-29d1ca](021%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2047.md#spawn-entry-29d1ca)

# Journal

2026-11-18 Wk 47 Wed - 23:32 +03:00

````haskell
isProp-ℤ-isPositive :
    (a : ℤ)
  → isProp (ℤ-isPositive a)
isProp-ℤ-isPositive a t₁ @ (n₁ , a≡+n₁) t₂ @ (n₂ , a≡+n₂) =
  ≡-in-subtype (λ n → isSet-ℤ a (pos n)) t₁ t₂ .map n₁≡n₂
  where
    n₁≡n₂ : n₁ ≡ n₂
    n₁≡n₂ =
      transport-using
        a≡+n₂ ←|
      a ≡ pos n₂
        ≡⟨ ap (λ s → s ≡ pos n₂) ←|
           a≡+n₁ ⟩
      pos n₁ ≡ pos n₂
        ≡⟨ ua pos-inj-≃ ⟩
      n₁ ≡ n₂
        ∎
````

This is rather repetitive and I didn't wanna do it over and over again.

But when trying to generalize it, It looked similar to `isContractibleMap`!

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  where
    isProp-≡-mapInto :
        (a : A)
      → (f : A → B)
      → isProp (Σ[ b ∈ B ] (b ≡ f a)) -- wanted to also add that b is a set
    isProp-≡-mapInto = {!!}

    _ = isProp-isContractibleMap
````

````haskell
    isBijection : (f : A → B) → Type (ℓ-max ℓ₁ ℓ₂)
    isBijection f = (b : B) → IsContr (Σ[ a ∈ A ] (b ≡ f a)) -- same defn. as isContractibleMap

    -- Read fiber f b as "The fiber of f over b".
	fiber : (f : A → B) → (b : B) → Type (ℓ-max ℓ₁ ℓ₂)
    fiber f b = Σ[ a ∈ A ] (b ≡ f a)

	isProp-isContractibleMap : (f : A → B) → isProp (isContractibleMap f)
````

`isContractibleMap` here means that, fix any point `b` in the codomain of a map `f`, and you'll be able to contract its fibers into a single fiber.

Being a fiber alone just gives us the type of all `a` that can be sent to this particular `b`:

````
a₁ -- f --→  \
a₂ -- f --→   b
a₃ -- f --→  /
a₄ -- f --→ /
...
````

So for this to be contractible, all these example `a`s that are sent to b need to be equal to a center `aᵤ`, so it is like squishing the multiple options to the left of b together.

````haskell
aᵤ -- f --→ b
````

Or we can think of it as guaranteeing that for any `b`, a unique `a` is sent over f to `b`. Or even `it is true that some value a is sent to b`, evidenced by the central fiber. If `f` was not a bijection/contractible map, we would not know that it necessarily sends to that given b. Maybe it sends everything to some other element.

* 

````haskell
ℤ-isStrictlyPositive : (a : ℤ) → Type ℓ-zero
ℤ-isStrictlyPositive a = Σ[ n ∈ ℕ ] (a ≡ pos (suc n))
````

Here, we want to show `ℤ-isStrictlyPositive` is a proposition. This is also a fiber. It's a fiber of `a` over `(λ n → pos (suc n))`.

So if we know that `(λ n → pos (suc n))` is a contractible map, then we can use `IsContr→isProp` and get that it's also a propositional map, which gives us exactly `isProp-ℤ-isStrictlyPositive`. But the result we want should work on all maps, because we want a weaker result on sets (the proposition that there is some `a` that gets sent to `f a`, not that there really exists one (contractibility)).

2026-11-19 Wk 47 Thu - 00:28 +03:00

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  where
    -- weaker than isContractibleMap
    _ = isContractibleMap
    
	isPropositionalMap : (f : A → B) → Type (ℓ-max ℓ₁ ℓ₂)
    isPropositionalMap f = (b : B) → isProp (fiber f b)

    isSet→isPropositionalMap : {- /!\ Incomplete: We also need to know f is injective -}
        (sB : isSet B)
        (f : A → B)
      → isPropositionalMap f
````

With these, the proofs are simple:

````haskell
isProp-ℤ-isPositive : (a : ℤ) → isProp (ℤ-isPositive a)
isProp-ℤ-isPositive = isSet→isPropositionalMap isSet-ℤ pos

isProp-ℤ-isStrictlyPositive : (a : ℤ) → isProp (ℤ-isStrictlyPositive a)
isProp-ℤ-isStrictlyPositive = isSet→isPropositionalMap isSet-ℤ (λ n → pos (suc n))

-- etc ...
````

We also need to know that `f` is injective, or we wouldn't be able to go from `f a₁ ≡ f a₂` to `a₁ ≡ a₂`. Being injective guarantees that information about the domain is preserved. Being a contractible map is stronger in that it also demands surjectivity, that all points in the co-domain are also reached. `injective` and `surjective` gives us `bijective`. But we don't need this for the weaker result of just a propositional map. Injectivity and equality of proofs is enough.

2026-11-19 Wk 47 Thu - 01:13 +03:00

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  where
    isSurjective : (f : A → B) → Type (ℓ-max ℓ₁ ℓ₂)
    isSurjective f = (b : B) → fiber f b
````

If we can always construct a fiber, we know we're total over the codomain (our map is surjective, or many-to-one).  Injectivity is one-to-many. That a fiber is contractible takes it being many-to-one, and squashes the left many into one, and gives us a bijection: one-to-one.

We get for free that our maps are total over the domain (given all context, this includes `∅-rec`ing contradictory cases). But not the other way around. So constructing fibers here for any b lets us carry that totality from the domain through to the codomain.

Also we should call these `isInjection` and `isSurjection` to go with `isBijection`.

2026-11-19 Wk 47 Thu - 20:15 +03:00

````haskell
    isProp-isSurjection :
        (f : A → B)
      → isProp (isSurjection f)
    isProp-isSurjection f = isProp-Π h0
      where
        h0 : (b : B) → isProp (fiber f b)
        h0 b (a₁ , b≡fa₁) (a₂ , b≡fa₂) = {!!} -- Goal: (a₁ , b≡fa₁) ≡ (a₂ , b≡fa₂)
````

We want to check if being a surjection is a proposition, but trying it this way ends up going for a stronger result, that the points sent to b are equal. But the point of a surjection is they are allowed to not be equal. If they were equal, it would also be an injection.

This might be similar to the case we had with trying to prove `_⊎_` is a proposition (the OR proposition). Doing so immediately gives us the obligation `a₁ ⊎ b₁ ≡ a₂ ⊎ b₂`, Though in that case, the only issue was dijunction, we were also given `prA` and `prB` so we're only applying it to propositions.

Here we're just applying it to any type `A`, even if it's a set, we should expect that `a₁ , a₂` can be different.

So being a surjection by the definition I used here, deliberately makes use of the fact it can be many-valued. It is a non-propositional definition.

Maybe we should actually define surjection like this:

````haskell
    {-
       Maps give us totality in the domain for free. That is, all points are sent
       somewhere (exceptions apply through contradictory inputs).

       But we do not get totality in the codomain for free. We are allowed to
       send to only some points but not all points in the codomain when defining
       maps.

       being a surjection gives us this condition for the codomain: All points in
       the codomain are being sent to.

	   If we can construct a fiber for any codomain point,
       all points in the codomain are covered.

	   We also allow that there can be many fibers, so many points sent to a given
       codomain point. So we only care that at least one fiber exists.

       We use propositional truncation for that "at least one _ exists".
    -}
    isSurjection : (f : A → B) → Type (ℓ-max ℓ₁ ℓ₂)
    isSurjection f = (b : B) → ∃ (fiber f b)

````

Now it's easy to show this is a proposition, since `∃_` is one by definition, and we have `isProp-Π` to join in the `(b : B) → _`.
