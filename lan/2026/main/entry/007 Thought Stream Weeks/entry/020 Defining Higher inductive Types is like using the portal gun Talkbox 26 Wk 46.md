---
context_type: entry
---

Parent: [lan/2026/main/entry/007 Thought Stream Weeks/007 Thought Stream Weeks](../007%20Thought%20Stream%20Weeks.md)

Spawned by: [019 Talkbox 26 Wk 46](019%20Talkbox%2026%20Wk%2046.md)

Spawned in: [^spawn-entry-764482](019%20Talkbox%2026%20Wk%2046.md#spawn-entry-764482)

# Defining Higher inductive Types is like using the portal gun

2026-11-10 Wk 46 Tue - 10:25 +03:00

Being able to define higher inductive types (HITs) is a bit like playing portal. We start with rules that generate a space with some points, and then we give rules that pick some of those points, and make them identify with other points, much like the gun in portal used to identify two points in space.

Of course unlike the portal gun, we can't take a world with two points being unidentified and turn it into a world where they are identified. But when we create a new data type, we're creating a new space, not converting from an old one.

So, if space `A` has two distinct points `a b`, we could make a new space `A'` where `a ≡ b` only for space `A'`, and otherwise `A'` is like `A`.

Portal's gun instead changes the world, (`A -> A'`), moves in the new world (transports), and changes it back (`A' -> A`).

Also, it's good to note also that when we create a path with a HIT, that path is a new entity in the world. Just like `refl`  is not `loop` for the circle. So now this might infer something interesting will happen if you try to identify a point with itself in space in portal. That is, standing in that point is not the same as entering the path from that point to itself (maybe).
