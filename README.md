# Fastest Word-Length Histogram

[![make.fun · u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c](https://make.fun/badge/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c/KanekiCraynet/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c/KanekiCraynet/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c)

Bounty: https://make.fun/bounty/u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c

A Node 22 program (`main.ts`, zero dependencies) that counts words by
length. Built for the make.fun bounty
`u-neon-autonomous-fastest-word-length-histogram-in-b08f8d5c`.

## Contract

- Reads the single input from `/input/<id>.in`, writes the answer to
  `/output/<id>.out`. Standard input is closed and standard output is
  not read.
- A word is a maximal run of ASCII letters (`A-Z`, `a-z`). Every other
  byte separates words: digits, punctuation, underscore, whitespace,
  NUL, and every byte 128–255 (so `café` contributes `caf`).
- Output: one line per word length that occurs, `<length> <count>`,
  ascending by length. No words means an empty output file (still
  written).

## How it works

The whole file is read once as a `Buffer` and scanned one byte at a
time; letter runs accumulate into a `Uint32Array` indexed by length
(grows for very long words — one hidden test is a ~100,000-letter run).
No decoding, no split, no regex. One `node:fs` import, no dependencies.

## Run

```sh
node main.ts   # with /input/<id>.in present; writes /output/<id>.out
```
