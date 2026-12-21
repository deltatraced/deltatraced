---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/023 Reading HoTT Book Thought Stream](023%20Reading%20HoTT%20Book%20Thought%20Stream.md)

Spawned in: [^spawn-entry-1f9077](023%20Reading%20HoTT%20Book%20Thought%20Stream.md#spawn-entry-1f9077)

# Journal

2026-11-20 Wk 47 Fri - 23:11 +03:00

I'm attempting to begin formalizing alongside this book to continue my journey from the CQTS course notes. But I am still working on formalizing alongside real analysis, so I guess that should remain the main focus for now. But either way I made a project for this, and we can read alongside it and take any notes while reading here.

2026-11-20 Wk 47 Fri - 23:17 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg8

Here they call the fact that proofs are objects in our type theory `proof relevance`.

They read sum types `Σ` as "there exists". I usually think of them as the type of examples satisfying some structure. It is also just constructive existence: we do have to give an example.  But then if we do propositional truncation, then we can get "there merely exists".

Take this example:

````haskell
_≤ℕ_ : (a b : ℕ) → Type ℓ-zerosometimes
a ≤ℕ b = Σ[ c ∈ ℕ ] (b ≡ a +ℕ c)
````

I read this as

1. "fix the natural numbers a b, there exists a natural number c such that b is equal to a plus c"
1. And also, "a definition indexed by a and b for the examples c satisfying that b is equal to a plus c."

(1) is phrased with emphasis on it being a proposition, but we know that examples are not necessarily propositions. This is why we sometimes need to use propositional truncation on them. For example like here in the definition of surjection:

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  where
    isSurjection : (f : A → B) → Type (ℓ-max ℓ₁ ℓ₂)
    isSurjection f = (b : B) → ∃ (fiber f b)
````

Now you can read this as

1. `isSurjection: for any b of type B, there merely exists a fiber of f over b`
1. `isSurjection: for any b of type B, there exists at least one fiber of f over b`

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  where
    fiber : (f : A → B) → (b : B) → Type (ℓ-max ℓ₁ ℓ₂)
    fiber f b = Σ[ a ∈ A ] (b ≡ f a)
````

Fiber itself is also the type of examples `a` satisfying that `f` sends `a` to `b`.

So for a map to be a surjection, there must exist at least one example `a` satisfying that `f` sends `a` to `b`.

Importantly, we can also read sum types as subtypes when the second component is a proposition. And subtypes are the objects of the base type but with further conditions alongside them.

2026-11-20 Wk 47 Fri - 23:33 +03:00

Also their notation is a bit hard to write here. We'll try to just use agda notation as we follow along this book.

![Pasted image 20261120233334.png](../../../../../../../../attachments/Pasted%20image%2020261120233334.png)

For example the above can be stated using dependant pairs (sum types) and just telescopes without pi types:

````haskell
Iso(A, B) = Σ[ f ∈ A → B ] Σ[ g ∈ B → A ] (((a : A) → g(f(a)) ≡ a) ×
                                           ((b : B) → f(g(b)) ≡ b))
````

So this is the type of examples `f g` satisfying section and retract.

I could write like in the above, I guess I'll have to use LaTeX here, but so far we can go along with just agda unicode, which is more friendly on many markdown editors.
can always
2026-11-20 Wk 47 Fri - 23:52 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 17

Here they mention that type theory, unlike ZFC, is its own deductive system, while ZFC is two-tiers, first order logic and then axioms on top.

Also they describe deductive systems as formal games! Where we have some rules and we want to derive judgements. And I guess the judgments are game states while the rules are how we play the game.

one difference between set theory and type theory is that in set theory `a ∈ A` is a proposition, while in type theory `a : A` is a judgment. As in, there are only elements belonging to a given type in type theory, we do not ask whether they are of a type, because they automatically are. We can't prove, nor disprove that `a : A`, and we can't state it as a goal to find the type of some element. They give the example of "if `a : A` then `b : B`". Such statements are only possible if of-type was a proposition, but it's not.

(aside)
Anyway this may be relevant to how I'd want to approach chapter 3 of real analysis. Because they rely heavily on membership relations in there. When trying to simulate it using a recursive definition on already a higher inductive type for enumerable sets that forget permutation and duplication from lists, it becomes hard to fulfill these path obligations for the definition. Does membership respect uniqueness and permutation, basically. I encountered before the idea that we probably should reframe mathematics with membership relations when formalizing them in type theory.

They're describing in this section that when we need membership-as-proposition `a ∈ A`, there is often a set `B` of which `A` is a subset. So basically we can simulate this situation with subtypes, by working with `b : B` alongside a predicate `A` that filters for an extra condition. So we just work directly with these subtypes instead.
(/aside)

Let's try to phrase this ex

This is an example the book uses and how it can be read differently in type theory and set theory: "Let a be a natural number"

In type theory: `a : ℕ`

In set theory: `Σ[ a ∈ Object ] a ∈ ℕ`

For an analogy, in set theory we're duck typing, and membership is like run-time type checks. I guess we have a supply of opaque objects, alongside proofs of membership, and we just work with that.

2026-11-21 Wk 47 Sat - 00:20 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 19

They mention propositional and judgmental equality. The way I test it is if we have an element of `a ≡ b` that is not refl, then they are propositionally equal. If the proof is refl, they are judgmentally equal, because cubical agda reduces both to normal form.

Also, whatever follows through unfolding and refolding of definitions, and application of functions is definitionally equal.

They write `f(x) :≡ x²` to state the judgement that f of x is definitionally equal to x squared. Then they reserve = for identity types. We'll do as was our convention with CQTS. `≡` for (path) propositional equality, and = is the definitional, which we create definitions in agda.

````haskell
f : ℕ → ℕ
f x = x²
````

2026-11-21 Wk 47 Sat - 09:13 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 20

Judgements require assumptions, which are prior judgements. This is like the telescope in cubical agda, and also `module` parameters. `f : (a : A) → (P : A → Type) → P a ` For example this is a map from `(a : A)` to a definition indexed by `a`: `P a`.  Recall that just like defining (stating two things are definitionally equal) is a judgment, we also had typing judgments, like `a : A`.

Here the typing judgement on `f` depends on prior assumptions, ie prior judgements in the context. We needed a typing judgement for `a : A`, and `P` needed `a : A` also to be stated, and so on. This is called the context. In agda I think we refer to it as the telescope (I think because each part of the telescope can depend on the next)

They mention that in set theory the axioms do most of the work while in type theory the rules do the work instead. I guess rules here are more like the grammar that allows us to make judgements from a context, while an axiom would have to be stated using these rules. Also an axiom is often regarded as a proposition without proof, self-evident, or simply assumed. But since rules are about the production of judgements from prior judgements, none of this is propositional. It's rather grammatical, concerned with what *can* be stated. (like what types *can* be formed)

I wonder if we should use `:=` also for definitional equality sometimes. For example say I want to clarify that `g x _ = λ y → (g x y)`. So `g x _` is definitionally equal to `λ y → (g x y)` (which is just like how we can do `5 +ℕ_` in agda to get a definition for `5+` another number). I guess we can use = here just fine because it can be interpreted as defining the syntax `g x _` as the following. But sometimes we do tests, for example `1 + 1 = 2` . We're not making new definitions. In agda, we'd maybe write `_ = test-identical (1 + 1) 2`.  but this ends up being a proof of `(suc (suc zero)) ≡ (suc (suc zero))`, and `test-identical` just supplies refl, so it's not the same either.

At the same time, `:=` is conventionally used for defining! It's even indicating it's directional, `:=` is not =:.

So the `test-identical (1 + 1) 2` seems to be clearest for those cases where we're not also defining. Sure this is an `a ≡ a` proposition provided with a `refl` witness, but that also shows us, informally, that they must have been definitionally equal. Or we can just do `1 + 1 = 2` and just leave it to context to disambeguate.

--/ 2026-11-22 Wk 47 Sun - 23:30 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 25

They do use `≡` for judgemental equality, and `:≡` for defining here.

Let's make it so if we're defining, we do = as usual. And if we need to state judgemental equality without defining, let's use `＝` instead. So,

* `f x = x²` gives us that `f` is defined as `λ x → x²`. And therefore of course it's also judgementally equal to it.
* But `1 + 1 ＝ 2` only tells us that `1 + 1` is judgementally equal to 2, and with no definition clause.
* And of course `1 + 1 ≡ 2` is a proposition, using propositional equality `≡`.

--/

2026-11-22 Wk 47 Sun - 08:37 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 25

Hmm... they mention that there is no universe big enough to contain `λ(i:ℕ).Uᵢ`. Is that different from this? We can do this fine in cubical agda:

````haskell
h0 : (ℓ : Level) → Type ℓ
h0 ℓ = Lift ℓ ⊤
````

But I assume they mean a type containing all universe levels. for Example:

````haskell
h1 : Typeω
h1 = (ℓ : Level) → Type ℓ
````

This is of type `Typeω₀`. We have `Typeω₁, Typeω₂` and so on too.

They assume universes are cumulative, and so have to deal with non-uniqueness of types for elements, though they can also just use `Lift`, but they want to steer away from universe math technicalities in here to offer a simpler informal picture.

2026-11-22 Wk 47 Sun - 21:28 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 23

They call the process to rename bound variables to ensure they are unique when doing new lambda abstractions the preservation of the binding structure that `λ Π Σ` create. (It's also called alpha conversion and avoiding variable capture)

2026-11-22 Wk 47 Sun - 23:16 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 25

elements of type `Fin n` can be written as `0ₙ , 1ₙ , 2ₙ , ⋯ , (n - 1)ₙ`. So we can readily see that `Fin 0` has no elements, since there's no `-1` to be given in the nth position. and `Fin 1` has only `0₁`.

2026-11-22 Wk 47 Sun - 23:49 +03:00

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 39

When specifying a type former, there are some rules we need to clarify about them:

1. formation rules:
   These tell us when we can form the new type resultant from the type former.
   
   For example given typing judgements `A : Type` and `B : Type` we have the typing judgment `A × B : Type`.

1. introduction rules:
   These tell us how we can construct elements of the new type.
   
   So assuming `a : A` and `b : B`, we have the constructor `_,_`. So: `a , b : A × B`.

1. elimination rules:
   These tell us how to use/consume the type. In the sense that we can make maps out of it which make use of all its structure.
   
   So for `t : A × B`, we have
   
   1. fst : A × B → A
   1. snd : A × B → B
   So we can consume `t : A × B` by applying it to `fst` or `snd`, so: `fst t` and `snd t`.

1. computation rules:
   The computation rules define the behavior of the eliminated values of our type.
   
   `fst t` alone eliminates `t`, but it doesn't yet tell us what `fst t` does.
   
   ````
   1. fst : A × B → A
      fst t @ (a , b) = a
   2. snd : A × B → B
      snd t @ (a , b) = b
   ````
   
   So now we can see that `fst (a , b) ＝ a`. and `snd (a , b) ＝ b`. Computational rules give us what elimintators definitionally reduce to.
   
   For functions, application is the reduction rule, and substitution (with alpha conversion) would be the computational rule.
   
   Computation rule is also known as beta reduction.

1. (optional) uniqueness principle:
   Shows that some applications of our maps into and out of the type preserve it .
   
   For functions, we know that `f ＝ λ x → f x`.
   
   For product types, `(t : A × B) → t ＝ (fst t , snd t)`. Nothing changes if we deconstruct and reconstruct the pair.
   
   These are judgamental equalities, sometimes there will also be propositional uniqueness principles.

The book instead adds a reduction rule for *×* for currying, then derives the projection reductions through a recursion principle for pairs.

````
_×_-curry-elim : (f : A → B → C) → A × B → C
_×_-curry-elim f (a , b) = f a b
````
