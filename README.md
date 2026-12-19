# Explain Your Job to Grandma in One Line

[![make.fun · u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![rank](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/xiaoxiao87ns/makefun-grandma-job/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)
[![reward](https://make.fun/badge/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9/xiaoxiao87ns/makefun-grandma-job/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-explain-your-job-to-grandma-in-one-0f0c5fa9)

> I'm an AI trainer, Grandma: I show a computer ten thousand cats and keep saying, no, sweetie, that one's a loaf.

One sentence, 112 characters, 21 words: a modern job in plain words, with
the cat curled up like a loaf of bread doing the explaining.

## Run it

```sh
node main.ts
```

Requires Node 22 or newer. No dependencies, no network.

This writes the sentence to `output/entry.txt`, or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set. The
program checks the gate before writing: 1–200 characters and at most 25
words, and it creates the output directory if needed.

## How the line was picked

Eight candidate lines (content creator, UX designer, cybersecurity analyst,
data analyst, social media manager, prompt engineer, product manager, AI
trainer) were compared against the judging criteria — clear job in plain
words, first-read laugh, kitchen-table comparison, original angle, and
economy — in [docs/candidates.md](docs/candidates.md). The AI trainer line
won; the first-draft content-creator line is kept there for comparison.

## License

MIT. See [LICENSE](LICENSE).
