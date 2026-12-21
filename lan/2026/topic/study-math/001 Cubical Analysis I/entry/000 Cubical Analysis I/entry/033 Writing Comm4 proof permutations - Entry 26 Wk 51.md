---
context_type: entry
---

Parent: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/000 Cubical Analysis I](../000%20Cubical%20Analysis%20I.md)

Spawned by: [lan/2026/topic/study-math/001 Cubical Analysis I/entry/000 Cubical Analysis I/entry/032 Cubical Analysis I Thought Stream 26 Wk 51](032%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2051.md)

Spawned in: [^spawn-entry-6dee57](032%20Cubical%20Analysis%20I%20Thought%20Stream%2026%20Wk%2051.md#spawn-entry-6dee57)

# Journal

2026-12-15 Wk 51 Tue - 18:13 +03:00

Doing comm4 for set commutative groupoids since the natural number relation proofs for quotient integers can require a lot of reordering.

````
Now the remaining comm4. There should be 4! = 24 instances

Just filling each next available letter, column by column, then duplicating:

---a
---b
---c
---d

->

--ba
--ca
--da

--ab
--cb
--db

--ac
--bc
--dc

--ad
--bd
--cd

->

dcba
cdba

dbca
bdca

cbda
bdca

dcab
cdab

dacb
adcb

cadb
acdb

dbac
bdac

dabc
adbc

badc
abdc

cbad
bcad

cabd
acbd

bacd
abcd
````

2026-12-15 Wk 51 Tue - 18:33 +03:00

We should also start with comm3, so `3! = 6`. Because we can narrow targetting, all comm4 problems starting with `a` are really instances of comm3, with a narrower target. This is the same for comm3 starting with `a`, then it's just a narrower target using comm.

````

--a
--b
--c

->

cba
bca

cab
acb

bac
abc
````

Removing the comm2 due to starting with `a`,

````
cba
bca
cab
bac
````

````
dcba
cdba
dbca
bdca
cbda
bdca
dcab
cdab
dacb
cadb
dbac
bdac
dabc
badc
cbad
bcad
cabd
bacd
````

Not sure if there's an easy way to skip specifying those 18. Of course we can use shifts and do many shifts, but it will then distract more in the proofs that use these.

2026-12-15 Wk 51 Tue - 19:00 +03:00

The above had 2 `bdca`s.

~~That should be `bdda`, it seems we made a typo here:~~

````
dcba
cdba

dbca
bdca

cbda
bdca
````

The pattern should be

````
--ba
--ba

--ca
--ca

--da
--da
````

the last though was `--ca`.

--/ 2026-12-15 Wk 51 Tue - 19:35 +03:00

`bdda` would be a code violation though. Missing a c, repeating d. It should be `bcda`.

--/

2026-12-15 Wk 51 Tue - 19:07 +03:00

I will also name these theorems so that what doesn't change gets an `s`. So `cba` is `csa`, because  it shares the middle with the identity `abc`.

2026-12-15 Wk 51 Tue - 19:22 +03:00

Also I made a mistake. Our operator is left associative, so we can only *freely* narrow from the right, now the left. So a problem `xyzd` be reduced to a problem `xyz`, but not `axyz` to `xyz` without inverting the associations.

````
cba
bca
cab
acb
bac
abc

-> (-2)

cba
bca
cab
acb
````

````
dcba
cdba
dbca
bdca
cbda
bcda
dcab
cdab
dacb
adcb
cadb
acdb
dbac
bdac
dabc
adbc
badc
abdc
cbad
bcad
cabd
acbd
bacd
abcd

-> (-6)

dcba
cdba
dbca
bdca
cbda
bcda
dcab
cdab
dacb
adcb
cadb
acdb
dbac
bdac
dabc
adbc
badc
abdc
````
