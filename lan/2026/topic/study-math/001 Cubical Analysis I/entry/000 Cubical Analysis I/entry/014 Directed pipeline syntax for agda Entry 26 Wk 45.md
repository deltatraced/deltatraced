---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/008 Cubical Analysis I Thought Stream 26 Wk 45](008%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2045.md)

Spawned in: [^spawn-entry-698d47](008%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2045.md#spawn-entry-698d47)

# Journal

2026-11-07 Wk 45 Sat - 03:53 +03:00

I want to have some syntax for pipelines, so instead of `f(a)` it would be `a | f`. I tried

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  where
    _|_ : A → (A → B) → B
    a | f = {!!}
````

and got the error

````
/home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/lib/g-mkn-comm/mkn-comm1/src/mkn-comm1.agda:283.9: error: [ParseError]
in the name _|_, the part | is not valid because it is used for with-arguments
````

In https://stackoverflow.com/a/1459204 they mention `|>` from `F#`.  We can try that. We can also have `<|` to avoid writing things like `f(g(h(a)))` and instead write `f <| g <| h <| a` or `a |> h |> g |> f`. Which is apparently similar to the `$` in haskell.

````haskell
-- Directed pipeline syntax

module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : Type ℓ₂}
  where
    _|→_ : A → (A → B) → B
    a |→ f = f a

    _←|_ : (A → B) → A → B
    f ←| a = f a

    infixl 3 _|→_
    infixr 3 _←|_

module _ where private
  module _
    {ℓ₁ ℓ₂ : Level}
    {A : Type ℓ₁}
    {B : Type ℓ₂}
    {f : A → A}
    {g : A → A}
    {h : A → B}
    {a : A}
    where
      b₁ : B
      b₁ = h (g (f a))

      b₂ : B
      b₂ = a |→ f |→ g |→ h

      b₃ : B
      b₃ = h ←| g ←| f ←| a

      b₁≡b₂ : b₁ ≡ b₂
      b₁≡b₂ = refl

      b₂≡b₃ : b₂ ≡ b₃
      b₂≡b₃ = refl
````

Of course we're in agda, we get the prettier  `_|→_` and `_←|_` instead!

Note also the left/right associativity for each operation in `infixl` and `infixr`.

2026-11-07 Wk 45 Sat - 04:31 +03:00

First strange instance that seems to insist I use parenthesis because it can't determine metavariables. I tried changing around the precedence values but didn't change this.

````haskell
nz-v-r'<ₚsb : (v-r'<ₚsb ≠ 0)
nz-v-r'<ₚsb = {!Posℕ→prf ←| <ℕ≃<ℕₚ r' (suc b) .map r'<sb |→ <ℕₚ→valₚ !}
````

````haskell
Posℕ→prf (<ℕ≃<ℕₚ r' (suc b) .map r'<sb |→ <ℕₚ→valₚ)
````

is fine.

Same issue for

````haskell
p-r'<ₚsb : (suc b) ≡ r' +ℕ v-r'<ₚsb
p-r'<ₚsb = {!<ℕₚ→prf ←| <ℕ≃<ℕₚ r' (suc b) .map r'<sb!}
````

````
/home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp2/src/tt-analysis-I-chp2.agda:1744.21-28: error: [MetaCannotDependOn]
Cannot instantiate the metavariable _B_3527 to solution
suc b ≡ r' +ℕ <ℕₚ→val a<b since it contains the variable a<b
which is not in scope of the metavariable
when checking that the expression <ℕₚ→prf has type
r' <ℕₚ suc b → _B_3527
````

2026-11-07 Wk 45 Sat - 04:46 +03:00

Let's generalize like we did with

````haskell
module _
  {ℓ₁ ℓ₂ ℓ₃ : Level}
  {A : Type ℓ₁}
  {B : A → Type ℓ₂}
  {C : (a : A) → (b : B a) → Type ℓ₃}
  where
    _∘_ :
      (g : {a : A} → (b : B a) → C a b)
      → (f : (a : A) → B a)
      → ((a : A) → C a (f a))
    _∘_ g f a = g (f a)
      
    infixr 9 _∘_
````

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : A → Type ℓ₂}
  where
    _|→_ : (a : A) → ((a' : A) → B a) → B a
    a |→ f = f a

    _←|_ : ((a' : A) → B a') → (a : A) → B a
    f ←| a = f a

    infixl 3 _|→_
    infixr 3 _←|_
````

Now this works:

````haskell
        p-r'<ₚsb : (suc b) ≡ r' +ℕ v-r'<ₚsb
        p-r'<ₚsb = <ℕₚ→prf ←| <ℕ≃<ℕₚ r' (suc b) .map r'<sb
````

But

````haskell
<ℕ≃<ℕₚ r' (suc b) .map r'<sb |→ <ℕₚ→valₚ |→ Posℕ→ℕ
````

This used to work and now it's underdetermined! It's of type `_B_3523 (<ℕ≃<ℕₚ r' (suc b) .map r'<sb |→ <ℕₚ→valₚ)` instead of just `ℕ`.

Oh wait I made `f` map into `B a`:

````
    _|→_ : (a : A) → ((a' : A) → B a) → B a
    a |→ f = f a
````

It should be `B a'`:

````haskell
module _
  {ℓ₁ ℓ₂ : Level}
  {A : Type ℓ₁}
  {B : A → Type ℓ₂}
  where
    _|→_ : (a : A) → ((a' : A) → B a') → B a
    a |→ f = f a

    _←|_ : ((a' : A) → B a') → (a : A) → B a
    f ←| a = f a

    infixl 3 _|→_
    infixr 3 _←|_
````

Some new tests:

````haskell
module _ where private
  -- dependant test
  module _
    {ℓ₁ ℓ₂ ℓ₃ : Level}
    {A : Type ℓ₁}
    {B : A → Type ℓ₂}
    {C : (a : A) → (b : B a) → Type ℓ₃}
    {f : (a' : A) → B a'}
    {g : {a' : A} → (b' : B a') → C a' b'}
    {a : A}
    where
      c₁ : C a (f a)
      c₁ = g (f a)
      
      c₂ : C a (f a)
      c₂ = a |→ f |→ g

      c₃ : C a (f a)
      c₃ = g ←| f ←| a

      c₁≡c₂ : c₁ ≡ c₂
      c₁≡c₂ = refl

      c₂≡c₃ : c₂ ≡ c₃
      c₂≡c₃ = refl
````

Though at some point we might need to make it even more general, depending on `I`.

2026-11-07 Wk 45 Sat - 05:10 +03:00

Now all this happily works!

````haskell
v-r'<ₚsb : ℕ
v-r'<ₚsb = <ℕ≃<ℕₚ r' (suc b) .map r'<sb |→ <ℕₚ→valₚ |→ Posℕ→ℕ 
nz-v-r'<ₚsb : (v-r'<ₚsb ≠ 0)
nz-v-r'<ₚsb = <ℕ≃<ℕₚ r' (suc b) .map r'<sb |→ <ℕₚ→valₚ |→ Posℕ→prf
p-r'<ₚsb : (suc b) ≡ r' +ℕ v-r'<ₚsb
p-r'<ₚsb = <ℕ≃<ℕₚ r' (suc b) .map r'<sb |→ <ℕₚ→prf
````

2026-11-07 Wk 45 Sat - 19:41 +03:00

I wonder if it's called `mikan` because of `kan filling operation` as you can find in the cubical type theory paper https://arxiv.org/pdf/1611.02108
