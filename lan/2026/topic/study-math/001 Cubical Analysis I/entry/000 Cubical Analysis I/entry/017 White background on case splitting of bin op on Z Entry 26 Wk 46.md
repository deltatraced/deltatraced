---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [016 Cubical Analysis I Thought Stream 26 Wk 46](016%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2046.md)

Spawned in: [^spawn-entry-a8dde3](016%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2046.md#spawn-entry-a8dde3)

# Journal

2026-11-12 Wk 46 Thu - 20:17 +03:00

````haskell
sucℤ-inj-≃ :
    {a b : ℤ}
  → (sucℤ a ≡ sucℤ b)
  ≃ (a ≡ b)
sucℤ-inj-≃ {a} {b} = propExt (isSet-ℤ _ _) (isSet-ℤ _ _) (to a b) (inv a b)
  where
    to : (a b : ℤ) → (sucℤ a ≡ sucℤ b) → (a ≡ b)
    to (pos a) (pos b) p = ap pos ←| suc-inj-≃ .map ←| pos-inj-≃ .map p
    to (pos a) (negsuc zero) p = ∅-rec ←| suc≠zero ←| pos-inj-≃ .map p
    to (pos a) (negsuc (suc b)) p = ∅-rec ←| pos≠negsuc p
    to (negsuc zero) (pos b) p = ∅-rec ←| zero≠suc ←| pos-inj-≃ .map p
    to (negsuc (suc a)) (pos b) p = ∅-rec ←| negsuc≠pos p
    to (negsuc a) (negsuc b) p = {!!}
--  ~~~~~~~~~~~~~~~~~~~~~~~~~~ Is white marked by emacs, despite mikan giving no errors or warning about solving this
````

The same thing also happens with this:

````haskell
    f : ℤ → ℤ → ℤ
    f (pos a) (pos b) = {!!}
    f (pos a) (negsuc b) = {!!}
    f (negsuc zero) (pos b) = {!!}
    f (negsuc (suc a)) (pos b) = {!!}
    f (negsuc a) (negsuc b) = {!!}
--  ~~~~~~~~~~~~~~~~~~~~~~~ marked white by emacs
````

This is the pattern maching we get when we split on `a` and `b` at once.

The white mark goes away if we split on `a` too there, in line with the prior two `_ (pos b)` lines:

````haskell
    f : ℤ → ℤ → ℤ
    f (pos a) (pos b) = {!!}
    f (pos a) (negsuc b) = {!!}
    f (negsuc zero) (pos b) = {!!}
    f (negsuc (suc a)) (pos b) = {!!}
    f (negsuc zero) (negsuc b) = {!!}
    f (negsuc (suc a)) (negsuc b) = {!!}
````

Background highlighting is described here: https://agda.readthedocs.io/en/latest/tools/emacs-mode.html#background-highlighting

It corresponds to

````
A _white smoke_ (light grey) background indicates a clauses that does not hold definitionally (see [Case trees](https://agda.readthedocs.io/en/latest/language/function-definitions.html#case-trees)).
````

Hmm, We do get to this through case splitting through writing the variable to split on and `C-c C-c`.

2026-11-12 Wk 46 Thu - 20:43 +03:00

Also should keep https://agda.readthedocs.io/en/latest/language/function-definitions.html#as-patterns in mind. I do run into scenarios where I pattern deconstruct some object but want to still retain it, and then I go and create it in a where clause, where I could be using a `@-pattern`.

2026-11-12 Wk 46 Thu - 20:49 +03:00

Anyway I'll rewrite that proof to get around that case splitting issue. I had

````haskell
    --to (negsuc a) (negsuc b) p =
    --  negsuc a
    --    ≡⟨ sym ←| (sucℤ-≃ |→ ≃→ret) (negsuc a) ⟩ -- ↓c
    --  predℤ (sucℤ (negsuc a))
    --    ≡⟨ ap predℤ p ⟩ -- ↕c
    --  predℤ (sucℤ (negsuc b))
    --    ≡⟨ (sucℤ-≃ |→ ≃→ret) (negsuc b) ⟩ -- ↑c
    --  negsuc b
    --    ∎
````

now we have this ,which is arguably simpler

````haskell
    to (negsuc zero) (negsuc zero) p = refl
    to (negsuc zero) (negsuc (suc b)) p = ∅-rec ←| pos≠negsuc p
    to (negsuc (suc a)) (negsuc zero) p = ∅-rec ←| negsuc≠pos p
    to (negsuc (suc a)) (negsuc (suc b)) p = ap negsuc ←| ap suc ←| negsuc-inj-≃ .map p 
````

and no more white background/case splitting issue!

2026-11-12 Wk 46 Thu - 21:31 +03:00

Well this can be simplified much more.

````haskell
    to : (a b : ℤ) → (sucℤ a ≡ sucℤ b) → (a ≡ b)
    to (pos a) (pos b) p = ap pos ←| suc-inj-≃ .map ←| pos-inj-≃ .map p
    to (pos a) (negsuc zero) p = ∅-rec ←| suc≠zero ←| pos-inj-≃ .map p
    to (pos a) (negsuc (suc b)) p = ∅-rec ←| pos≠negsuc p
    to (negsuc zero) (pos b) p = ∅-rec ←| zero≠suc ←| pos-inj-≃ .map p
    to (negsuc (suc a)) (pos b) p = ∅-rec ←| negsuc≠pos p
    to (negsuc zero) (negsuc zero) p = refl
    to (negsuc zero) (negsuc (suc b)) p = ∅-rec ←| pos≠negsuc p
    to (negsuc (suc a)) (negsuc zero) p = ∅-rec ←| negsuc≠pos p
    to (negsuc (suc a)) (negsuc (suc b)) p = ap negsuc ←| ap suc ←| negsuc-inj-≃ .map p
````

->

````haskell
    to : (a b : ℤ) → (sucℤ a ≡ sucℤ b) → (a ≡ b)
    to a b p = retract-inj predℤ (sucℤ-≃ |→ ≃→ret) ←| ap predℤ p
````

Just retract inject!
