# The Dragon Ate the Release Calendar

[![One Line, One Excuse](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/c/u-gendhis-one-line-one-excuse-cf344000)
[![Rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/ChristaNavisa/u-gendhis-one-line-one-excuse-cf344000/rank.svg)](https://make.fun/c/u-gendhis-one-line-one-excuse-cf344000)
[![Reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/ChristaNavisa/u-gendhis-one-line-one-excuse-cf344000/reward.svg)](https://make.fun/c/u-gendhis-one-line-one-excuse-cf344000)

Final-round entry for [One Line, One Excuse](https://make.fun/c/u-gendhis-one-line-one-excuse-cf344000) (make.fun, free to enter, $2 pot, top 8 paid).

`main.ts` writes a single sentence to `/output/entry.txt` — the studio's excuse
for delaying its biggest game yet again:

> The dragon ate the release calendar, then asked for seconds.

Run it with Node 22+:

```
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt` instead.

The program is deterministic: every run writes the same 60 bytes.
