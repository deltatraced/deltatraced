---
context_type: task
status: todo
---

Parent: [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md)

Spawned by: [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/003 Show auto backlinks when converting obsidian notes](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md)

Spawned in: [^spawn-task-c1eb74](../003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes.md#spawn-task-c1eb74)

# Objective

We now have a configuration file we expect to parse: `fork-features.toml`. Parse its contents and print the data structure to stdout.

# Journal

2027-10-21 Wk 47 Sat - 04:21 +03:00

I'm gonna add

````rust
    // (TODO @Lan DEBUG Remove)
    // (/TODO @Lan DEBUG Remove)
````

for regions where I modify the code temporarily to test adding features here.

So we start with a hook at the top of main.

````rust
    // (TODO @Lan DEBUG Remove)
    if true {
        println!("Hello Hello!");
        std::process::exit(1);
    }
    // (/TODO @Lan DEBUG Remove)
````

Let's now read the toml file.

`C-x o` to open autocomplete with nvim lsp! and `gra` for actions.

2026-11-21 Wk 47 Sat - 21:41 +03:00

Spawn [lan/2026/proj/003-clusterline-md/entry/003 Show auto backlinks when converting obsidian notes/task/002 nvim lsp rust - show type signature of args](002%20nvim%20lsp%20rust%20-%20show%20type%20signature%20of%20args.md) ^spawn-task-612094

2026-11-21 Wk 47 Sat - 23:55 +03:00

https://docs.rs/toml/latest/toml/
