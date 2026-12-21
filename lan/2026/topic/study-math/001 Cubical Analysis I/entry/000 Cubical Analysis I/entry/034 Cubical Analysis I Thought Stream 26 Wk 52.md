---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/000 Cubical Analysis I Thought Stream](000%20Cubical%20Analysis%20I%20Thought%20Stream.md)

Spawned in: [^spawn-entry-13c4e8](000%20Cubical%20Analysis%20I%20Thought%20Stream.md#spawn-entry-13c4e8)

Prev: [032 Cubical Analysis I Thought Stream 26 Wk 51](032%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2051.md)

# Journal

2026-12-21 Wk 52 Mon - 17:59 +03:00

````haskell
  pos (b ∙ℕ 0) +ℤ -ℤ pos (a +ℕ b ∙ℕ a)
    ≡⟨ ap (λ s → pos s +ℤ -ℤ pos (a +ℕ b ∙ℕ a)) ←|
       ∙ℕ-absorbr b ⟩ -- ⇊m
  pos 0 +ℤ -ℤ pos (a +ℕ b ∙ℕ a)
````

I've come to call these `ap ...` lines `narrowing`. Since we're narrowing in on where the path is in the expression, and so long as a subexpression has a path, and all else is constant, the entire expression with just the subsection changed have a path.

In pen and paper, I'd sometimes highlight the part I am going to change in an expression, and in LaTeX, I've played around with coloring the subexpression before, all are applications of narrowing. It's just here we are more explicit with the narrowing by having it marked as `s` in an expression that is otherwise constant, since we can always build the bigger expression from the subexpression just by application.
