---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/005 Errata 003 Mikan Problem Attempt Entry ≤ℕ-inequal-+ℕ-l-≃](005%20Errata%20003%20Mikan%20Problem%20Attempt%20Entry%20%E2%89%A4%E2%84%95-inequal-+%E2%84%95-l-%E2%89%83.md)

Spawned in: [^spawn-entry-470def](005%20Errata%20003%20Mikan%20Problem%20Attempt%20Entry%20%E2%89%A4%E2%84%95-inequal-+%E2%84%95-l-%E2%89%83.md#spawn-entry-470def)

# What?

This entry is based on **false premises**, as indicated by the counterexample to the theorem in the end, so we are removing this from the work.

The explanation given below only concerns `to`, which does have a solution, but it should be corrected somewhere else. It will be left as is here.

The fix is to weaken this theorem, solving only `≤ℕ-inequal-+ℕ-l` and not `≤ℕ-inequal-+ℕ-l-≃`.

# Explanation

## to - Explanation on witness discovery strategy and path composition arrow convention

We're going to explain how we solved the `to` part of this problem:

````haskell
≤ℕ-inequal-+ℕ-l-≃ :
  (a b c d : ℕ)
  → (a ≤ℕ b)
  → (c ≤ℕ d)
  ≃ ((a +ℕ c) ≤ℕ (b +ℕ d))
≤ℕ-inequal-+ℕ-l a b c d a≤b =
  propExt (isProp-≤ℕ _ _) (isProp-≤ℕ _ _) (to a b c d a≤b) (inv a b c d a≤b)
  where
    to : (a b c d : ℕ) → (a ≤ℕ b) → (c ≤ℕ d) → ((a +ℕ c) ≤ℕ (b +ℕ d))
    to a b c d a≤b c≤d .fst = 99
      where
        witness : (w : ℕ) → b +ℕ d ≡ a +ℕ c +ℕ w
        witness w = {!!}
        
    to a b c d a≤b c≤d .snd = {!!} -- Goal

-- Goal: b +ℕ d ≡ a +ℕ c +ℕ 99

    inv : (a b c d : ℕ) → (a ≤ℕ b) → ((a +ℕ c) ≤ℕ (b +ℕ d)) → (c ≤ℕ d) 
    inv a b c d a≤b a+c≤b+d = {!!}
````

Here we can temporarily use a bogus value, like `99`, to see the shape of the condition we must satisfy in `to a b c d a≤b c≤d .snd`. I'll comment out that witness proof, and it will be used below in `.snd` once it is put in a clearly corresponding way, then that `w` is the value that should go in `.fst`. In this case we can't make it directly correspond to anything, so it hints to us that we should also unpack `a≤b` and `c≤d`.The explanation given below only concerns `to`, which does have a solution, but it should be corrected somewhere else. It will be left as is here.

We unpack `a≤b` to `(v-a≤b , p-a≤b)`, the value that when added to a gives us b, and the proof that this is the case. We also unpack `c≤d` similarly.

Then with some manipulation, we finally correspond the witness `w`:

````haskell
        witness : (w : ℕ) → b +ℕ d ≡ a +ℕ c +ℕ w
        witness w =
          b +ℕ d
            ≡⟨ {!!} ⟩ -- ↓
          a +ℕ v-a≤b +ℕ d
            ≡⟨ {!!} ⟩ -- ↓
          a +ℕ v-a≤b +ℕ (c +ℕ v-c≤d)
            ≡⟨ {!!} ⟩ -- ↓
          a +ℕ v-a≤b +ℕ (v-c≤d +ℕ c)
            ≡⟨ {!!} ⟩ -- ↓
          a +ℕ v-a≤b +ℕ v-c≤d +ℕ c
            ≡⟨ {!!} ⟩ -- ↓
          a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
            ≡⟨ {- w corresponds -} {!!} ⟩ -- ↕
          a +ℕ w +ℕ c
            ≡⟨ {!!} ⟩ -- ↑
          a +ℕ (w +ℕ c)
            ≡⟨ {!!} ⟩ -- ↑
          a +ℕ (c +ℕ w)
            ≡⟨ {!!} ⟩ -- ↑
          a +ℕ c +ℕ w
            ∎
````

Here we can see that we can replace `w` with `(v-a≤b +ℕ v-c≤d)` and everything else would be the same, so it's directly corresponding. We leave a comment that `w` corresponds to indicate the strategy, as we will leave this commented out later.

````haskell
          a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
            ≡⟨ {- w corresponds -} {!!} ⟩ -- ↕
          a +ℕ w +ℕ c
````

By the way, I put arrows. The explanation given below only concerns `to`, which does have a solution, but it should be corrected somewhere else. It will be left as is here.

````
          b +ℕ d
            ≡⟨ {!!} ⟩ -- ↓
          a +ℕ v-a≤b +ℕ d
````

means that we started with `b +ℕ d`, then I constructed a new term `a +ℕ v-a≤b +ℕ d` from it for my goal.

Similarly,

````
          a +ℕ (c +ℕ w)
            ≡⟨ {- w corresponds -} {!!} ⟩ -- ↕
          a +ℕ c +ℕ w
            ∎
````

I started with `a +ℕ c +ℕ w`, and then made a new term `a +ℕ (c +ℕ w)` to reach my goal. So the arrow implies the direction of constructing new terms, with the ends of the path composition chain being supplied to us by the goal.

````haskell
          a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
            ≡⟨ {!!} ⟩ -- ↕
          a +ℕ w +ℕ c
````

Here we use `↕` to indicate that it we're neither building from above nor below, but meeting in the middle, so all that's left is to fill in a path.

I guess if someone is used to reading double arrow as the AND of both directions it might sound weird, like we're building both from above and from below. But since this doesn't make sense here, this interpretation of it is better: We're filling in the middle path, and that's it, rather than using the path as a means to construct a new term.

Okay continuing with the witness proof, I will comment it out in the code to indicate we have reached to our choice of `.fst` by witness, but I want to put the full solution in, so we don't have to trust me that there really is such a path chain, and we can see it, even before looking at `.snd`.  This is also because this is the order I am solving it in.

Here is our full witness proof, up until `w` corresponds and we leave that part alone.

````haskell
    to : (a b c d : ℕ) → (a ≤ℕ b) → (c ≤ℕ d) → ((a +ℕ c) ≤ℕ (b +ℕ d))
    to a b c d (v-a≤b , p-a≤b) (v-c≤d , p-c≤d) .fst = 99
      where
        witness : (w : ℕ) → b +ℕ d ≡ a +ℕ c +ℕ w
        witness w =
          b +ℕ d
            ≡⟨ ap (_+ℕ d) p-a≤b ⟩ -- ↓
          a +ℕ v-a≤b +ℕ d
            ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) p-c≤d ⟩ -- ↓
          a +ℕ v-a≤b +ℕ (c +ℕ v-c≤d)
            ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) (+ℕ-comm c v-c≤d) ⟩ -- ↓
          a +ℕ v-a≤b +ℕ (v-c≤d +ℕ c)
            ≡⟨ +ℕ-assoc (a +ℕ v-a≤b) v-c≤d c ⟩ -- ↓
          a +ℕ v-a≤b +ℕ v-c≤d +ℕ c
            ≡⟨ ap (_+ℕ c) (sym (+ℕ-assoc a v-a≤b v-c≤d)) ⟩ -- ↓
          a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
            ≡⟨ {- w corresponds -} {!!} ⟩ -- ↕
          a +ℕ w +ℕ c
            ≡⟨ sym (+ℕ-assoc a w c) ⟩ -- ↑
          a +ℕ (w +ℕ c)
            ≡⟨ ap (a +ℕ_) (+ℕ-comm w c) ⟩ -- ↑
          a +ℕ (c +ℕ w)
            ≡⟨ +ℕ-assoc a c w ⟩ -- ↑
          a +ℕ c +ℕ w
            ∎
````

Now we fill in the corresponding term for the witness and comment out the solution:

````haskell
    to : (a b c d : ℕ) → (a ≤ℕ b) → (c ≤ℕ d) → ((a +ℕ c) ≤ℕ (b +ℕ d))
    to a b c d (v-a≤b , p-a≤b) (v-c≤d , p-c≤d) .fst = v-a≤b +ℕ v-c≤d
      -- where
      --   witness : (w : ℕ) → b +ℕ d ≡ a +ℕ c +ℕ w
      --   witness w =
      --     b +ℕ d
      --       ≡⟨ ap (_+ℕ d) p-a≤b ⟩ -- ↓
      --     a +ℕ v-a≤b +ℕ d
      --       ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) p-c≤d ⟩ -- ↓
      --     a +ℕ v-a≤b +ℕ (c +ℕ v-c≤d)
      --       ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) (+ℕ-comm c v-c≤d) ⟩ -- ↓
      --     a +ℕ v-a≤b +ℕ (v-c≤d +ℕ c)
      --       ≡⟨ +ℕ-assoc (a +ℕ v-a≤b) v-c≤d c ⟩ -- ↓
      --     a +ℕ v-a≤b +ℕ v-c≤d +ℕ c
      --       ≡⟨ ap (_+ℕ c) (sym (+ℕ-assoc a v-a≤b v-c≤d)) ⟩ -- ↓
      --     a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
      --       ≡⟨ {- w corresponds -} ? ⟩ -- ↕
      --     a +ℕ w +ℕ c
      --       ≡⟨ sym (+ℕ-assoc a w c) ⟩ -- ↑
      --     a +ℕ (w +ℕ c)
      --       ≡⟨ ap (a +ℕ_) (+ℕ-comm w c) ⟩ -- ↑
      --     a +ℕ (c +ℕ w)
      --       ≡⟨ +ℕ-assoc a c w ⟩ -- ↑
      --     a +ℕ c +ℕ w
      --       ∎

````

I replaced `{!!}` with `?` for the path in the corresponding comment hole. This is mostly because I grep for `{!!}` in the files.

````haskell
    to a b c d a≤b c≤d .snd = {!!} -- Goal
	
-- Goal: b +ℕ d ≡ a +ℕ c +ℕ (a≤b .fst +ℕ c≤d .fst)
````

Now our goal for the second component largerly mirrors the first, so we can copy it in, and substituting `w` for the new term we have.

````haskell
    to a b c d a≤b c≤d .snd =The explanation given below only concerns `to`, which does have a solution, but it should be corrected somewhere else. It will be left as is here.
      b +ℕ d
        ≡⟨ {!!} ⟩
      a +ℕ c +ℕ (a≤b .fst +ℕ c≤d .fst)
        ∎
````

1. Substitute all `w` in the prior proof with its term.
1. unpack `a≤b`  and `c≤d` and replace `a≤b .fst` and `c≤d .fst` to `v-a≤b` and `v-c≤d` respectively.
1. Finally the hole saying corresponding; it just is refl.
   ->

````haskell
    to a b c d (v-a≤b , p-a≤b) (v-c≤d , p-c≤d) .snd =
      b +ℕ d
        ≡⟨ ap (_+ℕ d) p-a≤b ⟩ -- ↓
      a +ℕ v-a≤b +ℕ d
        ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) p-c≤d ⟩ -- ↓
      a +ℕ v-a≤b +ℕ (c +ℕ v-c≤d)
        ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) (+ℕ-comm c v-c≤d) ⟩ -- ↓
      a +ℕ v-a≤b +ℕ (v-c≤d +ℕ c)
        ≡⟨ +ℕ-assoc (a +ℕ v-a≤b) v-c≤d c ⟩ -- ↓
      a +ℕ v-a≤b +ℕ v-c≤d +ℕ c
        ≡⟨ ap (_+ℕ c) (sym (+ℕ-assoc a v-a≤b v-c≤d)) ⟩ -- ↓
      a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
        ≡⟨ {- w corresponds -} refl ⟩ -- ↕
      a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
        ≡⟨ sym (+ℕ-assoc a (v-a≤b +ℕ v-c≤d) c) ⟩ -- ↑
      a +ℕ ((v-a≤b +ℕ v-c≤d) +ℕ c)
        ≡⟨ ap (a +ℕ_) (+ℕ-comm (v-a≤b +ℕ v-c≤d) c) ⟩ -- ↑
      a +ℕ (c +ℕ (v-a≤b +ℕ v-c≤d))
        ≡⟨ +ℕ-assoc a c (v-a≤b +ℕ v-c≤d) ⟩ -- ↑
      a +ℕ c +ℕ (v-a≤b +ℕ v-c≤d)
        ∎
````

And we've solved `to`!

We can leave `≡⟨ {- w corresponds -} refl ⟩ -- ↕` to indicate that it is following from the commented out proof above.

# Journal

2026-11-04 Wk 45 Wed - 04:21 +03:00
Dec-≤ℕ
Through [002 Weekly Mikan Problem Attempts 26 Wk 45](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md),

2026-11-04 Wk 45 Wed - 05:04 +03:00

I'm indicating in the proof that there's problem attempt entry notes here, so that I wouldn't have to search every problem for notes if it has none. This should indicate also to a reader they can look for it if they want, otherwise they might not know it's a thing, or if they do, they might not remember to search it for everything. I didn't include them before because it's sort of a deterministic query, just take the name of any entry, search it in the notes, and see if it exists. But it should no effort to just add a single comment above the problem, which later I might also for convenience add a link.

These notes allow incremental clarifications to be logged. So if anyone has questions or finds parts of the solution confusing that I am unaware of, then I can log this here and clarify on strategy, conventions, etc. Feedback may also lead to changing the solution itself, and then we also have snapshots in `note-files` for that reason too.

Anyway, I do not always indicate in the code to check the corresponding problem attempt entry. This is because, if it is *just* process notes, then the work should stand on its own. But because we have an explanation section above, not just journal notes, it is part of the mathematical work being produced, and thus as a work it is referenced.

Similarly with `note-files`, I do not indicate I have dumps of that problem. Because I *should* be able to give a full account without showing notes.

The explanation is mathematical exposition. The process notes are just a space where we can record the resources and thoughts towards building it. Mathematicians can care about exposition and solution without wanting to see the notes (the journal notes here, as well as the `note-files` partial solution snapshots). For me as a writer, the process note helps in bulding the solution and exposition. And I guess my explanation here can serve as a sort of second-order exposition, as I explore the *process* of writing expositions, and may then take notes as I do so, and so on. Luckily, we're thinking about this in the notes, and the work stands on its own. The process notes can afford a partiality. I am not currently interested in writing an exposition about expositions, but this is perhaps part of the picture.

So for those interested in the process notes of the mathematical work, they can grep its name in the notes here or in `note-files`. But if the notes come alongside exposition, we have to link the work together.

2026-11-04 Wk 45 Wed - 05:16 +03:00

I'd like to not leave commented out code since it can diverge with refactors, but it is commented out because its presence indicates the strategy and because it has an unresolved hole.

2026-11-04 Wk 45 Wed - 06:04 +03:00

````haskell
    inv : (a b c d : ℕ) → (a ≤ℕ b) → ((a +ℕ c) ≤ℕ (b +ℕ d)) → (c ≤ℕ d) 
    inv a b c d (v-a≤b , p-a≤b) (vₛ-a+c≤b+d , pₛ-a+c≤b+d) .fst = 999
      where
        witness : (w : ℕ) → d ≡ c +ℕ w
        witness w =Dec-≤ℕ
          d
            ≡⟨ {!!} ⟩
          c +ℕ w
            ∎
    inv a b c d a≤b a+c≤b+d .snd = {!!}
````

We can refer to `(vₛ-a+c≤b+d , pₛ-a+c≤b+d)` as `vs` and `ps` respectively, where `s` is for sum, since the expression is a bit long.

`v-a≤b` we can refer to as `v-a-b` or `v a less equal b`, etc, since it is fairly short.

We can't resolve this on its own like this.  To introduce `vₛ-a+c≤b+d` we need also `b` so we can decompose `(b + d)` into `a +ℕ c +ℕ vₛ-a+c≤b+d`.

We can try with `b` added to both sides:

````haskell
        witness₁ : (w : ℕ) → b +ℕ d ≡ b +ℕ (c +ℕ w)
        witness₁ w =
          b +ℕ d
            ≡⟨ {!!} ⟩
          b +ℕ (c +ℕ w)
            ∎
        witness₀ : (w : ℕ) → d ≡ c +ℕ w
        witness₀ w = +ℕ-cancel-l-≃ b d (c +ℕ w) .map (witness₁ w)
````

2026-11-04 Wk 45 Wed - 06:30 +03:00

````haskell
    inv : (a b c d : ℕ) → (a ≤ℕ b) → ((a +ℕ c) ≤ℕ (b +ℕ d)) → (c ≤ℕ d) 
    inv a b c d (v-a≤b , p-a≤b) (vₛ-a+c≤b+d , pₛ-a+c≤b+d) .fst = 999
      where
        witness₁ : (w : ℕ) → b +ℕ d ≡ b +ℕ (c +ℕ w)
        witness₁ w =
          b +ℕ d
            ≡⟨ pₛ-a+c≤b+d ⟩ -- ↓
          a +ℕ c +ℕ vₛ-a+c≤b+d
            ≡⟨ {!!} ⟩
          (a +ℕ v-a≤b) +ℕ (c +ℕ w)
            ≡⟨ ap (_+ℕ (c +ℕ w)) (sym p-a≤b) ⟩ -- ↑
          b +ℕ (c +ℕ w)
            ∎
        witness₀ : (w : ℕ) → d ≡ c +ℕ w
        witness₀ w = +ℕ-cancel-l-≃ b d (c +ℕ w) .map (witness₁ w)

    inv a b c d a≤b a+c≤b+d .snd = {!!}
````

This seems to only get us close to `vₛ-a+c≤b+d ≡ v-a≤b +ℕ w`.

But this is the natural numbers so we can't substract `v-a≤b` from both sides!

So let's try induction. This might take some attempts to see what inducti0on works best. See `/home/lan/src/cloned/cb/lan22h-experiments/note-files/proj/c06dcc-mikan-problem-logs/partial-dumps/terrance-tao/≤ℕ-inequal-+ℕ-l-≃.agda`.

2026-11-04 Wk 45 Wed - 07:05 +03:00

Was kinda surprised I wrote `≤ℕ-≤zero≃≡zero`  and turns out I already made their theorem with this exact name. I do try to follow some patterns. For example, the theorem primarily concerns `≤ℕ` so it starts with `≤ℕ-`. It is inferring something about a number less or equal to zero, so I write `≤zero`. I have to decide whether to shorten that zero to 0 but I keep it as `zero` like it would show up by agda, and `zero` is the constructor, while `0` is aliased to it in this case. I do want a theorem where to be less or equal to zero is to be equal to it, so this is an equivalence, and the rest follows: `≃≡zero`.

2026-11-04 Wk 45 Wed - 07:35 +03:00

We can Decreasing to the right of `<ℕ`  by weakening it to `≤ℕ`. Example: `0 <ℕ 1` is equivalent to `0 ≤ℕ 0`.

Also because `<ℕ` is stronger than `≤ℕ`, everything true of `<ℕ` is true of `≤ℕ` but the converse is not true. We can weaken for free, but not strengthen for free, we need to prove the extra condition to strengthen.

The textbook only asked us to prove this for the stronger condition, but we're proving it for the weaker one first.

2026-11-04 Wk 45 Wed - 08:27 +03:00

Since we know that `vₛ-a+c≤b+d ≡ v-a≤b +ℕ w`, we can make a `Dec-≤ℕ` argument. Either `v-a≤b ≤ℕ vₛ-a+c≤b+d` or  `vₛ-a+c≤b+d <ℕ v-a≤b`. Well better call it `≤ℕ-dichotomy`, so that we can express directly the `<ℕ` instead of negating the prior case.

2026-11-04 Wk 45 Wed - 09:50 +03:00

````haskell
    inv : (a b c d : ℕ) → (a ≤ℕ b) → ((a +ℕ c) ≤ℕ (b +ℕ d)) → (c ≤ℕ d) 
    inv a b c d (v-a≤b , p-a≤b) (vₛ-a+c≤b+d , pₛ-a+c≤b+d) = {!!}
      where
        h0 :
            ((v-a≤b ≤ℕ vₛ-a+c≤b+d) ex⊎ (vₛ-a+c≤b+d <ℕ v-a≤b))
          → (c ≤ℕ d)
        h0 (newEx⊎ (inl v≤vₛ) _) = {!!}
        h0 (newEx⊎ (inr ((v-vₛ≤v , p-vₛ≤v) , vₛ≠v)) _) = {!!}
          -- where
          --   p0 =
          --     b +ℕ d ≡ a +ℕ c +ℕ vₛ-a+c≤b+d
          --     (a +ℕ v-a≤b) +ℕ d ≡ a +ℕ c +ℕ vₛ-a+c≤b+d
          --     a +ℕ v-a≤b +ℕ d ≡ a +ℕ c +ℕ vₛ-a+c≤b+d
          --     a +ℕ (vₛ-a+c≤b+d +ℕ v-vₛ≤v) +ℕ d ≡ a +ℕ c +ℕ vₛ-a+c≤b+d
          --     a +ℕ ((vₛ-a+c≤b+d +ℕ v-vₛ≤v) +ℕ d) ≡ a +ℕ c +ℕ vₛ-a+c≤b+d
          --     a +ℕ ((vₛ-a+c≤b+d +ℕ v-vₛ≤v) +ℕ d) ≡ a +ℕ (c +ℕ vₛ-a+c≤b+d)
          --     vₛ-a+c≤b+d +ℕ v-vₛ≤v +ℕ d ≡ c +ℕ vₛ-a+c≤b+d
          --     vₛ-a+c≤b+d +ℕ v-vₛ≤v +ℕ d ≡ vₛ-a+c≤b+d +ℕ c
          --     vₛ-a+c≤b+d +ℕ (v-vₛ≤v +ℕ d) ≡ vₛ-a+c≤b+d +ℕ c
          --     v-vₛ≤v +ℕ d ≡ c
````

So effectively we can simplify this to a `d ≤ℕ c`. But we need a contradiction, and not sure there's a way to get it here. So it doesn't seem the dichotomy argument will work.

2026-11-04 Wk 45 Wed - 10:14 +03:00

Another thing to try: Solve an alternative, stronger version, t

hen weaken it. We already solved this theorem for the case `a ≡ b` prior (`<ℕ-+ℕ-r-≃`).

````haskell
    -- stronger version
    inv' : (a b c d : ℕ) → (a <ℕ b) → ((a +ℕ c) <ℕ (b +ℕ d)) → (c <ℕ d) 
    inv' a b c d a<b a+c<b+d = {!!}

    inv : (a b c d : ℕ) → (a ≤ℕ b) → ((a +ℕ c) ≤ℕ (b +ℕ d)) → (c ≤ℕ d) 
    inv a b c d (v-a≤b , p-a≤b) (vₛ-a+c≤b+d , pₛ-a+c≤b+d) = {!!}
````

We can try induciton with the stronger one. Though better not to case split on `d` because since we'll have to find a contradiction in the assumptions for a `... < 0`.

2026-11-04 Wk 45 Wed - 10:34 +03:00

````haskell
    inv' : (a b c d : ℕ) → (a <ℕ b) → ((a +ℕ c) <ℕ (b +ℕ d)) → (c <ℕ d) 
````

Actually this is false. Here is a counterexample:

Let `c ≡ 0` , `d ≡ 0`, then we are asserting :

````
  ( (a <ℕ b) → ((a +ℕ c) <ℕ (b +ℕ d)) → (c <ℕ d) )
↔ ( (a <ℕ b) → ((a +ℕ 0) <ℕ (b +ℕ d)) → (c <ℕ d) )
↔ ( (a <ℕ b) → ((a +ℕ 0) <ℕ (b +ℕ d)) → (0 <ℕ d) )
↔ ( (a <ℕ b) → ((a +ℕ 0) <ℕ (b +ℕ 0)) → (0 <ℕ d) )
↔ ( (a <ℕ b) → ((a +ℕ 0) <ℕ (b +ℕ 0)) → (0 <ℕ 0) )
↔ ( (a <ℕ b) → (a <ℕ (b +ℕ 0)) → (0 <ℕ 0) )
↔ ( (a <ℕ b) → (a <ℕ b) → (0 <ℕ 0) )
````

But this can't be. The strong version is false. So that's out too.

Also renaming note and theorem.`≤ℕ-inequal-+ℕ-l` ->  `≤ℕ-inequal-+ℕ-l-≃`. We were trying to solve an equivalence.

2026-11-04 Wk 45 Wed - 11:11 +03:00

There is in fact a counterexample for the weak version too.

Let `a ≡ 0` , `d ≡ 0`, then we are asserting :

````
  ( (a ≤ℕ b) → ((a +ℕ c) ≤ℕ (b +ℕ d)) → (c ≤ℕ d) )
↔ ( (0 ≤ℕ b) → ((a +ℕ c) ≤ℕ (b +ℕ d)) → (c ≤ℕ d) )
↔ ( (0 ≤ℕ b) → ((0 +ℕ c) ≤ℕ (b +ℕ d)) → (c ≤ℕ d) )
↔ ( (0 ≤ℕ b) → ((0 +ℕ c) ≤ℕ (b +ℕ 0)) → (c ≤ℕ d) )
↔ ( (0 ≤ℕ b) → ((0 +ℕ c) ≤ℕ (b +ℕ 0)) → (c ≤ℕ 0) )
↔ ( (0 ≤ℕ b) → (c ≤ℕ (b +ℕ 0)) → (c ≤ℕ 0) )
↔ ( (0 ≤ℕ b) → (c ≤ℕ b) → (c ≤ℕ 0) )
↔ ( (c ≤ℕ b) → (c ≤ℕ 0) )
````

1 is less or equal than 1, but that won't imply 1 = 0.

The issue is we are giving the call site free control over c *and* d and yet we can set d to 0, thus *requiring* c to be 0!
