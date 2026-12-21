
# Objective

Currently we're not hosting a website, but we do have these pages up in codeberg. We should be able to at least redirect to codeberg for now, so that we have neater urls to use.

1. [ ] Get https://www.deltatraced.com/work to redirect to https://codeberg.org/deltatraced/deltatraced/src/branch/webview/work.md
2. [ ] Get https://www.deltatraced.com/now to redirect to https://codeberg.org/deltatraced/deltatraced/src/branch/webview/now.md
3. [ ] Get https://www.deltatraced.com/ to redirect to https://codeberg.org/deltatraced/deltatraced

# Journal

2026-12-18 Wk 51 Fri - 23:46 +03:00

First we want to confirm hosting some test basic website. 

We will make a template project off of `ping-pong-score-ts`:

- [[000 Getting started ping-pong-score-ts]]
- https://codeberg.org/lan22h-experiments/ping-pong-score-ts

`/home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts`

2026-12-18 Wk 51 Fri - 23:51 +03:00

We should also get some language server support:

[[012 Configure ts html and scss lsp in nvim]]

We have

```json
// in /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts/package.json

		"css:scss": "sass --style compressed src/scss:public",
		"build:css": "npm run biome-check && npm run css:lint && npm run css:scss && npm run css:autoprefixer",
		"check:ts": "npx tsc && eslint .",
		"build:ts": "npx esbuild \"src/ts/index.ts\" --bundle --format=iife --outfile=public/index.js",
```

So let's get lsp for tsc, eslint, scss, html.

2026-12-21 Wk 52 Mon - 00:04 +03:00

Spawn [[lan/2026/main/task/004 Create redirects to codeberg for my domain/task/000 Running tsc and updating template website ts project - Task 26 Wk 51]] ^spawn-task-922e28

