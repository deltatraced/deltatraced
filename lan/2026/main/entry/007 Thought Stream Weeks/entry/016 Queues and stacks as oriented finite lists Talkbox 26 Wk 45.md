---
context_type: entry
tags:
- math
- data-structures
---

Parent: [lan/2026/main/entry/007 Thought Stream Weeks/007 Thought Stream Weeks](../007%20Thought%20Stream%20Weeks.md)

Spawned by: [lan/2026/main/entry/007 Thought Stream Weeks/entry/013 Talkbox 26 Wk 45](013%20Talkbox%2026%20Wk%2045.md)

Spawned in: [^spawn-entry-0b039e](013%20Talkbox%2026%20Wk%2045.md#spawn-entry-0b039e)

# Queues and stacks as oriented finite lists

2026-11-02 Wk 45 Mon - 07:29 +03:00

Was talking with a friend about how the push/pop enqueue/dequeue names obscure a more general directed list structure. Queues are FIFO (First item in is the one that is first out) and stacks are LIFO (Last item in is the one that is first out). But we can also characterize them as `(insertFirst , deleteLast)` for queues  and `(insertLast , deleteLast)` for stacks.

But we can have lists with other orientations: `(insertFirst , deleteFirst)`, which is like an inverted stack, and `(insertLast , deleteFirst)` for an inverted queue.

Depending on the internal implementation of the data structure, it may have all four variants. But some problems might be interested to assign some sort of cost to two of them. For example, you're not supposed to skip your turn in some games. so defining the other operation should come with a cost, like you waiting for your turn, or fulfilling some criteria.

Maybe the data structure would have to be indexed with a countdown control variable in some way so that we in a sense force the other direction to be n applications of the first. We could also write theorems that operate on a structure, with just the defined operations we have, so that we guarantee that all further definitions come from the structure operationse

Anyway we also explored naming these as `insertToRight`, `insertFromRight`, etc. but we had different intuitions on how to interpret them. (Are we moving the entire list to the right to make room for an element, so that we're really inserting in the left?) So instead of right/left (maybe someone will come fight me about bottom/top too, but I optimistically doubt it) we just went for the more clear first/last and skipped this orientation talk.

Since we have (inverted/) stacks and (inverted/) queues, we can think of stacks (both orientations) as inserting and deleting at the same end, and queues as inserting and deleting at differing ends.
