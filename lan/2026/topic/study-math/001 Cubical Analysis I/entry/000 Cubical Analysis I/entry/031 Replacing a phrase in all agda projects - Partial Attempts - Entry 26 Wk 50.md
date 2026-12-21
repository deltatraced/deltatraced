---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/030 Cubical Analysis I Thought Stream 26 Wk 50](030%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2050.md)

Spawned in: [^spawn-entry-9f7f22](030%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2050.md#spawn-entry-9f7f22)

# Journal

2026-12-11 Wk 50 Fri - 08:22 +03:00

Was attempting at first with a script, but we can use vim directly in the quickfix.

(quote)

Some other things I've tried but settled for the above:

* https://vi.stackexchange.com/a/21058 Tried using quickfix with `vim -q`, but we more easily can operate on buffers.
* Doing `vi $($(git root)/tools/agda-files-for-grep.sh "newEquiv")` to open all affected files by a phrase we want to replace in vim.
  * https://stackoverflow.com/a/41722409 This lets us operate on every buffer in vim: `bufdo %s/newEquiv/Equiv-new/gc`
* https://stackoverflow.com/a/38559267 Now as in this, in vim we can do `cdo %s/newEquiv/Equiv-new/gc` in our case here, and we would be able to change each one and confirm, so if it leads to visual problems we will be able to fix it, rather than use sed and not spot these visual issues.

We had to do this global replace often bn6f reverse engineering,

````sh
# in /home/lan/src/cloned/gh/dism-exe/bn6f/replace.sh
#!/bin/bash
# $1: phrase to find
# $2: phrase to replace $1
if [ "$1" = "" -o "$2" = "" ]; then
	echo "Usage: replace.sh [PHRASE TO FIND] [PHRASE TO REPLACE PHRASE TO FIND]"
	exit 0
fi

sed -i 's/\<'"$1"'\>/'"$2"'/' $(grep -lwr --include="*.s" --include="*.h" --include="*.c" --include="*.inc" --exclude-dir="tools" --exclude-dir=".git" --exclude-dir="temp" "$1")
````

We can do something similar here:

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/tools/agda-files-for-grep.sh

#!/bin/bash
# $1: phrase to grep agda files by

# Yields a list of All the files with a matching grep 

script_dir="$(realpath $(dirname "${BASH_SOURCE[0]}"))"
git_root="$(cd $script_dir && git root)"

if [ "$1" = "" ]; then
	echo "Usage: agda-files-for-grep.sh [PHRASE TO FIND]"
	exit 0
fi

grep -lwr --include="*.agda" --include="*.mkn" --include="*.lagda.md" --exclude-dir="tools" --exclude-dir=".git" "$1"
````

(/quote)

2026-12-11 Wk 50 Fri - 08:37 +03:00

For the replace, we have

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/tools/agda-files-for-grep.sh

#!/bin/bash
# $1: phrase to grep agda files by

# Yields a list of All the files with a matching grep 

script_dir="$(realpath $(dirname "${BASH_SOURCE[0]}"))"
git_root="$(cd $script_dir && git root)"

if [ "$1" = "" ]; then
	echo "Usage: agda-files-for-grep.sh [PHRASE TO FIND]"
	exit 0
fi

grep -lwr --include="*.agda" --include="*.mkn" --include="*.lagda.md" --exclude-dir="tools" --exclude-dir=".git" "$1"
````

and

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/tools/agda-replace.sh
#!/bin/bash
# $1: phrase to find
# $2: phrase to replace $1

# Replace a phrase in agda files

if [ "$1" = "" -o "$2" = "" ]; then
	echo "Usage: agda-replace.sh [PHRASE TO FIND] [PHRASE TO REPLACE PHRASE TO FIND]"
	exit 0
fi

script_dir="$(realpath $(dirname "${BASH_SOURCE[0]}"))"
git_root="$(cd $script_dir && git root)"

files="$($git_root/tools/agda-files-for-grep.sh "$1")"

for f in $files; do
  echo Replacing in: $f
  sed -i 's/\<'"$1"'\>/'"$2"'/g' $f
done
````

2026-12-11 Wk 50 Fri - 09:19 +03:00

Hmm `./tools/agda-replace.sh "newEx⊎" "Ex⊎-new"` is not working.

`sed -i "s/newEx⊎/Ex⊎-new/g" book/terence-tao/g-tt-analysis-I/tt-analysis-I-chp4/src/tt-analysis-I-chp4.agda` seemed to work.

Seems the issue was this:

````sh
# in /home/lan/src/cloned/cb/lan22h-experiments/problems-mkn/tools/agda-replace.sh
  sed -i 's/'"$1"'/'"$2"'/g' $f
  # sed -i 's/\<'"$1"'\>/'"$2"'/g' $f
````

The use of `\<` and `\>`.

As I suspected, these are there to denote word boundaries:

* https://stackoverflow.com/a/2458693
* https://www.gnu.org/software/sed/manual/html_node/regexp-extensions.html
  * They are here as denoting beginning and end of word for `\<` and `\>` respectively.

All occurances of `newEx⊎` were words, so not sure why it's failing.

`./tools/agda-replace.sh "Ex⊎-new" "newEx⊎"` with the angle brackets does not fail.

Anyway we will use `agda-replace-word.sh` or `agda-replace.sh` for this difference. We mostly want to use `agda-replace-word.sh` since it's more precise.

2026-12-11 Wk 50 Fri - 09:56 +03:00

````
./tools/agda-replace.sh 'new-/ₛ-isEquiv' '/ₛ-isEquiv-new'
Replacing in: idea/book/ias-ufp/g-hott-book/hott-book/src/hott-book-wip.agda
sed: -e expression #1, char 20: unknown option to 's'
````

We can change the delimiter: `sed -i 's#\<'"$1"'\>#'"$2"'#g' $f`
