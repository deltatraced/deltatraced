---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/000 Cubical Analysis I Thought Stream](000%20Cubical%20Analysis%20I%20Thought%20Stream.md)

Spawned in: [^spawn-entry-c7bc08](000%20Cubical%20Analysis%20I%20Thought%20Stream.md#spawn-entry-c7bc08)

Prev: [021 Cubical Analysis I Thought Stream 26 Wk 47](021%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2047.md)

Next: [029 Cubical Analysis I Thought Stream 26 Wk 49](029%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2049.md)

Attempts Notes: [012 Weekly Mikan Problem Attempts 26 Wk 48](../../../../002%20Mikan%20Problem%20Entries/entry/001%20Mikan%20Problem%20Attempt%20Entries/entry/012%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2048.md)

# Journal

2026-11-27 Wk 48 Fri - 15:57 +03:00

1lab has quotients as type formers:

* https://1lab.dev/Data.Set.Coequaliser.html#effectivity
* -> https://1lab.dev/Data.Set.Coequaliser.html#10280

They define them as a special case of set coequalisers: https://1lab.dev/Data.Set.Coequaliser.html#set-coequalisers

https://hott.github.io/book/hott-online-82-g578b85c.pdf pg 203 also relates quotients to set coequalizers.

2026-11-29 Wk 48 Sun - 13:51 +03:00

Hmm I saw somewhere the use of `swap` for multisets, but nlab takes a different approach here: https://ncatlab.org/nlab/show/multiset where they define multisets directly in term of sets and a multiplicity map for its elements.

https://stackoverflow.com/questions/76592762/multisets-in-agda This mention the `here there` sort of definition though for insert.

2026-11-29 Wk 48 Sun - 14:24 +03:00

https://1lab.dev/1Lab.Type.html#1134 `level-of` could be convenient sometimes.

2026-11-30 Wk 49 Mon - 13:10 +03:00

I remember asking before why the `i j` are inside the inductive case, like here `EnumSet-singleChoice (truncₑₛ S₁ S₂ p q i j) ¬p₁`. Part of it could be because thinking of these higher inductive path clauses as allowing our definitions to take (eliminated) paths and squares as input, and then having to satisfy the invariant that identified our input to also identify the definition's output.

And now that we *do* have `i` and `j` we can also write that exact clause, because `truncₑₛ S₁ S₂ p q` itself only gives us a square, but our definition only takes points, so it had to take a point after enough intervals were applied, which for squares is `(truncₑₛ S₁ S₂ p q i j)`
