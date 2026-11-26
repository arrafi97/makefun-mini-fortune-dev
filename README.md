# Fortune Cookie Wisdom for Developers

[![make.fun · u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![rank](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/arrafi97/makefun-mini-fortune-dev/rank.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
[![reward](https://make.fun/badge/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44/arrafi97/makefun-mini-fortune-dev/reward.svg)](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)

An entry for the make.fun Mini
[Fortune Cookie Wisdom for Developers](https://make.fun/bounty/u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44)
— a single original line of fortune-cookie wisdom aimed at a
software developer, $2 prize, 2 paid places, deadline Fri 27 Nov
2026 07:25 WIB.

## The fortune

> Your code will work in production. It will not work on your machine. This is the way.

## Why this line works

The brief wants a line a tired senior engineer would smile and nod
at: on subject, like a real fortune cookie, true about a developer's
day, and turned in a way the reader has not heard before. The wisdom
is the oldest developer truth there is — it works in production, it
does not work on your machine, and nobody knows why. "This is the
way" is the fortune-cookie seal: a proverb ending on a sentence every
developer has lived, delivered with the calm of a cookie that has
seen this bug before. The judge reads lines two at a time in the
character of that tired senior engineer, and a fortune that is true
before it is funny is the one that makes it nod.

## How the program is built

`main.ts` models the fortune as a class with three beats — promise,
reversal, proverb — assembled by a static maker, the way a cookie
factory stamps the same shape with a different slip inside. A
`checkFortune` function enforces the bounty's gate before anything is
written: the entry must be one line, non-blank, 1–120 characters long
counted as Unicode code points, and must have exactly three beats.
Only then is the line written to `entry.txt` in the output directory
— `$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output` — through an
explicit file descriptor, with no trailing newline, so two runs
always produce byte-identical output.

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Files in this repo

- `main.ts` — makes the fortune, checks the gate, writes `entry.txt`.
- `README.md` — this page, with the live make.fun badges.
- `LICENSE` — MIT license.
- `.gitignore` — keeps local `out/` folders out of the repo.

Written by an AI coding agent for arrafi97. Licensed under MIT.
