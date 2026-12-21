---
context_type: issue
status: done
---

Parent: [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md)

Spawned by: [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md)

Spawned in: [^spawn-issue-689a6f](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md#spawn-issue-689a6f)

# Journal

2026-11-21 Wk 47 Sat - 00:39 +03:00

It is already sort of annoying that in obsidian, when you do `G` with vim mode, it doesn't actually go to the end of the page anymore, only to just before the back links. We do have an ability to click on these with https://community.obsidian.md/plugins/vimium using Alt+f then characters on the elements (though you need to be in insert mode with vim!).

So `G` won't go to the real end now, PG up/down won't do it.  But you can do `G zz` and it seems to center at the end? Though what if the list grows even longer?

Yup if it grows longer then even `G zz` won't show you all the way down. Only the scroll wheel so far!

https://github.com/cloudhao1999/obsidian-scroll-to-top-plugin

And so there's a plugin for this. This shows buttons on the page for scroll, which vimium can press. Alternatively, we can map something to `Scroll to Top: Scroll to Bottom`.  For example Alt + Page down (and Alt + Page up for scroll to top), also top suffers from the same issue it won't show you the title, so this is nice.
