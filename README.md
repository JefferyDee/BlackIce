# Building BlackIce

[Jeffery Dee](https://jefferydee.com) · [Read the full study](https://jefferydee.com/research/building-blackice)

When two AI reviewers agree, what have they actually established?

I directed the development of BlackIce with AI assistants. I also had to check the reviews they produced. The disagreements often told me more about my scoring rules than the final scores did.

## Start with a disagreement

Open [the 19 disputed ratings](differences.csv) and find Case 04 in version 4. One reviewer gave full credit and the other gave none. Should a limit on collecting new evidence also apply to reading material already available? Decide how you would write that rule before looking at the other cases.

## Follow the evidence

```text
36 attempts  ->  23 eligible responses  ->  152 paired ratings
                                              |          |
                                        133 agreed   19 disputed
```

Each eligible response could receive several ratings. Reviewer agreement measures consistency. I left the disputed ratings intact and [documented why I stopped](timeline.csv).

## Verify the counts

Run with Node.js 22 or newer from the repository root. No packages or API keys are needed.

```sh
node verify.mjs
```

The script compares [the JSON export](research.json) with the CSV files and checks the recorded totals, including 357,948 tokens across three batches. It cannot establish that the reviewers were independent or that either one was right.

[Evaluation batches](evaluations.csv) · [Recovery drill](recovery.csv) · [Method and limitations](method.md)

This repository contains the evidence summaries behind the article. The original application, session transcripts and provider records remain private.
