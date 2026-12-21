---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/011 Versions - Subst template strategy entry 26 wk 45](011%20Versions%20-%20Subst%20template%20strategy%20entry%2026%20wk%2045.md)

Spawned in: [^spawn-entry-681fd1](011%20Versions%20-%20Subst%20template%20strategy%20entry%2026%20wk%2045.md#spawn-entry-681fd1)

# What?

This version is incremented to deal with the noise of these subst chain definitions as the steps increase. So we reorganize.

# Explanation

2026-11-05 Wk 45 Thu - 06:35 +03:00

Objective: We want to clarify a workflow for writing substitution chains.

We will use the example of

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
````

Suppose we've already solved

````haskell
+ℕ-zeroSumZeroParts-r-≃ : 
    (a b : ℕ)
  → (a +ℕ b ≡ 0)
  ≃ ((a ≡ 0) × (b ≡ 0))
````

and just want to transport that definition over to the left orientation version.

Here's how I would write that, in partial steps.

(1)

First, we start our substitution chain from a known definition we can supply. In this case, we know our goal so we could start from there, but this is not always the case. Sometimes we just have a definition, and we want to explore transforming it algebraically and see what we end up with, and retroactively set a simplified definition as the goal. This is why it helps to explore this with partial syntax, and fill in the syntax later.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    →subst (+ℕ-zeroSumZeroParts-r-≃ b a)
````

So here we know the definition we want to transform: `((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))`.

`→subst` lets us supply it in.

Note that this example will give us more work, but it is good for demonstration. `(+ℕ-zeroSumZeroParts-r-≃ a b)` would be shorter, requiring only one change. We will show this in the end of step (6).

(2)

Now, before filling in further syntax, let's try to just put in the transformations we think will work. Of course we can also fill in the full syntax and modify this accordingly as we do other work. But for some simple transformations we can do it all together.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0))
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0))
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    →subst (+ℕ-zeroSumZeroParts-r-≃ b a)
````

Working one transformation at a time, then copying the prior below line and copying it above, we eventually reach the goal which is the desired definition we wanted.

(3)

Now we can fill in some skeleton code.

The last definition is our goal, so we use `∎subst` for it. The rest are just intermediates, so we use `subst-refl`.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0))
    ∎subst
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    →subst (+ℕ-zeroSumZeroParts-r-≃ b a)
````

(4)

At each transport step, we need to provide the target (which part of the definition is changing?) and also a path. So let's start filling the repetitive part of this syntax.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0))
    ∎subst
  (λ s → )
    subst⟨ {!!} ⟩
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
  (λ s → )
    subst⟨ {!!} ⟩
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
  (λ s → )
    subst⟨ {!!} ⟩
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    →subst (+ℕ-zeroSumZeroParts-r-≃ b a)
````

(5)

Now that we have the skeleton, we will need to make choices for each target. You can choose to copy either definition above or below into the `(λ s → )`, then omit unnecessary parenthesis. Next, find the part of the definition that is changing, and replace it with `s`.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0))
    ∎subst
  (λ s → (0 ≡ a +ℕ b) ≃ s)
    subst⟨ {!!} ⟩
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
  (λ s → s ≃ (b ≡ 0) × (a ≡ 0))
    subst⟨ {!!} ⟩
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
  (λ s → (s ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst⟨ {!!} ⟩
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    →subst (+ℕ-zeroSumZeroParts-r-≃ b a)
````

Now we have full syntax, and this should type check!

(6)

Finally, we have a bunch of proof obligation problems to solve. So let's solve them by filling each hole. Remember that for each path, we expect to identify from below to above.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0))
    ∎subst
  (λ s → (0 ≡ a +ℕ b) ≃ s)
    subst⟨ ua (×-sym-≃ (b ≡ 0) (a ≡ 0)) ⟩
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
  (λ s → s ≃ (b ≡ 0) × (a ≡ 0))
    subst⟨ ua (sym-≃ (a +ℕ b) 0) ⟩
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
  (λ s → (s ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst⟨ +ℕ-comm b a ⟩
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    →subst (+ℕ-zeroSumZeroParts-r-≃ b a)
````

And we're done! We've transformed one proof into another through a symmetry and commutativity argument!

Strictly speaking, the `subst-refl` entries are only *sometimes* necessary, given that the target substitution do not overlap. But anyway it is much more readable to always include them, so we see the intermediate expressions. And as we've started with designing this proof transformation, we were concerned of changes between definitions first.

Similarly, the `∎subst` entry can always be removed because the type of the goal specifies it. But providing it can make it easy to quickly scan through this proof and see each change made.

Here is the shorter version:

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0))
    ∎subst
  (λ s → s ≃ (a ≡ 0) × (b ≡ 0))
    subst⟨ ua (sym-≃ (a +ℕ b) 0) ⟩
  ((a +ℕ b ≡ 0) ≃ (a ≡ 0) × (b ≡ 0))
    →subst (+ℕ-zeroSumZeroParts-r-≃ a b)
````

But this is equivalent to a single transport, so we could also just do

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  subst (λ s → s ≃ (a ≡ 0) × (b ≡ 0))
        (ua (sym-≃ (a +ℕ b) 0))
        (+ℕ-zeroSumZeroParts-r-≃ a b)
````

Also, the solution we obtained can seem noisy, especially as steps increase. One way to help this is to indent to distinguish the definitions being transformed from the target/path:

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0))
    ∎subst
      (λ s → (0 ≡ a +ℕ b) ≃ s)
        subst⟨ ua (×-sym-≃ (b ≡ 0) (a ≡ 0)) ⟩
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
      (λ s → s ≃ (b ≡ 0) × (a ≡ 0))
        subst⟨ ua (sym-≃ (a +ℕ b) 0) ⟩
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst-refl
      (λ s → (s ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
        subst⟨ +ℕ-comm b a ⟩
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    →subst (+ℕ-zeroSumZeroParts-r-≃ b a)
````

Now it's a little more visually clear our initial pipeline of transports.

# Journal

2026-11-05 Wk 45 Thu - 06:35 +03:00

We had an explanation for the process in [012 Subst template strategy entry 26 wk 45 - v1 - Deprecated](012%20Subst%20template%20strategy%20entry%2026%20wk%2045%20-%20v1%20-%20Deprecated.md), but we've changed the syntax.

So let's go through this again with the new syntax.
