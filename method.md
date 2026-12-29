# Building BlackIce
Jeffery Dee · Independent research · October 13 to November 4, 2026

## How to read the data

This is a retrospective of one AI-assisted software project. I reconstructed the chronology from Git commit times and retained session records. The kit contains public summaries only. No source conversations, account identifiers, provider receipts, target data, internal paths or application code are included.

Run `node verify.mjs` after extracting all files into one folder. Only Node built-ins are used. This compares the CSV files with research.json and recalculates the article figures. It cannot validate the private records or reproduce model responses.

## Measurement

* evaluations.csv covers three batches, V2 through V4, on October 28 and 29. Each used 12 attempts with DeepSeek V4 Pro through OpenRouter. The submission contract determined eligibility before reviewers rated individual criteria. Invalid attempts stayed in the validity and cost denominators where applicable. Cost per valid response equals the entire batch charge divided by the number of eligible responses.
* Input is uncached. The recorded total adds input, output, reasoning and cacheRead as separate ledger fields. Cache share divides cacheRead by input plus cacheRead. The estimatedUSD field records pre-run estimates. billedUSD sums the provider-linked charges for finalized requests before rounding. Other costs and the separate $5 budget incident are excluded. The advertised rates did not reproduce provider charges, so I do not claim dollar savings.
* differences.csv contains all 19 disputed pairs. Labels and questions are editorial summaries. The two ratings retain their original categories. The agreement denominator is paired criteria on eligible replies, not attempted replies. There can be several criteria per reply. Agreement measures consistency, not correctness.
* V3 included exposure to both introductory briefs. In V4 reviewers could see some package metadata. Neither reported seeing hidden outcomes. No scores were changed after comparison. No matched post-exposure scoring pass or completed held-out result was established.
* timeline.csv covers October 29 in Eastern daylight time. The first entry is the review closeout, followed by ten commits, then five selected events from the conversation. Elapsed time is not labour time.
* recovery.csv describes the November 4 single-host synthetic drill. Three sets of 10,000 items plus one worker interruption fixture. Recovered items are part of the inventory. The timer stopped with work pending. Concurrent local testing affected load. This was not a production benchmark.

## Interpretation

The versions varied in instructions and evaluation rules. Each sample is small. The counts support descriptive comparisons only. My account of management effort and knowledge transfer is informed by personal recollection. I did not measure time saved or a causal effect of reviewer exposure.