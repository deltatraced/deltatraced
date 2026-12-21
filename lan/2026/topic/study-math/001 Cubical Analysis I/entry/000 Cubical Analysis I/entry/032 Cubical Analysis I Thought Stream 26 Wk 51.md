---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/000 Cubical Analysis I Thought Stream](000%20Cubical%20Analysis%20I%20Thought%20Stream.md)

Spawned in: [^spawn-entry-012eee](000%20Cubical%20Analysis%20I%20Thought%20Stream.md#spawn-entry-012eee)

Prev: [030 Cubical Analysis I Thought Stream 26 Wk 50](030%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2050.md)

# Journal

2026-12-14 Wk 51 Mon - 06:04 +03:00

In https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 340, Exercise 9.6, they refer to groupoids as categories in which every arrow is an isomorphism.

We know it as the n-type of h-level 3 also.

https://ncatlab.org/nlab/show/groupoid remark 2.4 matches this too.

2026-12-15 Wk 51 Tue - 18:13 +03:00

Spawn [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/033 Writing Comm4 proof permutations - Entry 26 Wk 51](033%20Writing%20Comm4%20proof%20permutations%20-%20Entry%2026%20Wk%2051.md) ^spawn-entry-6dee57

2026-12-16 Wk 51 Wed - 09:37 +03:00

````haskell
in-+ℤ＝into-ℤ-+ℤ─ :
    (a+ a- b+ b- : ℕ)
  → (pos (a+ +ℕ b-)) ─ℤ (pos (a- +ℕ b+)) ≡
    (ℤ≃ℤ─ |→ ≃→inv) ((/ₛ-data (ℤ─ₛ-new a+ a-)) +ℤ─ (/ₛ-data (ℤ─ₛ-new b+ b-)))
in-+ℤ＝into-ℤ-+ℤ─ a+ a- b+ b- = refl
````

Kinda surprising this just simplifies all the way given the complexity of the definitions involved! But I guess it also makes sense since we're taking everything over to the much more simpler and inductive `ℤ`.

Although something went wrong up there.

````haskell
{-
We expect:
    (3 ─ᵣ 2) + (3 ─ᵣ 0)
  ≡ (1 ─ᵣ 0) + (3 ─ᵣ 0)
  ≡ (4 ─ᵣ 0)
-}

_ = {! (ℤ─ₛ-new 3 2) +ℤ─ₛ (ℤ─ₛ-new 3 0)!}
	-- eval: /ₛ-data (ℤ─ₛ-new 3 5)
_ = {! ((/ₛ-data (ℤ─ₛ-new 3 2)) +ℤ─ (/ₛ-data (ℤ─ₛ-new 3 0)))!}
	-- eval: /ₛ-data (ℤ─ₛ-new 3 5)
_ = {!(pos (3 +ℕ 0)) ─ℤ (pos (2 +ℕ 3)) !}
	-- eval:  negsuc 1
````

This is why:

````diff
_+ℤ─ₛ_ : ℤ─ₛ → ℤ─ₛ → ℤ─
-ℤ─ₛ-new a+ a- +ℤ─ₛ ℤ─ₛ-new b+ b- = /ₛ-data ←| ℤ─ₛ-new (a+ +ℕ b-) (a- +ℕ b+)
+ℤ─ₛ-new a+ a- +ℤ─ₛ ℤ─ₛ-new b+ b- = /ₛ-data ←| ℤ─ₛ-new (a+ +ℕ b+) (a- +ℕ b-)
````

That was a still a proper `ℤ─` operation, so we need to show the correction is too.

Interestingly after correcting just the formula, and now having errors in my code due to the proper proofs being wrong, it still evaluates:

````haskell
_ = {! ((/ₛ-data (ℤ─ₛ-new 3 2)) +ℤ─ (/ₛ-data (ℤ─ₛ-new 3 0)))!}
	-- eval: /ₛ-data (ℤ─ₛ-new 6 2)
````

Maybe because there is some separation between the data and proofs? Because all we're missing here is proper proofs.

````haskell
ℤ─ₛ-new a+ a- +ℤ─ₛ ℤ─ₛ-new b+ b- = /ₛ-data ←| ℤ─ₛ-new (a+ +ℕ b+) (a- +ℕ a-) -- wrong, just testing a definition that breaks the quotient invariant

_ = {! ((/ₛ-data (ℤ─ₛ-new 3 2)) +ℤ─ (/ₛ-data (ℤ─ₛ-new 3 0)))!}
	-- eval: /ₛ-data (ℤ─ₛ-new 6 4)
````

Yup, it will calculate even for operations that break the quotient invariant!
