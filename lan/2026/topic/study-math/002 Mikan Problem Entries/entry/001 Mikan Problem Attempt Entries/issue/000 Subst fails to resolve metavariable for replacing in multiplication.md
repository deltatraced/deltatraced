---
context_type: issue
status: done
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [008 Mikan Problem Attempt Entry is-EuclidDiv-unique](../entry/008%20Mikan%20Problem%20Attempt%20Entry%20is-EuclidDiv-unique.md)

Spawned in: [^spawn-issue-39fc39](../entry/008%20Mikan%20Problem%20Attempt%20Entry%20is-EuclidDiv-unique.md#spawn-issue-39fc39)

# Journal

2026-11-07 Wk 45 Sat - 17:55 +03:00

This is in `is-EuclidDiv-unique`.

What is with this subst chain? It fails to resolve the variables:

````haskell
        p1 : (m₀ ∙ℕ suc b +ℕ r₀ ≡ ((m₀ +ℕ suc v) ∙ℕ suc b) +ℕ r₁)
        p1 =
          (m₀ ∙ℕ suc b +ℕ r₀ ≡ ((m₀ +ℕ suc v) ∙ℕ suc b) +ℕ r₁) ∎subst
            (λ s → m₀ ∙ℕ suc b +ℕ r₀ ≡ (s ∙ℕ suc b) +ℕ r₁)
            subst⟨ {!!} ⟩ -- Fails to resolve
          m₀ ∙ℕ suc b +ℕ r₀ ≡ (m₁ ∙ℕ suc b) +ℕ r₁ →subst
            {!!}
````

````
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
````

This is fine (metavariables resolve):

````haskell
        p1 : 1334 ≡ ((m₀ +ℕ suc v))
        p1 =
          1334 ≡ (m₀ +ℕ suc v) ∎subst
            (λ s → 1334 ≡ s)
            subst⟨ {!!} ⟩
          1334 ≡ m₁ →subst
            {!!}
````

Also fine:

````haskell
        p1 : 1334 ≡ (m₀ +ℕ suc v) +ℕ 1
        p1 =
          1334 ≡ (m₀ +ℕ suc v) +ℕ 1 ∎subst
            (λ s → 1334 ≡ s +ℕ 1)
            subst⟨ {!!} ⟩
          1334 ≡ m₁ +ℕ 1 →subst
            {!!}
````

Not fine:

````haskell
        p1 : 1334 ≡ (m₀ +ℕ suc v) ∙ℕ 1
        p1 =
          1334 ≡ (m₀ +ℕ suc v) ∙ℕ 1 ∎subst
            (λ s → 1334 ≡ s ∙ℕ 1)
            subst⟨ {!!} ⟩ -- does not resolve metavariables
          1334 ≡ m₁ ∙ℕ 1 →subst
            {!!}
````

````
_a_3642
  : ℕ [ at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1788.13-26 ]
_â_3643
  : ℕ [ at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1788.13-26 ]
———— Error —————————————————————————————————————————————————
error: [UnsolvedConstraints]
Failed to solve the following constraints:
  _â_3643 ∙ℕ 1 = (m₀ +ℕ suc v) ∙ℕ 1 : ℕ (blocked on _â_3643)
  _a_3642 ∙ℕ 1 = m₁ ∙ℕ 1 : ℕ (blocked on _a_3642)
````

This fails to resolve too:

````hakell
        p1 : 1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v)
        p1 =
          1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v) ∎subst
            (λ s → 1334 ≡ 2 ∙ℕ s)
            subst⟨ {!!} ⟩
          1334 ≡ 2 ∙ℕ m₁ →subst
            {!!}
````

````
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
````

It would not fail though if we replace 2 with 1.

We have `infixl 7 _∙ℕ_` and

````haskell
_∙ℕ_ : ℕ → ℕ → ℕ
zero    ∙ℕ b = zero
(suc a) ∙ℕ b = b +ℕ (a ∙ℕ b)
````

````haskell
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
````

2026-11-07 Wk 45 Sat - 18:17 +03:00

(error)

When we try to explicate the type of  `s`:

````haskell
        p1 : 1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v)
        p1 =
          1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v) ∎subst
            (λ (s : m₁ ≡ (m₀ +ℕ suc v)) → 1334 ≡ 2 ∙ℕ s)
			                                   --     ~ error
            subst⟨ {!!} ⟩
          1334 ≡ 2 ∙ℕ m₁ →subst
            {!!}
````

````
———— Error —————————————————————————————————————————————————
/home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1787.55-56: error: [UnequalTypes]
The type
  m₁ ≡ m₀ +ℕ suc v
is not a subtype of
  ℕ
when checking that the expression s has type ℕ
````

(/error)

This would make sense, `s` is just a natural number in the expression, but then we are expected to give a path. Let's try to explicate the type differently.

It allows this:

````haskell
        p1 : 1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v)
        p1 =
          1334 ≡ 2 ∙ℕ (m₀ +ℕ suc v) ∎subst
            (λ s → 1334 ≡ 2 ∙ℕ s)
            subst⟨ (idfun {A = m₁ ≡ m₀ +ℕ suc v} {!!}) ⟩
          1334 ≡ 2 ∙ℕ m₁ →subst
            {!!}
````

So at least we have a way to get around this. But why does this happen?

Let's create a minimal repro.

2026-11-07 Wk 45 Sat - 19:23 +03:00

The repro is [here](https://codeberg.org/lan22h-experiments/problems-mkn/src/commit/e45922d5a9ab343b6826b30969c2e9e731633800/repro/g-repro-26-wk45-000/repro-26-wk45-000-subst-chain-metavariables-unresolved/src/repro-26-wk45-000.agda).

Now we want to make sure this reproduces under latest mikan, then we can shoot a message in IRC to the mikan team.

https://codeberg.org/1lab/mikan

[002 Quick new Installs for Gentoo System > 1lab/Mikan](../../../../../../main/task/st/also/001%20Install%20a%20new%20Gentoo%20system/entry/002%20Quick%20new%20Installs%20for%20Gentoo%20System.md#1labmikan)

So far I have

````sh
$ mikan --version

Agda version 2.9.0
Built with flags (cabal -f)
 - optimise-heavily: extra optimisations
 - debug: enable debug printing ('-v' verbosity flags)
````

If we don't delete `~/.cabal/bin/mikan`, We would get the error

````
Error: [Cabal-7149]
Path '/home/lan/.cabal/bin/mikan' already exists. Use --overwrite-policy=always to overwrite.
````

````sh
# in /home/lan/src/cloned/cb/1lab/mikan
git pull origin main
cabal update
rm ~/.cabal/bin/mikan
cabal install -foptimise-heavily exe:mikan
mikan --setup
````

2026-11-07 Wk 45 Sat - 19:59 +03:00

It's done! It's still the same version right now, but we did get many commits.

````sh
$ mikan --version

Agda version 2.9.0
Built with flags (cabal -f)
 - optimise-heavily: extra optimisations
 - debug: enable debug printing ('-v' verbosity flags)
````

We still reproduce the same problem. So we can reach out to the mikan team now.

2026-11-07 Wk 45 Sat - 20:39 +03:00

Okay according to ncf, this behavior is expected. This happens because the definition of `2 ∙ℕ_` is not definitionally injective.

So we should expect that this can fail sometimes. In that case, we can give the explicit type via idfun.

2026-11-08 Wk 45 Sun - 05:50 +03:00

So I asked ncf how to test that a function is injective and I got the following test:

````
_ : f a ≡ f _
_ = refl
````

Replace `f` by some map and `a` by some known value that `f` can map out of.

For example you will have unresolved constraints with this:

````haskell
_ : 2 ∙ℕ 2 ≡ 2 ∙ℕ _
_ = refl -- fails
````

ncf showed me criteria here for injectivity, but noted they are outdated:

https://1lab.codeberg.page/mikan/Mikan-TypeChecking-Injectivity.html

I think because the second clause requires `All the clauses that satisfy (1.) need to be headed by a distinct constructor.` but this seems to break this test

````haskell
module _
  {a b : ℕ}
  where
    _ : a +ℕ b ≡ a +ℕ _
    _ = refl -- ok
````

Since `_+ℕ_` here is definitionally injective without being headed by clauses for either variable.

2026-11-08 Wk 45 Sun - 05:53 +03:00

Also renaming the title from `000 Subst chain fails to resolve metavariable for replacing in multiplication` to `000 Subst fails to resolve metavariable for replacing in multiplication`. I didn't simplify enough the reproducer, but it happens even with just subst as ncf showed.

2026-11-08 Wk 45 Sun - 05:56 +03:00

At least we know we can use idfun for non-definitionally-injective maps so that they work with subst chains.

OK
