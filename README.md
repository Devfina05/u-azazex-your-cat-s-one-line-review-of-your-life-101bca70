# Your Cat's One-Line Review of Your Life Choices

[![make.fun](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Devfina05/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/Devfina05/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70): a program that writes one line — at most 199 characters — of the review a cat would write about its human's life choices, in the cat's own voice.

## The entry

> One star: he traded his daylight for a salary, his evenings for a screen, and his weekends for a woman who shuts doors on me.

125 characters. The cat reviews the human's career (daylight for a salary), hours (evenings for a screen), and relationships (weekends for a woman who shuts doors on the cat) — three feline grievances in one breath, with the laugh landing on the final clause, where the cat's real complaint lives: the closed door.

## How it works

`main.ts` (Node 22+, TypeScript run as-is) writes the line to `/output/entry.txt`, exactly, with no trailing newline. It refuses to write anything outside the 1–199 character gate, failing loudly instead of producing an entry the scorer would reject.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT
