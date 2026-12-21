---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/008 Cubical Analysis I Thought Stream 26 Wk 45](008%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2045.md)

Spawned in: [^spawn-entry-29ba8b](008%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2045.md#spawn-entry-29ba8b)

Version: 3

Versions: [011 Versions - Subst template strategy entry 26 wk 45](011%20Versions%20-%20Subst%20template%20strategy%20entry%2026%20wk%2045.md)

# What?

## Deprecated

2026-11-14 Wk 46 Sat - 23:26 +03:00

Subst syntax has been phased out: [018 subst chain phasing out - Entry 26 Wk 46](018%20subst%20chain%20phasing%20out%20-%20Entry%2026%20Wk%2046.md).

# Explanation

2026-11-05 Wk 45 Thu - 06:35 +03:00

Objective: We want to clarify a workflow for writing substitution chains.
→subst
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
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) →subst
    (+ℕ-zeroSumZeroParts-r-≃ b a)
````

So here we know the definition we want to transform: `((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))`.

`→subst` lets us supply it in.

Note that this example will give us more work, but it is good for demonstration. `(+ℕ-zeroSumZeroParts-r-≃ a b)` would be shorter, requiring only one change. We will show this in the end of step (5).

(2)

Now, before filling in further syntax, let's try to just put in the transformations we think will work. Of course we can also fill in the full syntax and modify this accordingly as we do other work. But for some simple transformations we can do it all together.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0)) ∎subst
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0)) ↔subst
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) ↔subst
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) →subst
    (+ℕ-zeroSumZeroParts-r-≃ b a)
````

Working one transformation at a time, then copying the prior below line and copying it above, we eventually reach the goal which is the desired definition we wanted. At the end of each line, change `→subst` to `↔subst` for intermediate definitions, or `∎subst` for the final definition.

(3)

At each transport step, we need to provide the target (which part of the definition is changing?) and also a path. So let's start filling the repetitive part of this syntax.

To save on space and visually emphasize each definition step transported, we tab the target in one line, and tab the path obligation in the next line. This way we can also see
the path obligations clearly from the target specifying maps.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0)) ∎subst
    (λ s → )
    subst⟨ {!!} ⟩
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0)) ↔subst
    (λ s → )
    subst⟨ {!!} ⟩
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) ↔subst
    (λ s → )
    subst⟨ {!!} ⟩
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) →subst
    (+ℕ-zeroSumZeroParts-r-≃ b a)
````

(4)

Now that we have the skeleton, we will need to make choices for each target. You can choose to copy either definition above or below into the `(λ s → )`, then omit unnecessary parenthesis. Next, find the part of the definition that is changing, and replace it with `s`.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0)) ∎subst
    (λ s → (0 ≡ a +ℕ b) ≃ s)
    subst⟨ {!!} ⟩
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0)) ↔subst
    (λ s → s ≃ (b ≡ 0) × (a ≡ 0))
    subst⟨ {!!} ⟩
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) ↔subst
    (λ s → (s ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst⟨ {!!} ⟩
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) →subst
    (+ℕ-zeroSumZeroParts-r-≃ b a)
````

Now we have full syntax, and this should type check!

(5)

Finally, we have a bunch of proof obligation problems to solve. So let's solve them by filling each hole. Remember that for each path, we expect to identify from below to above.

````haskell
+ℕ-zeroSumZeroParts-l-≃ : 
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0)) ∎subst
    (λ s → (0 ≡ a +ℕ b) ≃ s)
    subst⟨ ua (×-sym-≃ (b ≡ 0) (a ≡ 0)) ⟩
  ((0 ≡ a +ℕ b) ≃ (b ≡ 0) × (a ≡ 0)) ↔subst
    (λ s → s ≃ (b ≡ 0) × (a ≡ 0))
    subst⟨ ua (sym-≃ (a +ℕ b) 0) ⟩
  ((a +ℕ b ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) ↔subst
    (λ s → (s ≡ 0) ≃ (b ≡ 0) × (a ≡ 0))
    subst⟨ +ℕ-comm b a ⟩
  ((b +ℕ a ≡ 0) ≃ (b ≡ 0) × (a ≡ 0)) →subst
    (+ℕ-zeroSumZeroParts-r-≃ b a)
````

And we're done! We've transformed one proof into another through a symmetry and commutativity argument!

Strictly speaking, the `↔subst` entries are only *sometimes* necessary, given that the target substitution do not overlap. But anyway it is much more readable to always include them, so we see the intermediate expressions. And as we've started with designing this proof transformation, we were concerned of changes between definitions first.

Similarly, the `∎subst` entry can always be removed because the type of the goal specifies it. But providing it can make it easy to quickly scan through this proof and see each change made.

Here is the shorter version:

````haskell
+ℕ-zeroSumZeroParts-l-≃ :
    (a b : ℕ)
  → (0 ≡ a +ℕ b)
  ≃ ((a ≡ 0) × (b ≡ 0))
+ℕ-zeroSumZeroParts-l-≃ a b =
  ((0 ≡ a +ℕ b) ≃ (a ≡ 0) × (b ≡ 0)) ∎subst
    (λ s → s ≃ (a ≡ 0) × (b ≡ 0))
    subst⟨ ua (sym-≃ (a +ℕ b) 0) ⟩
  ((a +ℕ b ≡ 0) ≃ (a ≡ 0) × (b ≡ 0)) →subst
    (+ℕ-zeroSumZeroParts-r-≃ a b)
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

Do note that due to [000 Subst fails to resolve metavariable for replacing in multiplication](../../../../002%20Mikan%20Problem%20Entries/entry/001%20Mikan%20Problem%20Attempt%20Entries/issue/000%20Subst%20fails%20to%20resolve%20metavariable%20for%20replacing%20in%20multiplication.md), sometimes we have to be explicit about the path supplied in subst, as mikan is unable to infer it due to lack of definitional injectivity. For example:

````haskell
(m₁ +ℕ suc v) ∙ℕ suc b +ℕ r₀ ≡ m₁ ∙ℕ suc b +ℕ r₁ ↔subst -- ↑c
  (λ s → s ∙ℕ suc b +ℕ r₀ ≡ m₁ ∙ℕ suc b +ℕ r₁)
  subst⟨ idfun {A = m₀ ≡ m₁ +ℕ suc v}
         {!!} ⟩
m₀ ∙ℕ suc b +ℕ r₀ ≡ m₁ ∙ℕ suc b +ℕ r₁ ↔subst -- ↑c
````

Also the comments with arrows here determine the direction of constructing new definitions during proof search.  See [015 Direction of construction comments entry 26 wk 45 - Versions](015%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20Versions.md)

# Journal

2026-11-05 Wk 45 Thu - 06:35 +03:00

Spawn [011 Versions - Subst template strategy entry 26 wk 45](011%20Versions%20-%20Subst%20template%20strategy%20entry%2026%20wk%2045.md) ^spawn-entry-eda4fd

2026-11-08 Wk 45 Sun - 13:31 +03:00

Spawn [015 Direction of construction comments entry 26 wk 45 - Versions](015%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20Versions.md) ^spawn-entry-e6eaee

Also need to update [003 Mikan Problem Attempt Entry ≤ℕ-inequal-+ℕ-l](../../../../002%20Mikan%20Problem%20Entries/entry/001%20Mikan%20Problem%20Attempt%20Entries/entry/003%20Mikan%20Problem%20Attempt%20Entry%20%E2%89%A4%E2%84%95-inequal-+%E2%84%95-l.md)

2026-11-14 Wk 46 Sat - 22:49 +03:00

Subst syntax has been phased out: [018 subst chain phasing out - Entry 26 Wk 46](018%20subst%20chain%20phasing%20out%20-%20Entry%2026%20Wk%2046.md).
