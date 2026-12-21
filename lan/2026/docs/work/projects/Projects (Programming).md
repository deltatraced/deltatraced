# Bn6f Reverse Engineering

This is a long-running goal where I apply my computer engineering skills to reverse engineering video games on the nintendo gameboy advance. The game I spent most time on is Megaman Battle Network 6. This activity generated many projects along the way.

The first big task was to generate a fully functioning disassembly of the game. Here, we have to discern what is code and what is data, make decisions on how to split the files, and most importantly, be able to re-assemble it all back into the same original game file with an identical checksum.

A lot of the tooling for this purpose was developed in the project [LanHikari22/GBA-IDA-Pseudo-Terminal](https://github.com/LanHikari22/GBA-IDA-Pseudo-Terminal).

This gave rise to the disassembly project itself: [dism-exe/bn6f](https://github.com/dism-exe/bn6f).

You will find many tools developed within the project to aid in the documentation and discovery of data formats within the game. Those include:

* [Automated generation of struct layouts from memory access instructions using lua](https://github.com/LanHikari22/GBA_Memory-Access-Scanner)
* [Automated dumping of internal textscript within the game](https://github.com/LanHikari22/bn_textscript_dumper),
* [bn_repo_editor which was used to make big changes to the repository and dump cutscene scripts](https://github.com/LanHikari22/bn_repo_editor)

All this development spanned many languages, including ARM Assembly, C, Python, and Rust.

For more background and motivation, see [Project Motivation - bn6f](../project%20motivations/Project%20Motivation%20-%20bn6f.md).

# dbmint

* github: [dbmint](https://github.com/LanHikari22/dbmint)
* Languages: Rust, SQLite

The purpose behind this project is to make creating databases from scratch intuitive, aided with visualization tools.

I learned it was possible with [dbml](https://dbdiagram.io/home) to create schemas very quickly in a markdown like language and also see them visualized as graph of connections.

I wanted to bring that intuition to sqlite3 database tooling. dbmint is able to take a dbml schema file and generate a sqlite3 database file. It also supports docker so that it can be used with very minimal setup. See the [README](https://github.com/LanHikari22/dbmint) for more details.

# credit-store-demo-rs

* github: [credit-store-demo-rs](https://github.com/deltachives/2025-002-credit-store-demo-rs)
* Languages: Rust, SQLite

This project is part of investigating verifiable database architectures in Rust. It investigates how to make use of the event sourcing database pattern, but in a more type-correct way.

I make use of the dbmint tooling, and explore creating a DSL on top of dbml to allow us to specify database schemas with these feature and then autogenerate skeleton code in rust accordingly. It also makes use of the [diesel](https://diesel.rs/) rust library which allows us to write more type-safe database applications.

I took notes on this process, which can be found in

* [README - Rust Diesel Event Sourcing](../../../../archived/2026-05-21_2025/microproj/001%20Rust%20Diesel%20Event%20Sourcing/README%20-%20Rust%20Diesel%20Event%20Sourcing.md)
  * [000 Implement the Event Accumulator](../../../../archived/2026-05-21_2025/microproj/001%20Rust%20Diesel%20Event%20Sourcing/tasks/2025/000%20Implement%20the%20Event%20Accumulator/000%20Implement%20the%20Event%20Accumulator.md)

# Clusterline tooling

Clusterline is the name I give to my note taking method, which I use for many of public engineering notes. The methodology and associated tools are the successor to the [TTM](Projects%20%28Programming%29.md#ttm) project described below.

I originally wrote the notes in obsidian, but have been trying to diversify the toolkit to any user's choice of a markdown editor.

**Web-compatible viewing of the notes**

You can learn more about how I ensure that those markdown files remain viewable under github, which involved forking the open source project [obsidian-export](https://github.com/zoni/obsidian-export):  [PR #373](https://github.com/zoni/obsidian-export/pull/373).

This PR allows us to process the markdown notes I write and converts them to be compatible with the markdown format sites like github use, so that users can navigate my notes directly from github. The current process for how this is done is documented here:  [000 Documenting the current process I sync deltatraced webview branch - Entry 26 Wk 47](../../../proj/003-clusterline-md/entry/003%20Show%20auto%20backlinks%20when%20converting%20obsidian%20notes/entry/000%20Documenting%20the%20current%20process%20I%20sync%20deltatraced%20webview%20branch%20-%20Entry%2026%20Wk%2047.md)

**Tooling to provide a new interface to creating notes**

At a minimum, we need a way to create new clusters (groups of related notes) , and associate each note back to its cluster note.

I wrote tooling to handle this for obsidian: [lan-obsidian-plugin](https://github.com/LanHikari22/lan-obsidian-plugin).

# TTM

* github: [TTM](https://github.com/LanHikari22/TTM)

This project is one of the first suite of tools I made for project management.

TTM Stands for Time & Task Management. It does what it means, and much more. What started as a project for being able to log time and open a web calender schedule all in the terminal grew to be able to handle a full graph-based note taking style. This project uses docker to ensure that a note server can be spawned as easily as possible. It integrates time, task, and notes together via vim and tmux and can even be used to extract analytics on the tasks over time.

To learn more, see [Project Motivation - TTM](../project%20motivations/Project%20Motivation%20-%20TTM.md).

## checkpipe

* github: [checkpipe](https://github.com/LanHikari22/checkpipe).
* Languages: Python

This is a library I wrote to introduce data pipes with type hints into python, so that I can write python in a more functional way!

The project has many use case examples in the [README](https://github.com/LanHikari22/checkpipe/blob/main/README.md).

## Teensy2 Tiny Piano

* github: [teensy2-tiny-piano](https://github.com/delta-domain-rnd/teensy2-tiny-piano)
* Languages: C

This is a project where we use a keypad, toy magnet speakers, a self-built DAC with an RC circuit, and a teensy2 microcontroller to simulate a tiny piano!

The notes do play, however the quality of sound needs to be improved. This may require getting better parts.

Here are Some notes on the project can be found [here](../../../../archived/2026-05-21_2025/proj/001%20teensy2-tiny-piano/entries/2025/000%20Recovering%20old%20notes%20and%20documentation%20-%20Teensy2%20Tiny%20Piano.md).

# 3 Activities

## 3.1 IEEE Xtreme

![Pasted image 20250811133610.png](../../../../../attachments/Pasted%20image%2020250811133610.png)
