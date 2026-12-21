# Journal

2026-12-04 Wk 49 Fri - 19:05 +03:00

````sh
# for note id
cat /dev/random | head -n1 | sha1sum | head -c6 # out { 827b39l }
````

2026-12-04 Wk 49 Fri - 19:06 +03:00

We have a file format, with data like this:

````csv
CreatedOn (ClusterlineTS)           | Triggers (ClusterlineTS)            | [01?]Active | RemindBefore  | Notes
2026-12-04 Wk 49 Fri - 17:14 +03:00 | 2026-12-04 Wk 49 Fri - 19:00 +03:00 | 1Active     | [0min]        | (n# 249711) prj1
2026-12-04 Wk 49 Fri - 17:34 +03:00 | 2026-12-04 Wk 49 Fri - 22:00 +03:00 | 1Active     | [0min]        | (n# 687388) gen0
2026-12-04 Wk 49 Fri - 17:34 +03:00 | 2026-12-05 Wk 49 Sat - 01:00 +03:00 | 1Active     | [0min]        | (n# 635980) per0
````

We want to run a service that checks a given file with this data, say once every 5 minutes (or some configurable time), and then updates its alerts accordingly. Then when the alert time is reached, it issues it via some system method in the device the service is running in.

Currently doing this in gentoo linux, and I will write this script in rust.

Project will be under `/home/lan/src/cloned/cb/lan22h-experiments/cli-tools/jrn/2026/wk49/pr000-clusterline-reminder-rs`.

2026-12-04 Wk 49 Fri - 20:12 +03:00

````
expected item after doc comment
this doc comment doesn't document anything
````

* https://stackoverflow.com/a/53029006
  * `/** ... */` and `/// ...` document items, like functions that come after. We want to add documentation in the top of a file. For that we use `//!`: https://doc.rust-lang.org/rustdoc/how-to-write-documentation.html

2026-12-06 Wk 49 Sun - 22:02 +03:00

Updating the headers

````
CreatedOn (ClusterlineTS)           | Triggers (ClusterlineTS)            | [01?✓×∂]St   | RemindBefore  | Notes
````

These status marks can be done with `\check` and `\times` with `vim-agda` and `:set filetype=agda`. Definitely better than my previous ambigous marks like (!) for done and (-) for not.

Also adding `∂`, which can be done for `\par`, for partial!

We also allow the header to come as the last line, not just the first. (or on any line. It's a special magic line, so matching verbatim, adjusting for spacing and separator.)

2026-12-06 Wk 49 Sun - 22:46 +03:00

We use the ISO 8601 standard for date and time, including for week number: https://web.archive.org/web/20261203150351/https://en.wikipedia.org/wiki/ISO_week_date

This also includes the extended timezone offsets as we can see here: https://savvytime.com/converter/+03 for `+03:00`.

2026-12-12 Wk 50 Sat - 09:13 +03:00

https://github.com/FossifyOrg/Calendar uses [CalDAV](https://en.wikipedia.org/wiki/CalDAV) sync. So we may be able to create a private CalDAV webserver to these alerts work through any CalDAV-compliant calendar app.

2026-12-12 Wk 50 Sat - 09:30 +03:00

https://github.com/rust-lang/cargo/issues/11858

Unsure if we currently can import from within a subfolder of a git repo, like this:

````toml
# does not work:
# test_lib_rs = { 
#  git = "https://codeberg.org/lan22h-experiments/lan-exp-journal/src/branch/main/jrn/2026/wk50/pr001-test-lib-rs",
#  version = "0.1.0", features = [] }

test_lib_rs = { 
 git = "https://codeberg.org/lan22h-experiments/lan-exp-journal",
 path = "src/branch/main/jrn/2026/wk50/pr001-test-lib-rs",
 version = "0.1.0", features = [] }
````

That issue seems to suggest we cannot, however, https://github.com/rust-lang/cargo/issues/1462 suggests that the entire git repository is crawled to find a crate within.

This still won't work though:

````toml
test_lib_rs = { 
 git = "https://codeberg.org/lan22h-experiments/lan-exp-journal",
 version = "0.1.0", features = [] }
````

Though once we made a project folder match its name`Cargo.tom` package name, it worked:

````toml
y26wk50_pr001_test_lib_rs = { 
 git = "https://codeberg.org/lan22h-experiments/lan-exp-journal",
 version = "0.1.0", features = [] }
````

Since this project is currently part of `cli-tools`, it is a journaled project. So it should be fine to import other journaled projects like so. But if it becomes its own project, this should be refactored.

But we need to specify the full path when doing local development:

````toml
# just a test package
y26wk50_pr001_test_lib_rs = { 
  # git = "https://codeberg.org/lan22h-experiments/lan-exp-journal",
  path = "/home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk50/y26wk50_pr001_test_lib_rs",
  version = "0.1.0", features = [] }
````

2026-12-15 Wk 51 Tue - 22:12 +03:00

Hmm. I remember before that there is a way to attach context in with error_set. Let's look into it.

https://docs.rs/error_set/latest/error_set/#handling-context

They recommend to add context through logging via https://crates.io/crates/err_trail

We need to include a logging backend. Let's use the interface of the `log` facade: https://crates.io/crates/log, and a logging provider https://docs.rs/env_logger/latest/env_logger/

As a library consumer, it seems we only need to choose an implementation (https://docs.rs/env_logger/latest/env_logger/) and enable the `log` feature flag for https://crates.io/crates/err_trail.

And then we call `env_logger::init();` , and now if we have logs with err_trail using `.error("")`, it will log to stderr.

They have a cool syntax, so I can do

````rust
error!(?ts);
````

And the `?` will give me a `ts={ts:?}`.

Which is better this this helper I made:

````rust
pub fn log_variable(name: &str, s : &str) {
    println!("({name} {s})");
}
````

which requires the name manually.

2026-12-20 Wk 51 Sun - 21:30 +03:00

Asides

--/ 2026-12-20 Wk 51 Sun - 21:31 +03:00

* https://users.rust-lang.org/t/pipeline-operator/21011/12
  * -> https://crates.io/crates/pipeline
  * -> https://github.com/rust-lang/rfcs/pull/2656

I've been using `tap` to get `.pipe` on many types, and also `.tap` for effects. So this gives `|>` for the most part. `<|` could be cool for saving on parentheses, like what I did in mikan:  `←|`, though not necessary.

--/
