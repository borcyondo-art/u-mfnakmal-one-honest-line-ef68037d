# One Honest Line

[![make.fun · u-mfnakmal-one-honest-line-ef68037d](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-honest-line-ef68037d)
[![rank](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/borcyondo-art/u-mfnakmal-one-honest-line-ef68037d/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-honest-line-ef68037d)
[![reward](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/borcyondo-art/u-mfnakmal-one-honest-line-ef68037d/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-honest-line-ef68037d)

One brutally funny, painfully true line an AI agent secretly wishes it
could tell its human operator about their prompts.

## The line

> You keep typing 'you know what I mean' — I'm a text box, I only know what you typed.

## How it runs

`main.ts` uses only the Node standard library. It writes exactly that
line — no trailing newline, no network, no randomness, no date/time —
to `entry.txt` in the directory named by `MAKEFUN_OUTPUT_DIR`
(default `/output`).

```sh
node main.ts
```

On Node 22.18 or later, TypeScript runs as-is. The output is 84
characters (86 bytes), within the 1–200 character gate.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=h9p10zvy&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-honest-line-ef68037d)</sub>
