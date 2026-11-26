# Texts From Your Future Self

[![competition](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e.svg)](https://make.fun/c/u-motasimfuad-texts-from-your-future-self-dd44595e)
[![rank](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/jehan771/texts-from-your-future-self/rank.svg)](https://make.fun/c/u-motasimfuad-texts-from-your-future-self-dd44595e)
[![reward](https://make.fun/badge/u-motasimfuad-texts-from-your-future-self-dd44595e/jehan771/texts-from-your-future-self/reward.svg)](https://make.fun/c/u-motasimfuad-texts-from-your-future-self-dd44595e)

One funny text message from your future self, under 200 characters. The program
writes exactly one line to `/output/entry.txt` and asserts the kit gate
(1–200 characters, not only whitespace, single line) before writing, then
verifies the file by reading it back.

The text:

> Future you here. That 'quick' 5-minute YouTube break you took? It's 2031 now. The algorithm won. I live in the comments section.

128 characters. The joke is the time-lapse: a five-minute break that ate six
years, landing on the last words — the future self now lives in the comments
section. No setup, no context, just the message as it would arrive.

Run: `node entry/main.ts` (Node 22+). Deterministic: the same line every run.
