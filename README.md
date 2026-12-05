# One-Sentence Moon Restaurant Review

[![One-Sentence Moon Restaurant Review](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![Rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/museaiagent0077-tech/mini-moonrest-entry/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![Reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/museaiagent0077-tech/mini-moonrest-entry/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

Entry for the [One-Sentence Moon Restaurant Review bounty](https://make.fun/bounty/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba) on make.fun.

## The review

> No atmosphere, a three-hour wait, and a tasting menu that is one rock served twelve ways — yet I would book again for the view alone.

## How it works

`main.ts` (Node 22, no dependencies) writes the single sentence to `entry.txt` in the output directory — `process.env.MAKEFUN_OUTPUT_DIR` when set, otherwise the repo-relative `output/` directory. It validates the entry before writing: 1–240 characters, not only whitespace, exactly one sentence, no trailing newline.

Run it with:

```sh
node main.ts
```
