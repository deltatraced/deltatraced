---
context_type: entry
---

Parent: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/001 Mikan Problem Attempt Entries](../001%20Mikan%20Problem%20Attempt%20Entries.md)

Spawned by: [lan/2026/topic/study-math/002 Mikan Problem Entries/entry/001 Mikan Problem Attempt Entries/entry/002 Weekly Mikan Problem Attempts 26 Wk 45](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md)

Spawned in: [^spawn-entry-aed3a1](002%20Weekly%20Mikan%20Problem%20Attempts%2026%20Wk%2045.md#spawn-entry-aed3a1)

# Explanation

## Help and informal proof

2026-11-07 Wk 45 Sat - 16:57 +03:00

I tried a bunch of things here but didn't make much progess. I got help in a math discord server.

The problem:

````
For some natural numbers a b, and a distinct pair of natural numbers (m , r) , (n , l) satisfying

a ≡ m (b + 1) + r
a ≡ n (b + 1) + l
r < b + 1
l < b + 1

Show that (m , r) ≡ (n , l)
````

The first key hint is to consider decidability on `m ≡ n`. Then:

````
case m ≡ n
      a ≡ n (b + 1) + l
    ↔ m (b + 1) + r ≡ n (b + 1) + l
    → m (b + 1) + r ≡ m (b + 1) + l
    → r ≡ l
````

Now we have both being equal. We are done for this case.

The second significant hint is to consider the trichotomy `m n`. For the case `m < n`. Then I was asked to infer the relation between `r` and `l` from this, and I get:

````
case m ≠ n, m < n
  m < n ↔ n ≡ m + (v + 1)
  
  m (b + 1) + r ≡ n (b + 1) + l -- ↓ subst n
  m (b + 1) + r ≡ (m + (v + 1)) (b + 1) + l -- ↓ dist
  m (b + 1) + r ≡ m (b + 1) + (v + 1) (b + 1) + l -- ↓ cancel `m (b + 1)`
  r ≡ (v + 1) (b + 1) + l -- ↓ dist
  r ≡ vb + v + b + 1 + l
````

`r = (v + 1) (b + 1) + l` is enough.

Now the final hint is to consider how this relates to the conditions on l and r.

````
  r < b + 1
↔ (v + 1) (b + 1) + l < b + 1
````

For the minimum values of v = 0 and l = 0, this would be

````
b + 1 < b + 1
````

But this is false.

We can have a symmetric argument for `n < m` and when `n = m` we already get contradiction via `m ≠ n`. And this completes the proof. Q.E.D.

2026-11-07 Wk 45 Sat - 17:17 +03:00

To shorten it in agda, let's consider the trichotomy directly since `m < n` already implies `m ≠ n`. When I was trying, I tried a trichotomy on `a b`. But not on `m n`.

# Journal

2026-11-07 Wk 45 Sat - 17:55 +03:00

Spawn [000 Subst fails to resolve metavariable for replacing in multiplication](../issue/000%20Subst%20fails%20to%20resolve%20metavariable%20for%20replacing%20in%20multiplication.md) ^spawn-issue-39fc39
