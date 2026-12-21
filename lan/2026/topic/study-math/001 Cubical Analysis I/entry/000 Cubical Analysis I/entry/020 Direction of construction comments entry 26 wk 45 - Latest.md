---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/015 Direction of construction comments entry 26 wk 45 - Versions](015%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20Versions.md)

Spawned in: [^spawn-entry-f0e9d8](015%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20Versions.md#spawn-entry-f0e9d8)

Conventions: [001 Mikan Problem Solving Conventions - Latest](../../../../002%20Mikan%20Problem%20Entries/entry/002%20Mikan%20Problem%20Solving%20Conventions/entry/001%20Mikan%20Problem%20Solving%20Conventions%20-%20Latest.md)

# Explanation

While doing equational reasoning, it can be useful to remember why certain points were constructed. Their construction could be motivated by a prior point.

Example:

````haskell
-ℤ-annihilate-r : (a : ℤ) → a +ℤ (-ℤ a) ≡ (pos 0)
-ℤ-annihilate-r a =
  a +ℤ (-ℤ a)
    ≡⟨ +ℤ-comm a (-ℤ a) ⟩ -- ↓m
  (-ℤ a) +ℤ a
    ≡⟨ -ℤ-annihilate-l a ⟩ -- ↕m
  pos 0
    ∎
````

Below are the possible marks. Read the m in `{mark}m` as "motivates".

* `↑m`: The point below motivates the point above.
* `↓m`: The point above motivates the point below.
* `↕m`: Both points were already present and we just fill in a path.
* `⇅m`: The path motivates the points above and below.
* `⇈m`: Until another mark is given or until we reach the end, all points are motivated from below.
* `⇊m`: Until another mark is given or until we reach the end, all points are motivated from above.
* `⇑m`:  The point above shares the same motivation as the point below. This allows a point to motivate a region.
* `⇓m`: The point below shares the same motivation as the point above. This allows a point to motivate a region.

# Journal
