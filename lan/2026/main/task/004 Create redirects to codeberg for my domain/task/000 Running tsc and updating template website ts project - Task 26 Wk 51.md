---
context_type: task
status: todo
---

Parent: [lan/2026/main/task/004 Create redirects to codeberg for my domain/004 Create redirects to codeberg for my domain](../004%20Create%20redirects%20to%20codeberg%20for%20my%20domain.md)

Spawned by: [lan/2026/main/task/004 Create redirects to codeberg for my domain/004 Create redirects to codeberg for my domain](../004%20Create%20redirects%20to%20codeberg%20for%20my%20domain.md)

Spawned in: [^spawn-task-922e28](../004%20Create%20redirects%20to%20codeberg%20for%20my%20domain.md#spawn-task-922e28)

# Journal

2026-12-21 Wk 52 Mon - 00:04 +03:00

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts

npm run build
npm notice run ping-pong-score-ts@1.0.0 build
npm notice run run-p check:* && run-p build:*
npm notice run ping-pong-score-ts@1.0.0 check:ts
npm notice run npx tsc && eslint .
npm notice run ping-pong-score-ts@1.0.0 npx
npm notice run 'tsc'


                This is not the tsc command you are looking for


To get access to the TypeScript compiler, tsc, from the command line either:

- Use npm install typescript to first add TypeScript to your project before using npx
- Use yarn to avoid accidentally running code from un-installed packages
ERROR: "check:ts" exited with 1.
````

Still occurs after `npm install typescript`.

https://stackoverflow.com/a/68511441,

````sh
su
npm uninstall -g tsc
npm install -gD typescript

# /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts
npm uninstall tsc
npm install -D typescript
````

`tsc` in the project is still `v6.0.3` (`npx tsc --version`, in-project) instead of `v7.1.2` (out-of-project), so

````sh
# /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts
npm update
npm upgrade
````

This is not enough. Still getting `v6.0.3`, corresponding to the values in `package.json`.

https://stackoverflow.com/a/16074029,

````sh
# /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts
npx npm-check-updates -u

# out

Need to install the following packages:
npm-check-updates@23.1.1
Ok to proceed? (y) y
npm notice run ping-pong-score-ts@1.0.0 npx
npm notice run 'ncu' -u
Upgrading /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts/package.json
[====================] 25/25 100%

Minor   Backwards-compatible features
 @biomejs/biome        2.2.2  →    2.6.11
 autoprefixer       ^10.4.21  →   ^10.7.1
 babel-loader        ^10.0.0  →   ^10.1.1
 eslint              ^10.5.0  →  ^10.17.0
 prettier              3.6.2  →    3.10.3
 typescript-eslint   ^8.62.0  →   ^8.76.0

Major   Potentially breaking API changes
 @babel/preset-env   ^7.28.3  →   ^8.1.5
 concurrently         ^9.2.1  →  ^10.1.0
 cssnano              ^7.1.9  →  ^10.2.0
 htmlnano             ^2.1.2  →   ^3.8.0
 postcss-cli         ^11.0.1  →  ^12.0.0
 sass                ^1.91.0  →   ^2.2.0
 stylelint          ^16.23.1  →  ^18.2.0
 tslint              ^5.20.1  →   ^6.1.3
 typescript           ^6.0.3  →   ^7.1.2

Major version zero   Anything may change
 posthtml  ^0.16.6  →  ^0.17.0

Run npm install to install new versions.
````

````sh
# /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts
npm install 

# in /home/lan/.npm/_logs/2026-12-20T21_35_23_268Z-eresolve-report.txt
'Log files:
/home/lan/.npm/_logs/2026-12-20T21_35_23_268Z-debug-0.log

# npm resolution error report

While resolving: basic-website-ts@1.0.0
Found: @babel/preset-env@7.29.20
node_modules/@babel/preset-env
  dev @babel/preset-env@"^8.1.5" from the root project

Could not resolve dependency:
dev @babel/preset-env@"^8.1.5" from the root project

Conflicting peer dependency: @babel/core@8.1.9
node_modules/@babel/core
  peer @babel/core@"^8.0.0" from @babel/preset-env@8.1.5
  node_modules/@babel/preset-env
    dev @babel/preset-env@"^8.1.5" from the root project

Fix the upstream dependency conflict, or retry this command with --force or --legacy-peer-deps to accept an incorrect (and potentially broken) dependency resolution.
````

2026-12-21 Wk 52 Mon - 00:58 +03:00

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts

npm cache clean

# out
npm error As of npm@5, the npm cache self-heals from corruption issues by treating integrity mismatches as cache misses.
npm error As a result, data extracted from the cache is guaranteed to be valid.
npm error If you want to make sure everything is consistent, use `npm cache verify` instead.
npm error Deleting the cache can only make npm go slower, and is not likely to correct any problems you may be encountering!
npm error
npm error On the other hand, if you're debugging an issue with the installer, or race conditions that depend on the timing of writing to an empty cache, you can use `npm install --cache /tmp/empty-cache` to use a temporary cache instead of removing the actual one.
npm error
npm error If you're sure you want to delete the entire cache, rerun this command with --force.
npm error A complete log of this run can be found in: /home/lan/.npm/_logs/2026-12-20T21_58_25_298Z-debug-0.log
````

Yup, `npm cache clean --force` did not help. Next I tried removing `package-lock.json`, but also no good.

Not sure what `Found: @babel/preset-env@7.29.20` is pointing to.

Next, I tried `rm -rf node_modules/`, and this particular error was bypassed.

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/lan-exp-journal/jrn/2026/wk51/y26wk51_pr000_basic_website_ts

npm install

# out
npm error code ERESOLVE
npm error ERESOLVE unable to resolve dependency tree
npm error
npm error While resolving: basic-website-ts@1.0.0
npm error Found: typescript@7.1.2
npm error node_modules/typescript
npm error   dev typescript@"^7.1.2" from the root project
npm error
npm error Could not resolve dependency:
npm error peer typescript@">=4.8.4 <6.1.0" from typescript-eslint@8.76.0
npm error node_modules/typescript-eslint
npm error   dev typescript-eslint@"^8.76.0" from the root project
npm error
npm error Fix the upstream dependency conflict, or retry this command with --force or --legacy-peer-deps to accept an incorrect (and potentially broken) dependency resolution.
npm error
npm error
npm error For a full report see:
npm error /home/lan/.npm/_logs/2026-12-20T22_07_21_026Z-eresolve-report.txt
npm error A complete log of this run can be found in: /home/lan/.npm/_logs/2026-12-20T22_07_21_026Z-debug-0.log
````

So now this is too new for `typescript-eslint`.

https://typescript-eslint.io/users/dependency-versions/ says there is some eslint versions `^8.57.0 || ^9.0.0 || ^10.0.0`

https://www.npmjs.com/package/typescript-eslint but typescript-eslint specifically tops at `8.76.0` from 6 days ago, so the prior isn't quite about this it seems.

I guess I'll reduce typescript to `^6.1.0` to work with this.

2026-12-21 Wk 52 Mon - 01:24 +03:00

````
npm error code ERESOLVE
npm error ERESOLVE could not resolve
npm error
npm error While resolving: htmlnano@3.8.0
npm error Found: cssnano@10.2.0
npm error node_modules/cssnano
npm error   dev cssnano@"^10.2.0" from the root project
npm error
npm error Could not resolve dependency:
npm error peerOptional cssnano@"^7.0.0 || ^8.0.0 || ^9.0.0" from htmlnano@3.8.0
[...]
````

Reducing cssnano from `^10.2.0` to `^9.0.0`.
