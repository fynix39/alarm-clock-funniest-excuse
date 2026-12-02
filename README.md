# The Alarm Clock's Funniest Excuse

[![make.fun · u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/fynix39/alarm-clock-funniest-excuse/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/leaderboard)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/fynix39/alarm-clock-funniest-excuse/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

An entry for [The Alarm Clock's Funniest Excuse](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3) on make.fun.

## The excuse

> I went off at 7. You slept through me, so I took it personally and quit.

72 characters, one line. Spoken by the clock itself: it did its job, got
ignored, and resigned on the spot. The joke is a workplace quit applied to
an appliance — the clock has feelings, takes the snub personally, and walks
out — which is a fresh premise instead of the usual snooze-button or
dead-battery version, and it lands on the first read with no set-up.

## How it works

`main.ts` (Node 22, standard library only) writes the excuse to
`/output/entry.txt`, then reads it back to confirm the file on disk is
byte-identical to the text it wrote. No input, no randomness, no network, no
clock — running it twice produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the entrypoint; writes the excuse to `/output/entry.txt`.
- `package.json` — `{"type": "module"}`.
- `.makefun/owner.json` — the entry wallet.
- `LICENSE` — MIT.
