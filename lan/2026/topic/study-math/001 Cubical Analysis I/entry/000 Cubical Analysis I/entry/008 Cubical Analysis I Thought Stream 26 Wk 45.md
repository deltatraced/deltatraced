---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/000 Cubical Analysis I Thought Stream](000%20Cubical%20Analysis%20I%20Thought%20Stream.md)

Spawned in: [^spawn-entry-cb2591](000%20Cubical%20Analysis%20I%20Thought%20Stream.md#spawn-entry-cb2591)

Prev: [007 Cubical Analysis I Thought Stream 26 Wk 44](007%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2044.md)

Next: [016 Cubical Analysis I Thought Stream 26 Wk 46](016%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2046.md)

Mikan Problem Attempt Entries: [002 Weekly Mikan Problem Attempts 26 Wk 45](../../../../002%20Mikan%20Problem%20Entries/entry/001%20Mikan%20Problem%20Attempt%20Entries/entry/002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md)

General: [011 TSW 26 Wk 45](../../../../../../main/entry/007%20Thought%20Stream%20Weeks/entry/011%20TSW%2026%20Wk%2045.md)

# Journal

2026-11-02 Wk 45 Mon - 02:46 +03:00

https://unimath.github.io/agda-unimath/lists.tuples.html#concept-tuple

They call it a tuple, so I called mine that too.

````
module _
  {ℓ : Level}
  where
    -- This is a homogenous tuple.
    data tuple : ℕ → (A : Type ℓ) → Type (ℓ-suc ℓ) where
      []ₜ : {A : Type ℓ} → tuple zero A
      _::ₜ_ : {n : ℕ} → {A : Type ℓ} → A → tuple n A → tuple (suc n) A

    infixr 5 _::ₜ_
````

I guess another name could be `FinList`. In programming I tend to think of tuples to be heterogeneous, not homogeneous. As in, they accept different types.  `A x B x ...`.

2026-11-02 Wk 45 Mon - 03:09 +03:00

````haskell
module _
  {ℓ : Level}
  where
    -- Nested heterogeneous tuple
    NestedHetTuple : (len : ℕ) → (As : FinSeq len (Type ℓ)) → Type (ℓ-suc ℓ)
    NestedHetTuple zero As = ⊤-lift
    NestedHetTuple (suc len) As = (As (ℕ→Fin len)) × (NestedHetTuple len (FinSeq-pred As))
````

not sure if this is a good definition. At least I won't include it right now as nothing immediately motivates it. `_×_` (pair type formation) is also already nestable because its hetrogenous types allows itself to be passed in.

2026-11-02 Wk 45 Mon - 06:02 +03:00

Sometimes in emacs I suddenly can't write in agda unicode anymore. I finally figured it out. It will show a little `ΠU` in the emacs status bar when enabled, and `U` when disabled. It's just Ctrl+\ to enable/disable this input mode. Before, I restarted emacs since I didn't know what caused this, but what caused it was most lkely just me pressing Ctrl+\ by mistake somehow.

2026-11-02 Wk 45 Mon - 21:14 +03:00

There should be a `.mikan-lib` in addition to a `.agda-lib`.

Learned about it through https://github.com/martinescardo/TypeTopology/blob/master/typetopology.mikan-lib.

2026-11-04 Wk 45 Wed - 01:43 +03:00

Spawn [009 Subst template strategy entry 26 wk 45 - Latest - Deprecated](009%20Subst%20template%20strategy%20entry%2026%20wk%2045%20-%20Latest%20-%20Deprecated.md) ^spawn-entry-29ba8b

2026-11-04 Wk 45 Wed - 05:48 +03:00

[003 Mikan Problem Attempt Entry ≤ℕ-inequal-+ℕ-l > Explanation](../../../../002%20Mikan%20Problem%20Entries/entry/001%20Mikan%20Problem%20Attempt%20Entries/entry/003%20Mikan%20Problem%20Attempt%20Entry%20%E2%89%A4%E2%84%95-inequal-+%E2%84%95-l.md#explanation) could be good to reference for the convention of arrows in path composition indicating constructing new terms and for the strategy used to find the witness to be supplied for inequality.

2026-11-04 Wk 45 Wed - 09:03 +03:00

Search in Emacs with Evil (vim extension) using `/` and clipboard paste doesn't work by default.

https://www.gnu.org/software/emacs/manual/html_node/emacs/Word-Search.html

But we can do `C-s w` at the beginning of a word, and it'll grab it for search. Then we can just repeat `C-s s` to move through these searches in the file.

2026-11-04 Wk 45 Wed - 12:49 +03:00

Spawn [010 Subst path obligations and direction of information flow entry 26 wk 45 - Deprecated](010%20Subst%20path%20obligations%20and%20direction%20of%20information%20flow%20entry%2026%20wk%2045%20-%20Deprecated.md) ^spawn-entry-fb7e29

2026-11-04 Wk 45 Wed - 13:37 +03:00

````haskell
p-a≤b   : b ≡ a +ℕ v-a≤b
v-a≤b   : ℕ
````

I guess a way to think of `a ≤ℕ b` is that it lets you decompose (in addition) `b` into `a` + some remainder value it provides.

So we can think of it graphically like

````
b---------------b
a--ar~~~~~~~~~~~r
````

Where we can have a relation between two lengths, if length `b` can be broken down into a length `a` (we have some length `r` to join with length `a` to get back length `b`), then this is what we mean that `a ≤ℕ b`.

They can of course also be equal, because length `r`  can just be zero. So  if we require there be an actual remaining space, then we get `<ℕ` instead.

Intuition should also agree that this is propositional. Because, either there is no such reminder to give (a is physically larger than b), or there is just one  (joined) length that can be given, regardless of its history of however it was joined, it will always be the same length `r`.

2026-11-05 Wk 45 Thu - 08:13 +03:00

One emerging convention is we try to always write reversible theorems in the direction of cancellation, and then `sym (thm)` would instead be in the direction of construction.

So as an example, `sym (+ℕ-idr c)` takes a `c` and identifies it with a `c + 0`, not the other way around.

Some theorems do not cancel things, like commutativity. Then the arguments supplied determine the initial state to be flipped.

Associativity is also written in the direction of eliminating to normal form:

````haskell
+ℕ-assoc : (a b c : ℕ) → a +ℕ (b +ℕ c) ≡ (a +ℕ b) +ℕ c
+ℕ-assoc zero b c = refl
+ℕ-assoc (suc a) b c = apⁿ suc (+ℕ-assoc a b c)
````

So we start with the problematic arrangement, and get the normal one (which would pass without parenthesis as `a +ℕ b +ℕ c`)

So if you want to go *back* to a problematic arrangement that requires parentheses, you would use `sym`.  We're creating problems instead of eliminating them! in a sense anyway.

2026-11-07 Wk 45 Sat - 03:53 +03:00

Spawn [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/014 Directed pipeline syntax for agda Entry 26 Wk 45](014%20Directed%20pipeline%20syntax%20for%20agda%20Entry%2026%20Wk%2045.md) ^spawn-entry-698d47

2026-11-07 Wk 45 Sat - 13:42 +03:00

This takes a little bit to compute:

````haskell
_ = {!newEuclidDiv 20 5 (suc≠zero) |→ (EuclidDiv→mult (suc≠zero))!}
````

But I've never seen it compute the euclid division of 100 and 5. As it seems to take way longer on each doubling of the first parameter.

2026-11-07 Wk 45 Sat - 15:34 +03:00

Struggling with proving that euclid division is unique for the naturals.

Stumbled while searching a math discord server on euclidean division that HCF and LCM can be defined in terms of euclid divison. HCF is Highest Common Factor, and LCM is Least common multiple. HCF apparently is also known as GCF (Greatest common factor) and GCD (Greatest common denomenator).

Another person mentioned that uniqueness of euclidean division is an important result of number theory and that this was in fact mentioned in the very textbook I'm studying, Analysis I by terrance tao.

--/ 2026-11-07 Wk 45 Sat - 16:46 +03:00

This is for `is-EuclidDiv-unique`

Got help in the math server. More on that in  [008 Mikan Problem Attempt Entry is-EuclidDiv-unique](../../../../002%20Mikan%20Problem%20Entries/entry/001%20Mikan%20Problem%20Attempt%20Entries/entry/008%20Mikan%20Problem%20Attempt%20Entry%20is-EuclidDiv-unique.md).

--/

2026-11-08 Wk 45 Sun - 08:52 +03:00

Renaming

````haskell
≤ℕ-+ℕ-r-≃ :
    (a b c : ℕ)
  → (a ≤ℕ b) ≃ ((a +ℕ c) ≤ℕ (b +ℕ c))
````

to

````haskell
≤ℕ-cancel-+ℕ-r-≃ :
    (a b c : ℕ)
  → ((a +ℕ c) ≤ℕ (b +ℕ c)) ≃ (a ≤ℕ b) 
````

since we should prefer to start from the expression with more constructions. (apply to reduce the structure, apply symmetrically to produce the structure orientation convention)
