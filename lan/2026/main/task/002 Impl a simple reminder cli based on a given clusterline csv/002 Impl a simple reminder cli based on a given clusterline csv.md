
# Journal

2026-12-04 Wk 49 Fri - 19:05 +03:00

```sh
# for note id
cat /dev/random | head -n1 | sha1sum | head -c6 # out { 827b39l }
```

2026-12-04 Wk 49 Fri - 19:06 +03:00

We have a file format, with data like this:

```csv
CreatedOn (ClusterlineTS)           | Triggers (ClusterlineTS)            | [01?]Active | RemindBefore  | Notes
2026-12-04 Wk 49 Fri - 17:14 +03:00 | 2026-12-04 Wk 49 Fri - 19:00 +03:00 | 1Active     | [0min]        | (n# 249711) prj1
2026-12-04 Wk 49 Fri - 17:34 +03:00 | 2026-12-04 Wk 49 Fri - 22:00 +03:00 | 1Active     | [0min]        | (n# 687388) gen0
2026-12-04 Wk 49 Fri - 17:34 +03:00 | 2026-12-05 Wk 49 Sat - 01:00 +03:00 | 1Active     | [0min]        | (n# 635980) per0
```

We want to run a service that checks a given file with this data, say once every 5 minutes (or some configurable time), and then updates its alerts accordingly. Then when the alert time is reached, it issues it via some system method in the device the service is running in.

Currently doing this in gentoo linux, and I will write this script in rust.

Project will be under `/home/lan/src/cloned/cb/lan22h-experiments/cli-tools/jrn/2026/wk49/pr000-clusterline-reminder-rs`.

2026-12-04 Wk 49 Fri - 20:12 +03:00

```
expected item after doc comment
this doc comment doesn't document anything
```

- https://stackoverflow.com/a/53029006
	- `/** ... */` and `/// ...` document items, like functions that come after. We want to add documentation in the top of a file. For that we use `//!`: https://doc.rust-lang.org/rustdoc/how-to-write-documentation.html

2026-12-06 Wk 49 Sun - 22:02 +03:00

Updating the headers

```
CreatedOn (ClusterlineTS)           | Triggers (ClusterlineTS)            | [01?✓×∂]St   | RemindBefore  | Notes
```

These status marks can be done with `\check` and `\times` with `vim-agda` and `:set filetype=agda`. Definitely better than my previous ambigous marks like (!) for done and (-) for not.

Also adding `∂`, which can be done for `\par`, for partial!

We also allow the header to come as the last line, not just the first. (or on any line. It's a special magic line, so matching verbatim, adjusting for spacing and separator.)

2026-12-06 Wk 49 Sun - 22:46 +03:00

We use the ISO 8601 standard for date and time, including for week number: https://web.archive.org/web/20261203150351/https://en.wikipedia.org/wiki/ISO_week_date

This also includes the extended timezone offsets as we can see here: https://savvytime.com/converter/+03 for `+03:00`.
