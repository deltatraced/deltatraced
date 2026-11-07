---
context_type: issue
status: todo
---

Parent: [[lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries]]

Spawned by: [[lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/008 Mikan Problem Entry is-EuclidDiv-unique]]

Spawned in: [[lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/008 Mikan Problem Entry is-EuclidDiv-unique#^spawn-issue-39fc39|^spawn-issue-39fc39]]

# Journal

2026-11-07 Wk 45 Sat - 17:55 +03:00

This is in `is-EuclidDiv-unique`.

What is with this subst chain? It fails to resolve the variables:

```haskell
        p1 : (m₀ ∙ℕ suc b +ℕ r₀ ≡ ((m₀ +ℕ suc v) ∙ℕ suc b) +ℕ r₁)
        p1 =
          (m₀ ∙ℕ suc b +ℕ r₀ ≡ ((m₀ +ℕ suc v) ∙ℕ suc b) +ℕ r₁) ∎subst
            (λ s → m₀ ∙ℕ suc b +ℕ r₀ ≡ (s ∙ℕ suc b) +ℕ r₁)
            subst⟨ {!!} ⟩ -- Fails to resolve
          m₀ ∙ℕ suc b +ℕ r₀ ≡ (m₁ ∙ℕ suc b) +ℕ r₁ →subst
            {!!}
```

```
_a_3630
  : ℕ [ at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1788.13-26 ]
_â_3631
  : ℕ [ at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1788.13-26 ]
———— Error —————————————————————————————————————————————————
error: [UnsolvedConstraints]
Failed to solve the following constraints:
  _â_3631 ∙ℕ suc b = (m₀ +ℕ suc v) ∙ℕ suc b : ℕ
    (blocked on _â_3631)
  _a_3630 ∙ℕ suc b = m₁ ∙ℕ suc b : ℕ (blocked on _a_3630)
```

This is fine (metavariables resolve):

```haskell
        p1 : 1334 ≡ ((m₀ +ℕ suc v))
        p1 =
          1334 ≡ (m₀ +ℕ suc v) ∎subst
            (λ s → 1334 ≡ s)
            subst⟨ {!!} ⟩
          1334 ≡ m₁ →subst
            {!!}
```

Also fine:

```haskell
        p1 : 1334 ≡ (m₀ +ℕ suc v) +ℕ 1
        p1 =
          1334 ≡ (m₀ +ℕ suc v) +ℕ 1 ∎subst
            (λ s → 1334 ≡ s +ℕ 1)
            subst⟨ {!!} ⟩
          1334 ≡ m₁ +ℕ 1 →subst
            {!!}
```

Not fine:

```haskell
        p1 : 1334 ≡ (m₀ +ℕ suc v) ∙ℕ 1
        p1 =
          1334 ≡ (m₀ +ℕ suc v) ∙ℕ 1 ∎subst
            (λ s → 1334 ≡ s ∙ℕ 1)
            subst⟨ {!!} ⟩ -- does not resolve metavariables
          1334 ≡ m₁ ∙ℕ 1 →subst
            {!!}
```

```
_a_3642
  : ℕ [ at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1788.13-26 ]
_â_3643
  : ℕ [ at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1788.13-26 ]
———— Error —————————————————————————————————————————————————
error: [UnsolvedConstraints]
Failed to solve the following constraints:
  _â_3643 ∙ℕ 1 = (m₀ +ℕ suc v) ∙ℕ 1 : ℕ (blocked on _â_3643)
  _a_3642 ∙ℕ 1 = m₁ ∙ℕ 1 : ℕ (blocked on _a_3642)
```

This fails to resolve too:

```hakell
        p1 : 1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v)
        p1 =
          1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v) ∎subst
            (λ s → 1334 ≡ 2 ∙ℕ s)
            subst⟨ {!!} ⟩
          1334 ≡ 2 ∙ℕ m₁ →subst
            {!!}
```

```
_a_3642
  : ℕ [ at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1788.13-26 ]
_â_3643
  : ℕ [ at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1788.13-26 ]
———— Error —————————————————————————————————————————————————
error: [UnsolvedConstraints]
Failed to solve the following constraints:
  _â_3643 +ℕ 1 ∙ℕ _â_3643 = m₀ +ℕ suc v +ℕ 1 ∙ℕ (m₀ +ℕ suc v) : ℕ
    (blocked on _â_3643)
  _a_3642 +ℕ 1 ∙ℕ _a_3642 = m₁ +ℕ 1 ∙ℕ m₁ : ℕ (blocked on _a_3642)
```

It would not fail though if we replace 2 with 1.

We have `infixl 7 _∙ℕ_` and

```haskell
_∙ℕ_ : ℕ → ℕ → ℕ
zero    ∙ℕ b = zero
(suc a) ∙ℕ b = b +ℕ (a ∙ℕ b)
```

```haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {a â : A}
  where
    step-subst :
        (B : A → Type ℓ₂)
      → (p : a ≡ â)
      → (b : B a)
      → B â
    step-subst B p b = subst B p b

    syntax step-subst B p b = B subst⟨ p ⟩ b

    infixr 2 step-subst
```

2026-11-07 Wk 45 Sat - 18:17 +03:00

(error)

When we try to explicate the type of  `s`:

```haskell
        p1 : 1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v)
        p1 =
          1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v) ∎subst
            (λ (s : m₁ ≡ (m₀ +ℕ suc v)) → 1334 ≡ 2 ∙ℕ s)
			                                   --     ~ error
            subst⟨ {!!} ⟩
          1334 ≡ 2 ∙ℕ m₁ →subst
            {!!}
```

```
———— Error —————————————————————————————————————————————————
/home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1787.55-56: error: [UnequalTypes]
The type
  m₁ ≡ m₀ +ℕ suc v
is not a subtype of
  ℕ
when checking that the expression s has type ℕ
```

(/error)

This would make sense, `s` is just a natural number in the expression, but then we are expected to give a path. Let's try to explicate the type differently.

It allows this:

```haskell
        p1 : 1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v)
        p1 =
          1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v) ∎subst
            (λ s → 1334 ≡ 2 ∙ℕ s)
            subst⟨ (idfun {A = m₁ ≡ m₀ +ℕ suc v} {!!}) ⟩
          1334 ≡ 2 ∙ℕ m₁ →subst
            {!!}
```

So at least we have a way to get around this. But why does this happen?

Let's create a minimal repro.