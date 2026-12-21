---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/000 Cubical Analysis I Thought Stream](000%20Cubical%20Analysis%20I%20Thought%20Stream.md)

Spawned in: [^spawn-entry-83311c](000%20Cubical%20Analysis%20I%20Thought%20Stream.md#spawn-entry-83311c)

Prev: [029 Cubical Analysis I Thought Stream 26 Wk 49](029%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2049.md)

Next: [032 Cubical Analysis I Thought Stream 26 Wk 51](032%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2051.md)

# Journal

2026-12-09 Wk 50 Wed - 02:14 +03:00

https://www.cse.chalmers.se/~nad/publications/danielsson-hits-without-paths.pdf Came across this looking for resources that use quotients with cubical type theory. It seems they set them up but with alternative notions of paths.

2026-12-09 Wk 50 Wed - 06:37 +03:00

https://1lab.dev/1Lab.Path.html#dependent-paths Here they have typing judgments for, in order, the formation rule, elimination rule, and computation rules for `PathP`.

They also wrote that a square can be understood as the identification of path composites, which is a cool way to think about it:

````
    --           s  
    --      a — — — > b
    --      ^         ^          ^
    --    p |    A    | r      j |
    --      |         |          . — >
    --      a — — — > b           i
    --           q  
````

So here, we're intuitively identifying `p ∙ s` and `q ∙ r`, as they both
exit the same source and terminate in the same sink!

Their choice of orientation of the square, and the order is also different from what I and the CQTS course did. our Square is `p-r-s-q` rather than `p-q-s-r`, and oriented such that the source is the bottom left corner and the sink is the top-right, rather than top-left and bottom-right, though this choice comes down to convention.

 > 
 > ([f](https://1lab.dev/1Lab.Path.html#21722) : ∀ [x](https://1lab.dev/1Lab.Path.html#21728) → [B](https://1lab.dev/1Lab.Path.html#21699) [x](https://1lab.dev/1Lab.Path.html#21728))

I think they use `∀` here so they don't have to write the type of `x`, as it can be inferred by `B x` to be `A`. I though before this was used as convention when working with propositions.

2026-12-09 Wk 50 Wed - 07:23 +03:00

https://1lab.dev/1Lab.Path.html#%CF%80-types

The intuition here will hopefully clear up more when I get into category theory. The part where they mention we can think of types in general as groupoids and functions as functors, and then we get paths as natural transformations.

It does make some sense, since we've already seen that types are in general, ∞-groupoids thanks to their higher path structure.

We already have examples like the circle with a base point and a loop, we are basically describing what looks like group symmetry of rotating the circle. Hence its path space is equivalent to ℤ because that's the space of the ticks of rotation we can perform and still end up with the same circle.

2026-12-10 Wk 50 Thu - 00:41 +03:00

https://media.ccc.de/v/qtcat-2026-110771-category-theory-formalised-humanely (01:04:01)

Ame explains here the role of `eta-equality`, where if you define two categories to be the same record, you will get that they are identified for free thanks to `eta-equality`, and describes this as `eta-equality` strictifying these constructions. strictifying means to make it so that it is definitionally equal)

I think the first objection to strictifying here seems to be that it makes working with some constructions easy, and others more awkward?

But the second objection is that there is a performance cost, because with strictifying, the type checker needs to start checking whether two categories are equal component-wise, and they can get really big.

Anyway I bring this up since I am looking at HoTT book's definition of precategory and seeing the decisions 1lab made.

2026-12-11 Wk 50 Fri - 03:21 +03:00

````haskell
module _ where
  open Precategory

  module _
    {ℓₒ ℓₕ : Level}
    {A : Precategory ℓₒ ℓₕ}
    {a b : A .Ob}
    where
      private
        _∘cᴬ_ = A ._∘c_
        idᴬ = A .id

      open Precategory-isIsomorphism {A = A}

      isProp-Precategory-isIsomorphism :
          (hab : A .Hom a b)
        → isProp (isIsomorphism hab)
      isProp-Precategory-isIsomorphism hab = {!!}
````

Did not know I could open modules in other modules and match their implicit arguments until I tried it here.

2026-12-11 Wk 50 Fri - 07:00 +03:00

````haskell
module _ where
  open Precategory

  module Precategory-isIsomorphism
    {ℓₒ ℓₕ : Level}
    {A : Precategory ℓₒ ℓₕ}
    {a b : A .Ob}
    where
      private
        _∘cᴬ_ = A ._∘c_
        idᴬ = A .id

      record isIsomorphism (hab : A .Hom a b) : Type ℓₕ where
        constructor new
        field
          hba : A .Hom b a
          invl : hba ∘cᴬ hab ≡ idᴬ
          invr : hab ∘cᴬ hba ≡ idᴬ

module _ where
  open Precategory

  module _
    {ℓₒ ℓₕ : Level}
    {A : Precategory ℓₒ ℓₕ}
    {a b : A .Ob}
    where
      private
        _∘cᴬ_ = A ._∘c_
        idᴬ = A .id

      open Precategory-isIsomorphism {A = A}

      _ = isIsomorphism.new -- error
````

I expected this would work. since I'm opening the `Precategory-isIsomorphism` module, the names inside it, like `isIsomorphism` and consequently `isIsomorphism.new` would be available.

Instead we have

````haskell
      _ = Precategory-isIsomorphism.new -- yellow

      open Precategory-isIsomorphism {A = A}

      _ = isIsomorphism
      _ = new -- yellow
````

But the fields do behave as expected:

````haskell
      open Precategory-isIsomorphism {A = A}

      _ = isIsomorphism.invl
````

I'm gonna call the constructor `isIsomorphism-new`. We should change our constructors to follow this new convention, namely `RecordName-new`.  Not `newRecordName` and `new-|SomeRecordName|`.

This way it's consistent with the longer names like `isIsomorphism.invl`.

We also want to be able to change each match in order to ensure everything is visually fine.

I added a script so we can do `$(git root)/tools/agda-replace.sh "newEquiv" "Equiv-new"`.

Now thanks to `fzf-lua` in neo-vim, we can do `\fg` and search for `Equiv-new`, and then `Alt+a` to select all, and finally some keybindings I have for `:cn` and `:cp` with `F2`/`F3` to cycle through the results.
This is just to make sure we didn't mess up the visuals after replacing. (We can also use `set hlsearch` and `/Equiv-new` for visual confirmation on the search.)

The replacing can be done in neo-vim too with `cdo %s/newEquiv/Equiv-new/gc` (https://stackoverflow.com/a/38559267) although the above method for replacing is faster.

2026-12-11 Wk 50 Fri - 08:20 +03:00

Spawn [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/031 Replacing a phrase in all agda projects - Partial Attempts - Entry 26 Wk 50](031%20Replacing%20a%20phrase%20in%20all%20agda%20projects%20-%20Partial%20Attempts%20-%20Entry%2026%20Wk%2050.md) ^spawn-entry-9f7f22

2026-12-11 Wk 50 Fri - 08:45 +03:00

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn
./tools/agda-replace-word.sh "newIsEquiv" "IsEquiv-new"
./tools/agda-replace-word.sh "newHasRetract" "HasRetract-new"
./tools/agda-replace-word.sh "newHasSection" "HasSection-new"
./tools/agda-replace-word.sh "newIsIso" "IsIso-new"
./tools/agda-replace-word.sh "newRetractsOnto" "RetractsOnto-new"
./tools/agda-replace-word.sh "newIsContr" "IsContr-new"
./tools/agda-replace-word.sh "newStrEquiv" "StrEquiv-new"
./tools/agda-replace-word.sh "newTypeWith" "TypeWith-new"
./tools/agda-replace-word.sh "newMonoidᵣ" "Monoidᵣ-new"
./tools/agda-replace-word.sh "newSemigroupᵣ" "Semigroupᵣ-new"
./tools/agda-replace-word.sh "newMagmaᵣ" "Magmaᵣ-new"
./tools/agda-replace.sh "newEx⊎" "Ex⊎-new"
./tools/agda-replace-word.sh "new-isSetQuotient" "isSetQuotient-new"
./tools/agda-replace-word.sh "new-isSetoidEquivalenceRelation" "isSetoidEquivalenceRelation-new"
./tools/agda-replace-word.sh "newℤ─ₛ" "ℤ─ₛ-new"
./tools/agda-replace-word.sh "new-/ₛ-isEquiv" "/ₛ-isEquiv-new"
````

2026-12-12 Wk 50 Sat - 11:29 +03:00

````haskell
{-
[book] Example 9.1.5: The Set precategory
-}

module _
  {ℓₕ : Level}
  where
    open Precategory
    
    Precat-Set : Precategory (ℓ-suc ℓₕ) ℓₕ
    Precat-Set .Ob = Σ[ o ∈ Type ℓₕ ] (isSet o)
    Precat-Set .Hom a b = (a .fst) → (b .fst)
    Precat-Set .isSet-Hom a b = {!!}
    Precat-Set .id = {!!}
    Precat-Set ._∘c_ = {!!}
    Precat-Set .idr = {!!}
    Precat-Set .idl = {!!}
    Precat-Set .∘c-assoc = {!!}
````

I first attempted to implement the precategory `Set` this way, but apparently 1lab does it through a notion of an `n-type`:

* https://1lab.dev/Cat.Base.html#precategories
* -> https://1lab.dev/1Lab.HLevel.Universe.html#6022
* -> https://1lab.dev/1Lab.HLevel.Universe.html#3585

This is like the type I've used, but general and variable over any h-level.

2026-12-13 Wk 50 Sun - 09:11 +03:00

````haskell
record n-Type (ℓ : Level) (n : ℕ) : Type (ℓ-suc ℓ) where
  no-eta-equality
  constructor n-Type-new
  field
    ty : Type ℓ
    trunc : isHLevel n ty

fro-to : to hasRetract inv
fro-to (n-Type-new ty trunc) = ?
--     ~~~~~~~~~~~~~~~~~~~~~ error
````

````
/home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/ias-ufp/g-hott-book/hott-book/src/hott-book-wip.agda:375.17-36: error: [SplitError.SplitOnNonEtaRecord]
Pattern matching on no-eta record type n-Type
(defined at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/ias-ufp/g-hott-book/hott-book/src/hott-book-wip.agda:341.8-14)
is not allowed
(to activate, add declaration `pattern` to record definition)
when checking that the pattern n-Type-new ty trunc has type
n-Type ℓ n
````

Right, because `no-eta-equality` absolves the type checker from component-wise strict equality checking and only *name* checking, I guess this results in us losing the ability to deconstruct that record with a constructor.

But it apparently allows it if you additionally add the `pattern` deceleration to the record:

````haskell
record n-Type (ℓ : Level) (n : ℕ) : Type (ℓ-suc ℓ) where
  no-eta-equality
  pattern
  constructor n-Type-new
  field
    ty : Type ℓ
    trunc : isHLevel n ty
````

In that instance, we could use path lifting instead (i.e. putting i into context):

````haskell
fro-to : to hasRetract inv
fro-to a i .n-Type.ty = a .n-Type.ty
fro-to a i .n-Type.trunc = a .n-Type.trunc
````
