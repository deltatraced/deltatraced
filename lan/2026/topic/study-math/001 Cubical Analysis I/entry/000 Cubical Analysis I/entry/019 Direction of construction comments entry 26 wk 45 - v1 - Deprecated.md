---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/015 Direction of construction comments entry 26 wk 45 - Versions](015%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20Versions.md)

Spawned in: [^spawn-entry-de3c9e](015%20Direction%20of%20construction%20comments%20entry%2026%20wk%2045%20-%20Versions.md#spawn-entry-de3c9e)

# Explanation

In subst chains and equality reasoning, it can be useful to remember the direction of construction I took. ie. Which point or definition was used to construct a new one to meet the goal of closing the chain.

For subst chains, we put the arrows on the definition lines themselves. This emphasizes that it is the definition that guides the next one, as this has been often the case with subst chains in my case.

* `↑c` means the current definition constructs the one above
* `↓c` means the current definition constructs the one below
* `↕c` means the current definition does not construct anything.
* `⇅c` means the current definition constructs both the above and the below.

For equational reasoning, we annotate them on the path obligation line. This is because sometimes we construct new points by experimenting with the paths themselves, so the paths aren't necessarily known before the points.

* `↑c` means we're constructing from the below point to the above point.
* `↓c` means we're constructing from the above point to the below point.
* `↕c` means that we're not constructing anywhere.
* `⇅c` means the current path is used to construct the points above and below

# Journal

2026-11-15 Wk 46 Sun - 17:27 +03:00

Version incrementing as we have phased out subst chains: [018 subst chain phasing out - Entry 26 Wk 46](018%20subst%20chain%20phasing%20out%20-%20Entry%2026%20Wk%2046.md)
