---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/002 Weekly Mikan Problem Attempts 26 Wk 45](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md)

Spawned in: [^spawn-entry-b8085a](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md#spawn-entry-b8085a)

# Journal

2026-11-06 Wk 45 Fri - 01:43 +03:00

I usually use the witness method where we put bogus values into the first numerical components, and see what the shape of the proof required is, and do manipulation to get a correspondence, like in [003 Mikan Problem Attempt Entry ≤ℕ-inequal-+ℕ-l](003%20Mikan%20Problem%20Attempt%20Entry%20%E2%89%A4%E2%84%95-inequal-+%E2%84%95-l.md).

But in this some informal exploration helped us to get a structure to try:

````haskell
-- For any natural number a and positive natural number b,
-- we can obtain a quotient m and a reminder r.
newEuclidDiv : (a b : ℕ) → (b≠0 : b ≠ 0) → EuclidDiv a b b≠0
newEuclidDiv zero b b≠0 .fst = 0
newEuclidDiv zero b b≠0 .snd .fst = 0
newEuclidDiv zero b b≠0 .snd .snd = (0≤ℕ₃0<ℕ₃ b b≠0 , refl)
newEuclidDiv (suc a) b b≠0 = {!!}
  where
    IH : EuclidDiv a b b≠0
    IH = newEuclidDiv a b b≠0
    m' : ℕ
    m' = IH .fst
    r' : ℕ
    r' = (IH .snd) .fst
    r-mod' : 0 ≤ℕ₃ r' <ℕ₃ b
    r-mod' = ((IH .snd) .snd) .fst
    mult' : a ≡ (m' ∙ℕ b) +ℕ r'
    mult' = ((IH .snd) .snd) .snd

    {-
      Informal
      
      Exploring relation between r' and the suc version
        12 ÷ 3 ≡ 4 ∙ 3 + 0
        13 ÷ 3 ≡ 4 ∙ 3 + 1
        14 ÷ 3 ≡ 4 ∙ 3 + 2
        15 ÷ 3 ≡ 5 ∙ 3 + 0

      So generalizing, r is exactly suc r', unless r' ≡ b - 1.

      m is suc m' if r' ≡ b - 1, else it is m'.
    -}
````

2026-11-06 Wk 45 Fri - 01:53 +03:00

And we don't have a `b - 1`, so we had to also case split on `b`.

But we already know `b≠0`, so the zero case can be discharged.

````haskell
-- For any natural number a and positive natural number b,
-- we can obtain a quotient m and a reminder r.
newEuclidDiv : (a b : ℕ) → (b≠0 : b ≠ 0) → EuclidDiv a b b≠0
newEuclidDiv zero b b≠0 .fst = 0
newEuclidDiv zero b b≠0 .snd .fst = 0
newEuclidDiv zero b b≠0 .snd .snd = (0≤ℕ₃0<ℕ₃ b b≠0 , refl)
newEuclidDiv (suc a) zero b≠0 = ∅-rec (b≠0 refl)
newEuclidDiv (suc a) (suc b) sb≠0 = {!!}
  where
    IH : EuclidDiv a (suc b) sb≠0
    IH = newEuclidDiv a (suc b) sb≠0
    m' : ℕ
    m' = IH .fst
    r' : ℕ
    r' = (IH .snd) .fst
    r-mod' : 0 ≤ℕ₃ r' <ℕ₃ (suc b)
    r-mod' = ((IH .snd) .snd) .fst
    mult' : a ≡ (m' ∙ℕ (suc b)) +ℕ r'
    mult' = ((IH .snd) .snd) .snd

    {-
      Informal
      
      Exploring relation between r' and the suc version
        12 ÷ 3 ≡ 4 ∙ 3 + 0
        13 ÷ 3 ≡ 4 ∙ 3 + 1
        14 ÷ 3 ≡ 4 ∙ 3 + 2
        15 ÷ 3 ≡ 5 ∙ 3 + 0
	  
      So, generalizing: r = suc r' if r' ≠ b else r = 0
                        m = suc m' if r' ≡ b, else m = m'.
    -}
````

2026-11-06 Wk 45 Fri - 02:14 +03:00

````haskell
newEuclidDiv (suc a) (suc b) sb≠0 = {!!}
  where
    IH : EuclidDiv a (suc b) sb≠0
    IH = newEuclidDiv a (suc b) sb≠0
    m' : ℕ
    m' = IH .fst
    r' : ℕ
    r' = (IH .snd) .fst
    r-mod' : 0 ≤ℕ₃ r' <ℕ₃ (suc b)
    r-mod' = ((IH .snd) .snd) .fst
    mult' : a ≡ (m' ∙ℕ (suc b)) +ℕ r'
    mult' = ((IH .snd) .snd) .snd

    {-
      Informal
      
      Exploring relation between r' and the suc version
        12 ÷ 3 ≡ 4 ∙ 3 + 0
        13 ÷ 3 ≡ 4 ∙ 3 + 1
        14 ÷ 3 ≡ 4 ∙ 3 + 2
        15 ÷ 3 ≡ 5 ∙ 3 + 0

      So, generalizing: r = suc r' if r' ≠ b, else r = 0
                        m = suc m' if r' ≡ b, else m = m'.
    -}
    h0 : (Dec (r' ≡ b)) → EuclidDiv (suc a) (suc b) sb≠0
    h0 (yes r'≡b) .fst = suc m' -- m
    h0 (yes r'≡b) .snd .fst = 0 -- r
    h0 (yes r'≡b) .snd .snd .fst = 0≤ℕ₃0<ℕ₃-suc b
    h0 (yes r'≡b) .snd .snd .snd = p0
      where
        p0 : suc a ≡ suc (b +ℕ (m' ∙ℕ (suc b)) +ℕ 0)
        p0 = {!!}
    h0 (no r'≠b) .fst = m' -- m
    h0 (no r'≠b) .snd .fst = suc r' -- r
    h0 (no r'≠b) .snd .snd .fst = {!r-mod'!} -- Goal
    h0 (no r'≠b) .snd .snd .snd = {!!}
	
-- Goal: 0 ≤ℕ₃ suc r' <ℕ₃ suc b
-- Have: 0 ≤ℕ₃ r' <ℕ₃ suc b
````

--/ 2026-11-06 Wk 45 Fri - 02:32 +03:00

Also, better to unpack the prior euclid division this way:

````haskell
    h0 : EuclidDiv a (suc b) sb≠0 → EuclidDiv (suc a) (suc b) sb≠0
    h0 (m' , r' , r-mod' , mult') = {!!}
      where
        {-
          Informal
          
          Exploring relation between r' and the suc version
            12 ÷ 3 ≡ 4 ∙ 3 + 0
            13 ÷ 3 ≡ 4 ∙ 3 + 1
            14 ÷ 3 ≡ 4 ∙ 3 + 2
            15 ÷ 3 ≡ 5 ∙ 3 + 0

          So, generalizing: r = suc r' if r' ≠ b, else r = 0
                            m = suc m' if r' ≡ b, else m = m'.
        -}
        h0' : (Dec (r' ≡ b)) → EuclidDiv (suc a) (suc b) sb≠0
        h0' (yes r'≡b) .fst = suc m' -- m
        h0' (yes r'≡b) .snd .fst = 0 -- r
        h0' (yes r'≡b) .snd .snd .fst = 0≤ℕ₃0<ℕ₃-suc b
        h0' (yes r'≡b) .snd .snd .snd = p0
           where
             p0 : suc a ≡ suc (b +ℕ (m' ∙ℕ (suc b)) +ℕ 0)
             p0 = {!≤ℕ-dichotomy r' b!}
        h0' (no r'≠b) .fst = m' -- m
        h0' (no r'≠b) .snd .fst = suc r' -- r
        h0' (no r'≠b) .snd .snd .fst = {!r-mod'!} -- Goal
        h0' (no r'≠b) .snd .snd .snd = {!!}
````

--/

2026-11-06 Wk 45 Fri - 02:31 +03:00

Might be better to make the decision point a dichotomy on

I thought it would be better to change the decision point from `(Dec (r' ≡ b))` to `(r' ≤ℕ b) ex⊎ (b <ℕ r')`. Then for that goal we obtain by reference to `r-mod'` `0 ≤ℕ₃ r' <ℕ₃ suc b` and we will also have `(b <ℕ r')`.  but these conditions would lead to a contradiction.

2026-11-06 Wk 45 Fri - 05:03 +03:00

Also simplifying this:

````haskell
EuclidDiv : (a b : ℕ) → (b ≠ 0) → Type ℓ-zero
EuclidDiv a b b≠0 =
  Σ[ m ∈ ℕ ] Σ[ r ∈ ℕ ] ((0 ≤ℕ₃ r <ℕ₃ b) × (a ≡ (m ∙ℕ b) +ℕ r))
````

It was stated like this in the textbook, but `0 ≤` is just redundant.

2026-11-06 Wk 45 Fri - 06:31 +03:00

We're able to do it with the  `(Dec (r' ≡ b))` decision point! Thanks to this:

````haskell
 h0' (no r'≠b) .snd .snd .fst =
   <ℕ-sa≠b≃suc-l r' (suc b) r'<sb .map (ap-inj-≠ suc suc-inj r'≠b)
````

This way so long as there will be a positive shift left, we can keep doing suc on the left of `<ℕ`. So this is a way to state that as long as we know that `r'≠b`, we're still incrementing through the modulo, and the next one is not the last (which we handle with the decision case `r'≡b`) .

2026-11-06 Wk 45 Fri - 07:21 +03:00

Done!

This is how I've done it in RocQ before:

https://github.com/LanHikari22/lan-exp-scripts/blob/e4918ead7e5d18e5b54af4c1b78ca09b0699a60b/files/2026/moved_out/003-analysis-I-terece-tao/analysis_coq/Nat.v#L2216

Now with `EuclidDiv` we can do like we did there and define divisibility for the naturals!
