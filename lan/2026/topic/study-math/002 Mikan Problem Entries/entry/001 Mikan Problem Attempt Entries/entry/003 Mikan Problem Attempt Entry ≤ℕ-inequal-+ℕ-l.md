---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned in: [^spawn-entry-330cc7](../001%20Mikan%20Problem%20Attempt%20Entries.md#spawn-entry-330cc7)

# Explanation

## Explanation on witness discovery strategy and path composition arrow convention

````haskell
≤ℕ-inequal-+ℕ-l :
  (a b c d : ℕ)
  → (a ≤ℕ b)
  → (c ≤ℕ d)
  → ((a +ℕ c) ≤ℕ (b +ℕ d))
≤ℕ-inequal-+ℕ-l a b c d a≤b c≤d .fst = 99
≤ℕ-inequal-+ℕ-l a b c d a≤b c≤d .snd = {!!} -- Goal

-- Goal: b +ℕ d ≡ a +ℕ c +ℕ 99
````

Here we can temporarily use a bogus value, like `99`, to see the shape of the condition we must satisfy in the `snd` case. I'll comment out that witness proof, and it will be used below in `.snd` once it is put in a clearly corresponding way, then that `w` is the value that should go in `.fst`. In this case we can't make it directly correspond to anything, so it hints to us that we should also unpack `a≤b` and `c≤d`.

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
            ≡⟨ {- w corresponds -} {!!} ⟩ -- ↕c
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
            ≡⟨ {- w corresponds -} {!!} ⟩ -- ↕c
          a +ℕ w +ℕ c
````

By the way, I put arrows.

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
            ≡⟨ {!!} ⟩ -- ↕c
          a +ℕ w +ℕ c
````

Here we use `↕c` to indicate that it we're neither building from above nor below, but meeting in the middle, so all that's left is to fill in a path.

(aside)
I guess if someone is used to reading double arrow as the AND of both directions it might sound weird, like we're building both from above and from below. But since this doesn't make sense here, this interpretation of it is better: We're filling in the middle path, and that's it, rather than using the path as a means to construct a new term.
(/aside)

Okay continuing with the witness proof, I will comment it out in the code to indicate we have reached to our choice of `.fst` by witness, but I want to put the full solution in, so we don't have to trust me that there really is such a path chain, and we can see it, even before looking at `.snd`.  This is also because this is the order I am solving it in.

Here is our full witness proof, up until `w` corresponds and we leave that part alone.

````haskell
≤ℕ-inequal-+ℕ-l :
  (a b c d : ℕ)
  → (a ≤ℕ b)
  → (c ≤ℕ d)
  → ((a +ℕ c) ≤ℕ (b +ℕ d))
≤ℕ-inequal-+ℕ-l a b c d (v-a≤b , p-a≤b) (v-c≤d , p-c≤d) .fst = 99
   where
     witness : (w : ℕ) → b +ℕ d ≡ a +ℕ c +ℕ w
     witness w =
       b +ℕ d
         ≡⟨ ap (_+ℕ d) p-a≤b ⟩ -- ↓c
       a +ℕ v-a≤b +ℕ d
         ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) p-c≤d ⟩ -- ↓c
       a +ℕ v-a≤b +ℕ (c +ℕ v-c≤d)
         ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) (+ℕ-comm c v-c≤d) ⟩ -- ↓c
       a +ℕ v-a≤b +ℕ (v-c≤d +ℕ c)
         ≡⟨ +ℕ-assoc (a +ℕ v-a≤b) v-c≤d c ⟩ -- ↓c
       a +ℕ v-a≤b +ℕ v-c≤d +ℕ c
         ≡⟨ ap (_+ℕ c) (sym (+ℕ-assoc a v-a≤b v-c≤d)) ⟩ -- ↓c
       a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
         ≡⟨ {- w corresponds -} {!!} ⟩ -- ↕c
       a +ℕ w +ℕ c
         ≡⟨ sym (+ℕ-assoc a w c) ⟩ -- ↑c
       a +ℕ (w +ℕ c)
         ≡⟨ ap (a +ℕ_) (+ℕ-comm w c) ⟩ -- ↑c
       a +ℕ (c +ℕ w)
         ≡⟨ +ℕ-assoc a c w ⟩ -- ↑c
       a +ℕ c +ℕ w
         ∎
≤ℕ-inequal-+ℕ-l a b c d a≤b c≤d .snd = {!!}
````

Now we fill in the corresponding term for the witness and comment out the solution:

````haskell
≤ℕ-inequal-+ℕ-l :
  (a b c d : ℕ)
  → (a ≤ℕ b)
  → (c ≤ℕ d)
  → ((a +ℕ c) ≤ℕ (b +ℕ d))
≤ℕ-inequal-+ℕ-l a b c d (v-a≤b , p-a≤b) (v-c≤d , p-c≤d) .fst = (v-a≤b +ℕ v-c≤d)
  -- where
  --   witness : (w : ℕ) → b +ℕ d ≡ a +ℕ c +ℕ w
  --   witness w =
  --     b +ℕ d
  --       ≡⟨ ap (_+ℕ d) p-a≤b ⟩ -- ↓c
  --     a +ℕ v-a≤b +ℕ d
  --       ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) p-c≤d ⟩ -- ↓c
  --     a +ℕ v-a≤b +ℕ (c +ℕ v-c≤d)
  --       ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) (+ℕ-comm c v-c≤d) ⟩ -- ↓c
  --     a +ℕ v-a≤b +ℕ (v-c≤d +ℕ c)
  --       ≡⟨ +ℕ-assoc (a +ℕ v-a≤b) v-c≤d c ⟩ -- ↓c
  --     a +ℕ v-a≤b +ℕ v-c≤d +ℕ c
  --       ≡⟨ ap (_+ℕ c) (sym (+ℕ-assoc a v-a≤b v-c≤d)) ⟩ -- ↓c
  --     a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
  --       ≡⟨ {- w corresponds -} ? ⟩ -- ↕c
  --     a +ℕ w +ℕ c
  --       ≡⟨ sym (+ℕ-assoc a w c) ⟩ -- ↑c
  --     a +ℕ (w +ℕ c)
  --       ≡⟨ ap (a +ℕ_) (+ℕ-comm w c) ⟩ -- ↑c
  --     a +ℕ (c +ℕ w)
  --       ≡⟨ +ℕ-assoc a c w ⟩ -- ↑c
  --     a +ℕ c +ℕ w
  --       ∎
≤ℕ-inequal-+ℕ-l a b c d a≤b c≤d .snd = {!!}
````

I replaced `{!!}` with `?` for the path in the corresponding comment hole. This is mostly because I grep for `{!!}` in the files.

````haskell
≤ℕ-inequal-+ℕ-l a b c d (v-a≤b , p-a≤b) (v-c≤d , p-c≤d) .snd = {!!} -- Goal

-- Goal: b +ℕ d ≡ a +ℕ c +ℕ (v-a≤b +ℕ v-c≤d)
````

Now our goal for the second component largely mirrors the first, so we can copy it in, and substituting `w` for the new term we have.

````haskell
≤ℕ-inequal-+ℕ-l a b c d (v-a≤b , p-a≤b) (v-c≤d , p-c≤d) .snd =
  b +ℕ d
    ≡⟨ {!!} ⟩
  a +ℕ c +ℕ (v-a≤b +ℕ v-c≤d)
    ∎
````

1. Substitute all `w` in the prior proof with its term.
1. For the hole after the `w corresponds` comment; it just is refl.

->

````haskell
≤ℕ-inequal-+ℕ-l a b c d (v-a≤b , p-a≤b) (v-c≤d , p-c≤d) .snd =
    b +ℕ d
      ≡⟨ ap (_+ℕ d) p-a≤b ⟩ -- ↓c
    a +ℕ v-a≤b +ℕ d
      ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) p-c≤d ⟩ -- ↓c
    a +ℕ v-a≤b +ℕ (c +ℕ v-c≤d)
      ≡⟨ ap ((a +ℕ v-a≤b) +ℕ_) (+ℕ-comm c v-c≤d) ⟩ -- ↓c
    a +ℕ v-a≤b +ℕ (v-c≤d +ℕ c)
      ≡⟨ +ℕ-assoc (a +ℕ v-a≤b) v-c≤d c ⟩ -- ↓c
    a +ℕ v-a≤b +ℕ v-c≤d +ℕ c
      ≡⟨ ap (_+ℕ c) (sym (+ℕ-assoc a v-a≤b v-c≤d)) ⟩ -- ↓c
    a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
      ≡⟨ {- w corresponds -} refl ⟩ -- ↕c
    a +ℕ (v-a≤b +ℕ v-c≤d) +ℕ c
      ≡⟨ sym (+ℕ-assoc a (v-a≤b +ℕ v-c≤d) c) ⟩ -- ↑c
    a +ℕ ((v-a≤b +ℕ v-c≤d) +ℕ c)
      ≡⟨ ap (a +ℕ_) (+ℕ-comm (v-a≤b +ℕ v-c≤d) c) ⟩ -- ↑c
    a +ℕ (c +ℕ (v-a≤b +ℕ v-c≤d))
      ≡⟨ +ℕ-assoc a c (v-a≤b +ℕ v-c≤d) ⟩ -- ↑c
    a +ℕ c +ℕ (v-a≤b +ℕ v-c≤d)
      ∎
````

And we've solved `to`!

We can leave `≡⟨ {- w corresponds -} refl ⟩ -- ↕c` to indicate that it is following from the commented out proof above.

Update on the construction arrow comments: [015 Direction of construction comments entry 26 wk 45 - Versions](../../../../001%20Cubical%20Analysis%20I/entry/000%20Cubical%20Analysis%20I/entry/015%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20Versions.md)

# Journal

2026-11-04 Wk 45 Wed - 04:21 +03:00

Through [002 Weekly Mikan Problem Attempts 26 Wk 45](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md),

2026-11-04 Wk 45 Wed - 05:04 +03:00

I'm indicating in the proof that there's problem attempt entry notes here, so that I wouldn't have to search every problem for notes if it has none. This should indicate also to a reader they can look for it if they want, otherwise they might not know it's a thing, or if they do, they might not remember to search it for everything. I didn't include them before because it's sort of a deterministic query, just take the name of any entry, search it in the notes, and see if it exists. But it should no effort to just add a single comment above the problem, which later I might also for convenience add a link.

These notes allow incremental clarifications to be logged. So if anyone has questions or finds parts of the solution confusing that I am unaware of, then I can log this here and clarify on strategy, conventions, etc. Feedback may also lead to changing the solution itself, and then we also have snapshots in `note-files` for that reason too.

Anyway, I do not always indicate in the code to check the corresponding problem attempt entry. This is because, if it is *just* process notes, then the work should stand on its own. But because we have an explanation section above, not just journal notes, it is part of the mathematical work being produced, and thus as a work it is referenced.

Similarly with `note-files`, I do not indicate I have dumps of that problem. Because I *should* be able to give a full account without showing notes.

The explanation is mathematical exposition. The process notes are just a space where we can record the resources and thoughts towards building it. Mathematicians can care about exposition and solution without wanting to see the notes (the journal notes here, as well as the `note-files` partial solution snapshots). For me as a writer, the process note helps in bulding the solution and exposition. And I guess my explanation here can serve as a sort of second-order exposition, as I explore the *process* of writing expositions, and may then take notes as I do so, and so on. Luckily, we're thinking about this in the notes, and the work stands on its own. The process notes can afford a partiality. I am not currently interested in writing an exposition about expositions, but this is perhaps part of the picture.

So for those interested in the process notes of the mathematical work, they can grep its name in the notes here or in `note-files`. But if the notes come alongside exposition, we have to link the work together.to -

2026-11-04 Wk 45 Wed - 05:16 +03:00

I'd like to not leave commented out code since it can diverge with refactors, but it is commented out because its presence indicates the strategy and because it has an unresolved hole.

2026-11-04 Wk 45 Wed - 11:17 +03:00

Spawn [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/005 Errata 003 Mikan Problem Attempt Entry ≤ℕ-inequal-+ℕ-l-≃](005%20Errata%20003%20Mikan%20Problem%20Attempt%20Entry%20%E2%89%A4%E2%84%95-inequal-+%E2%84%95-l-%E2%89%83.md) ^spawn-entry-543af6

2026-11-04 Wk 45 Wed - 12:09 +03:00

Fixed the explanation.

2026-11-08 Wk 45 Sun - 13:44 +03:00

Fixed it again! [015 Direction of construction comments entry 26 wk 45 - Versions](../../../../001%20Cubical%20Analysis%20I/entry/000%20Cubical%20Analysis%20I/entry/015%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20Versions.md)
