# One Line, One Excuse — make.fun entry (round 3)

![make.fun competition](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)
![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/ifulchina-ops/one-line-one-excuse-r3/rank.svg)
![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/ifulchina-ops/one-line-one-excuse-r3/reward.svg)

Entry for the make.fun competition
[One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000):
one funny sentence, at most 200 characters, excusing why a game studio
delayed its biggest game yet again. A judge model compares the entries
two at a time and keeps the one that works better as a funny, believable
excuse.

## The entry

`main.ts` is the whole program: it writes the entry's single sentence to
`/output/entry.txt` and refuses to write anything that would fail the
gate (UTF-8, 1–200 characters, not only whitespace, one line).

The sentence (round 3):

> We're delaying again because our NPCs filed HR complaints after the
> same playtester killed them 400 times, and Legal won't let us ship
> until every grievance is heard.

Round 1's line (NPCs greeting players by name, home address, and
childhood trauma) scored 674321, #39 of 1941 with paid places at the
top 8. Round 2 (NPCs quitting over an unannounced nerf) scored 560559,
#264 of 2333, and the entries around it show the NPC-labor trope is
crowded. Round 3 keeps the proven method — a concrete count, a specific
absurd collective action, a closing twist where the studio is beaten by
its own creation — and moves the mechanism from quitting to process:
formal HR complaints, and a Legal department that will not let the game
ship until every grievance is heard.

## Run it locally

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, deterministic: every run writes the same
bytes.

## License

0BSD — see [LICENSE](LICENSE).
