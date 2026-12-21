---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/000 Cubical Analysis I Thought Stream](000%20Cubical%20Analysis%20I%20Thought%20Stream.md)

Spawned in: [^spawn-entry-9cfb12](000%20Cubical%20Analysis%20I%20Thought%20Stream.md#spawn-entry-9cfb12)

Prev: [028 Cubical Analysis I Thought Stream 26 Wk 48](028%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2048.md)

Next: [030 Cubical Analysis I Thought Stream 26 Wk 50](030%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2050.md)

# Journal

2026-12-01 Wk 49 Tue - 23:01 +03:00

````haskell
module _
  {ℓ : Level}
  where
    data EnumSet (A : Type ℓ) : Type (ℓ-suc ℓ) where
      []ₑₛ : EnumSet A
      _::ₑₛ_ : A → EnumSet A → EnumSet A
      swapₑₛ : (a₀ a₁ : A) → (as : EnumSet A)
                         → (a₀ ::ₑₛ (a₁ ::ₑₛ as)) ≡ (a₁ ::ₑₛ (a₀ ::ₑₛ as))
      uniqₑₛ : (a₀ a₁ : A) → (p : a₀ ≡ a₁)
                           → (as : EnumSet A)
                           → (a₀ ::ₑₛ (a₁ ::ₑₛ as)) ≡ (a₀ ::ₑₛ as)
      truncₑₛ : isSet (EnumSet A)
````

To respect the `uniqₑₛ` invariant, maps out of `EnumSet` must identify duplicates, so that sending one an item is like sending out 1000s of that same item!  If it were not so, the map would be ill defined since it sends the same input to multiple places. (After all, for a set, a 1000 copies of the same thing, are the same as one!)

2026-12-02 Wk 49 Wed - 17:13 +03:00

[000 add fzf grep from terminal but with preview](../../../../../../main/entry/008%20dotfiles%20config/task/000%20add%20fzf%20grep%20from%20terminal%20but%20with%20preview.md)

Needed this to search for the lemmas I made quickly. sometimes the type signature is on different lines, so I don't see it. I've been using `fvis '' "'\ : '"`, to filter for lines which start with a ` :`  and then to add an exact keyword, usually a prefix from a lemma I wanna find, like `-ℤ`. The ` :` is shared by all definition lines. They don't necessarily have a space after since the arguments can be on their own lines.

2026-12-05 Wk 49 Sat - 22:21 +03:00

https://martinescardo.github.io/HoTTEST-Summer-School/Lecture7-notes.html also has a definition of relation quotient, although for some reason it seems very general, the relation `R` doesn't need to be a proposition nor reflective, symmetric, and transitive in it.

2026-12-06 Wk 49 Sun - 10:55 +03:00

I proved `ℤ≃ℤ─` so that we can continue using just the pos/negsuc definition for chapter 4. It would be nice to use the quotient definition more for practice, but with 3 constructors each, even defining addition ends up requiring 3^2 = 9 cases to solve for.

````haskell
_+ℤ─_ : ℤ─ → ℤ─ → ℤ─
ℤ─-data (newℤ─ₛ a+ a-) +ℤ─ ℤ─-data (newℤ─ₛ b+ b-) =
  ℤ─-data (newℤ─ₛ (a+ +ℕ b+) (a- +ℕ b-))
ℤ─-data (newℤ─ₛ a+ a-) +ℤ─ ℤ─-quotient (newℤ─ₛ b+ b-) (newℤ─ₛ c+ c-) b~c i =
  ℤ─-quotient (newℤ─ₛ (a+ +ℕ b+) (a- +ℕ b-))
   (newℤ─ₛ (a+ +ℕ c+) (a- +ℕ c-)) p~₀ i
  where
    p~₀ : ~ℤ─ₛ (newℤ─ₛ (a+ +ℕ b+) (a- +ℕ b-)) (newℤ─ₛ (a+ +ℕ c+) (a- +ℕ c-))
    p~₀ = ...
ℤ─-data x +ℤ─ ℤ─-trunc b b₁ x₁ y i i₁ = {!!}
ℤ─-quotient a b x i +ℤ─ ℤ─-data x₁ = {!!}
ℤ─-quotient a b x i +ℤ─ ℤ─-quotient a₁ b₁ x₁ i₁ = {!!}
ℤ─-quotient a b x i +ℤ─ ℤ─-trunc b₁ b₂ x₁ y i₁ i₂ = {!!}
ℤ─-trunc a a₁ x y i i₁ +ℤ─ ℤ─-data x₁ = {!!}
ℤ─-trunc a a₁ x y i i₁ +ℤ─ ℤ─-quotient a₂ b x₁ i₂ = {!!}
ℤ─-trunc a a₁ x y i i₁ +ℤ─ ℤ─-trunc b b₁ x₁ y₁ i₂ i₃ = {!!}
````

And that last case is a 4D cube obligation!

It doesn't seem we can do without `ℤ─-trunc` and still have the quotient be a set.  If we could prove a definition is a set without including an explicit truncation constructors. This would at least reduce our quotient definition to just data and quotient constructors.

Though in the above case, we maybe should instead define addition over `(a ─ b) + (c ─ d)` directly, so it takes the setoid actually, and produces the quotient, rather than taking two quotients which end up giving us all these scary clauses.

But then maps out of the setoid do allow us to define improper maps.

````haskell
_+ℤ─_ : ℤ─ₛ → ℤ─ₛ → ℤ─
newℤ─ₛ a+ a- +ℤ─ newℤ─ₛ b+ b- = ℤ─-data (newℤ─ₛ (a+ +ℕ b+) (a- +ℕ b-))
````

There are no checks here.

https://1lab.dev/Data.Set.Coequaliser.html#set-coequalisers 1lab set co-equalizers also have an explicit set truncation case.

2026-12-06 Wk 49 Sun - 19:31 +03:00

For some reason the textbook doesn't make a full proper proof for integer addition. They only check against substitutability on one of the arguments.

You can see in rocq we did both arguments: https://github.com/deltachives/Analysis-I-Terrance-Tao-Rocq-2026-000/blob/870f3ca095457238ff9052245fe678b89c3e0761/Z.v#L117

The textbook might be saving on work due to the commutativity of addition, but we want to use the general definition of a proper setoid map.

Maybe we can derive addition `ℤ─ → ℤ─ → ℤ─` knowing its corresponding `ℤ─ₛ → ℤ─ₛ → ℤ─` is proper?

2026-12-06 Wk 49 Sun - 20:06 +03:00

https://1lab.dev/1Lab.Function.Embedding.html#2748 Oh they call the "propositional fibers" as I called it an embedding.
