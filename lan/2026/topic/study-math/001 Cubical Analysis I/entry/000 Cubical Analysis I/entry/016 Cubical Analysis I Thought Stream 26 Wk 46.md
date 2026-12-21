---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/000 Cubical Analysis I Thought Stream](000%20Cubical%20Analysis%20I%20Thought%20Stream.md)

Spawned in: [^spawn-entry-c8c2b5](000%20Cubical%20Analysis%20I%20Thought%20Stream.md#spawn-entry-c8c2b5)

Prev: [008 Cubical Analysis I Thought Stream 26 Wk 45](008%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2045.md)

Next: [021 Cubical Analysis I Thought Stream 26 Wk 47](021%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2047.md)

General: [018 TSW 26 Wk 46](../../../../../../main/entry/007%20Thought%20Stream%20Weeks/entry/018%20TSW%2026%20Wk%2046.md)

Mikan Problem Attempt Entries: [010 Weekly Mikan Problem Attempts 26 Wk 46](../../../../002%20Mikan%20Problem%20Entries/entry/001%20Mikan%20Problem%20Attempt%20Entries/entry/010%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2046.md)

# Journal

2026-11-09 Wk 46 Mon - 15:35 +03:00

Debugging mistakes in subst chain reasoning:

````
                  a ∙ℕ c ≡ a ∙ℕ (b +ℕ suc m) +ℕ r ∎subst -- ↑c
                    (λ s → a ∙ℕ c ≡ s +ℕ r)
                    subst⟨ {!!} ⟩ -- yellow
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ (a ∙ℕ suc m +ℕ r) ↔subst -- ↑c  -- red
                    (λ s → a ∙ℕ c ≡ a ∙ℕ b +ℕ s)                     -- red
                    subst⟨ {!!} ⟩                                    -- red
````

Everything below the yellow was actually fine when I closed the subst chain there. So the issue is at the next one, which isn't shown as red. Right at the yellow goal, the goal below it we are given an error to even examine the goal of, but we can examine the yellow one.

Was just missing some associativity.

````
                  a ∙ℕ c ≡ a ∙ℕ (b +ℕ suc m) +ℕ r ∎subst -- ↑c
                    (λ s → a ∙ℕ c ≡ s +ℕ r)
                    subst⟨ {!!} ⟩
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ a ∙ℕ suc m +ℕ r ↔subst -- ↑c
                    (λ s → a ∙ℕ c ≡ s)
                    subst⟨ {!!} ⟩
                  a ∙ℕ c ≡ a ∙ℕ b +ℕ (a ∙ℕ suc m +ℕ r) ↔subst -- ↑c
                    (λ s → a ∙ℕ c ≡ a ∙ℕ b +ℕ s)
                    subst⟨ {!!} ⟩

````

--/ 2026-11-10 Wk 46 Tue - 08:13 +03:00

Note this does not apply if the error was in the target specification `(λ s → ...)`. In that case, all the way up to that is all red, and it is the issue of the last red target.

--/

2026-11-09 Wk 46 Mon - 15:46 +03:00

````haskell
h00 (no r≠0) (inr₃ (v₂ , p₂)) = {!!}

-- Goal: c ≡ b +ℕ suc m
-- ———— Context ———————————————————————————————————————————————
-- p₂  : c ≡ b +ℕ suc m +ℕ suc v₂
````

I knew doing this split I need to get a contradiction, but seeing the context directly contradict the goal also makes us infer we must get a contradiction here, since we won't be able to produce the goal unless we show `suc v₂ ≡ 0`, a contradictory result.

Besides the immediate goal-context discrepancy, we wouldn't directly conclude `p₂` is problematic just from looking at the context. We do know it is because we specified in the theorem that we're looking for a multiple in this case. Now we need to combine it with other facts and algebraically reach a contradiction here.

2026-11-10 Wk 46 Tue - 07:07 +03:00

Apparently 0 is called the absorbing element for `∙ℕ`, so I'm naming it that. I mistakenly called it the identity too but the identity for `∙ℕ` is 1:
https://en.wikipedia.org/wiki/Absorbing_element

2026-11-10 Wk 46 Tue - 07:09 +03:00

````haskell
∙ℕ≡+ℕ-cancel-idr-≃ :
    (a : ℕ)
  → (a ∙ℕ 1 ≡ a +ℕ zero)
  ≃ (a ≡ a)
````

This is redundant. In general, We should not expect the call site to supply free truths, especially when it's not the result of a specialization of our theorem.

````haskell
∙ℕ-idr≡+ℕ-idr :
    (a : ℕ)
  → (a ∙ℕ 1 ≡ a +ℕ zero)
````

Here instead we freely generate this as fact. That is, the identity on both multiplication and addition don't change the results, so they both express the same underlying value.

2026-11-10 Wk 46 Tue - 07:18 +03:00

As the mikan file gets bigger, checking takes a longer time. So I've been moving the theorems to a `wip.agda` module which should be terminal in the sense of importing all other modules expected to be imported. I add a `WIPLOC{n}` comment in files where I expect to place the theorem, solve it in `wip.agda`, then move it there and remove the comment, just to not deal with the slow check times.

In `evil` extension of emacs, I can use the vim marks, to quickly move between `wip.agda` and the nth `WIPLOC` too.

2026-11-10 Wk 46 Tue - 07:53 +03:00

````haskell
 a ∙ℕ suc m +ℕ a ∙ℕ suc v₂ ≡ a ∙ℕ suc m +ℕ r ↔subst -- ↑c
   (λ s → a ∙ℕ suc m +ℕ a ∙ℕ suc v₂ ≡ s +ℕ r)
   subst⟨ sym ←| ∙ℕ-unfold-r a m ⟩
 a ∙ℕ suc m +ℕ a ∙ℕ suc v₂ ≡ a +ℕ a ∙ℕ m +ℕ r ↔subst -- ↑c
````

Oooh!

I was thinking of `a +ℕ a ∙ℕ m ≡ a ∙ℕ suc m ` through distributability, that is you get

````haskell
  a +ℕ a ∙ℕ m
≡ a ∙ℕ (1 +ℕ m)
≡ a ∙ℕ (suc m) -- by definition of (1 +ℕ m)
````

But then I figured out it was also just an application of unfolding to the right for multiplication!

2026-11-10 Wk 46 Tue - 08:42 +03:00

````haskell
+ℕ-c≡0-a≡b+c≃a≡b :
    (a b c : ℕ)
  → (c ≡ 0)
  → (a ≡ b +ℕ c)
  ≃ (a ≡ b)
````

Another needlessly complicated theorem. It's just:

````haskell
+ℕ-b≡0-a+b≡a :
    (a b : ℕ)
  → (b ≡ 0)
  → (a +ℕ b ≡ a)
````

Better name it `+ℕ-b≡0→a+b≡a`. Knowing `b≡0` implies knowing `a+b≡a`.

2026-11-10 Wk 46 Tue - 09:13 +03:00

The trick to do `%s/{search}/{search}/g` in emacs, which allow us to paste in vim mode, doesn't always work. It failed for `+ℕ-b≡0-a+b≡a` , even though if you instead search it by `C-s C-w`, you will find it by `C-s C-s`.

2026-11-10 Wk 46 Tue - 09:13 +03:00

[020 Defining Higher inductive Types is like using the portal gun Talkbox 26 Wk 46](../../../../../../main/entry/007%20Thought%20Stream%20Weeks/entry/020%20Defining%20Higher%20inductive%20Types%20is%20like%20using%20the%20portal%20gun%20Talkbox%2026%20Wk%2046.md)

2026-11-10 Wk 46 Tue - 15:56 +03:00

Trying to use the definition of Set in here: [011 Mikan Problem Attempt Entry ∈ₑₛ](../../../../002%20Mikan%20Problem%20Entries/entry/001%20Mikan%20Problem%20Attempt%20Entries/entry/011%20Mikan%20Problem%20Attempt%20Entry%20%E2%88%88%E2%82%91%E2%82%9B.md)

2026-11-11 Wk 46 Wed - 10:55 +03:00

````haskell
-- Ω here means path space.
Ωℤ≃∼ℤ─ₛ :
    ((a b : ℤ) → a ≡ b)
  ≃ ((a b : ℤ─ₛ) → ~ℤ─ₛ a b)
Ωℤ≃∼ℤ─ₛ = propExt (isSet→isProp≡-Π isSet-ℤ) (isProp-Π₂ isProp-~ℤ─ₛ) to inv
  where
    to : ((a b : ℤ) → a ≡ b) → ((a b : ℤ─ₛ) → ~ℤ─ₛ a b)
    to f (new-ℤ─ₛ a+ a-) (new-ℤ─ₛ b+ b-) = {!!}
    
    inv : ((a b : ℤ─ₛ) → ~ℤ─ₛ a b) → ((a b : ℤ) → a ≡ b)
    inv = {!!}
````

This is not right. There is no map that, taking two integers, equates them! `f 0 1` would give `pos 0 ≡ pos 1` which is bogus.

But I need some way to say that the setoid equivalence represents the same space as the inductive integers.

````haskell
ΩS¹≃ℤ : (base ≡ base) ≃ ℤ
````

I thought I could try something like this.

````haskell
≡ℤ≃~ℤ─ₛ :
    (a+ a- b+ b- : ℕ)
  → ((pos a+) ─ℤ (pos a-) ≡ (pos b+) ─ℤ (pos b-))
  ≃ (~ℤ─ₛ (newℤ─ₛ a+ a-) (newℤ─ₛ b+ b-))
≡ℤ≃~ℤ─ₛ = {!!}
````

We can try to do this instead. We know they're both propositions, equality on Z and the new setoid equivalence relation. So let's just make sure they are equivalent.

2026-11-12 Wk 46 Thu - 20:17 +03:00

Spawn [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/017 White background on case splitting of bin op on Z Entry 26 Wk 46](017%20White%20background%20on%20case%20splitting%20of%20bin%20op%20on%20Z%20Entry%2026%20Wk%2046.md) ^spawn-entry-a8dde3

2026-11-14 Wk 46 Sat - 21:52 +03:00

Spawn [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/018 subst chain phasing out - Entry 26 Wk 46](018%20subst%20chain%20phasing%20out%20-%20Entry%2026%20Wk%2046.md) ^spawn-entry-ec0602

2026-11-15 Wk 46 Sun - 17:39 +03:00

Now we have a place to document my conventions as they evolve:

[001 Mikan Problem Solving Conventions - Latest](../../../../002%20Mikan%20Problem%20Entries/entry/002%20Mikan%20Problem%20Solving%20Conventions/entry/001%20Mikan%20Problem%20Solving%20Conventions%20-%20Latest.md)

and I also have versioning, because this stuff changes. I just phased out a big syntax I made after all.

2026-11-15 Wk 46 Sun - 18:34 +03:00

I guess now with just path composition, this is what it would look like partially filling them

````haskell
  transport-using
    p
  pos a+ ─ℤ pos a- ≡ pos b+ ─ℤ pos b-
    ≡⟨ ap (λ s → ) ←|
       {!!} ⟩
  pos a+ ≡ (pos b+ ─ℤ pos b-) +ℤ pos a-
    ≡⟨ ap (λ s → ) ←|
       {!!} ⟩
-- ...
  pos (a+ +ℕ b-) ≡ pos b+ +ℤ pos a-
    ≡⟨ ap (λ s → ) ←|
       {!!} ⟩
  pos (a+ +ℕ b-) ≡ pos (b+ +ℕ a-)
    ≡⟨ ap (λ s → ) ←|
       {!!} ⟩
  a+ +ℕ b- ≡ b+ +ℕ a-
    ∎
````

Then we determine the target, which is very mechanical. I make a macro for quickly pasting above in it then pass by and replace in the changes with `s` for now, which is what is being substituted.

2026-11-15 Wk 46 Sun - 20:00 +03:00

Subtypes are awesome. It's a nice shift in perspective that I don't need to take the square root of an arbitrary natural, for example. If I reason about squares, then the number *being* a square already comes packaged with the evidence of the square root of it. And now we can have operations that on this subtype that preserve square-ness, and they will all have square roots available for free, just because they're squares.

We can also have decidablility procedures for determining whether a given natural is a square or not.

Later with the rationals, we'll do an approximation of sqrt 2 and also prove that there is no sqrt 2 in Q, which I started in RocQ.

If we try to formalize rational trigonometry by NJ Wildberger then he also stated there something like that the funamental unit of measure is the quadrance, so rather than taking `sqrt`s to get distances using R, it seems similar to working with square subtypes from the start!

2026-11-15 Wk 46 Sun - 21:15 +03:00

Hmm. Characterizing equality for the quotient type `ℤ─` or proving it's a set seems hard.

````haskell
data ℤ─ : Type ℓ-zero where
  ℤ─-data : ℤ─ₛ → ℤ─
  ℤ─-quotient : (a b : ℤ─ₛ) → (~ℤ─ₛ a b) → ((ℤ─-data a) ≡ (ℤ─-data b))
  ℤ─-set-trunc : (a b : ℤ─) → (p q : a ≡ b) → p ≡ q
````

I can add a set truncation clause. Do I need this? Is it not a set otherwise?

We did need to do something similar for propositional truncation.

2026-11-15 Wk 46 Sun - 23:11 +03:00

````haskell
    inv : ℤ─ → ℤ
    inv (ℤ─-data (newℤ─ₛ a+ a-)) = pos a+ ─ℤ pos a-
    inv (ℤ─-quotient (newℤ─ₛ a+ a-) (newℤ─ₛ b+ b-) a~b i) = {!!}
    inv (ℤ─-set-trunc a b p q i j) =
      isSet-ℤ (inv a) (inv b)
      (λ i → (inv (p i)))
      (λ i → (inv (q i))) i j 
````

It is happy with

````haskell
    inv (ℤ─-set-trunc a b p q i j) =
      isSet-ℤ (inv a) (inv b)
      (λ i → (inv (p i)))
      (λ i → (inv (q i))) i j 
````

but not

````haskell
    inv (ℤ─-set-trunc a b p q i j) =
      isSet-ℤ (inv a) (inv b)
      (ap inv p)
      (ap inv q)
      i j 
````

and states that termination checking fails with the second one:

````
———— Error —————————————————————————————————————————————————
/home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp4/src/tt-analysis-I-chp4.agda:698.1-718.18: error: [TerminationIssue]
Termination checking failed for the following function:
  inv
Problematic cycle:
  inv (ℤ─-set-trunc a b p q i j)
  (at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp4/src/tt-analysis-I-chp4.agda:708.5-35)
  -> inv
     (at /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp4/src/tt-analysis-I-chp4.agda:711.11-14)
———— Warnings ——————————————————————————————————————————————
/home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp4/src/tt-analysis-I-chp4.agda:707.61-65: warning: -W[no]InteractionMetaBoundaries
Interaction meta(s) at the following location(s) have unsolved
boundary constraints:
  /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/idea/book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp4/src/tt-analysis-I-chp4.agda:707.61-65
````
