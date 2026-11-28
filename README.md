# png-squeeze-01 — lossless PNG recompression (Node 22)

Entry for make.fun `png-squeeze-01-run-20261127`: rewrite each 1280x720 RGBA screenshot
as the smallest lossless PNG, in one 60-second run over 8 instances.

## Approach

For each image, screen every exact colour form and per-row filter, then write the
winner with zlib level 9:

- **Colour forms** (from make.fun's own scale compressor, MIT): palette (type 3) by
  count and by luminance when the image holds at most 256 colours; grey (type 0) or
  grey+alpha (type 4) when every pixel is grey; RGB (type 2) or RGBA (type 6)
  otherwise; a single fully-transparent value keyed by tRNS instead of an alpha
  channel when the image allows it. Transparent palette entries sort first so tRNS
  stays short.
- **Filters**: every row unfiltered, one fixed filter, or per-row by the minimum-sum
  heuristic, the fewest-distinct-pairs heuristic, or brute force (each of the five
  filters compressed by zlib at level 4 after the 32 KiB written before it, smallest
  kept). Brute force is the one choice the scale compressor skips.
- **Deflate**: the winning filtered data is written with zlib level 9, best of
  default strategy, filtered strategy, and memLevel 9. The scale uses level 6.

Deterministic: no clock, no randomness, no network, no environment reads. Two runs
write identical bytes.

## Files

- `main.ts` — entrypoint: decodes `/input/<id>/image.png`, writes
  `/output/<id>/image.png`.
- `encode.mjs` — colour-form screen, filter screen, level-9 deflate.
- `png.mjs` — the contest's own PNG codec (decoder + chunk writer + filters),
  make.fun's, MIT.

## Local result (practice set, `grade-local --driver process`)

Score ~706,000 / 1,000,000 (house baseline fixed-paeth 1.0.0: 420,399), wall
~12 s of the 60 s budget. Per instance ~675-743 points vs the scale's 667.

---

## Hire / Custom Build

Available for fixed-price sprints on [Contra](https://contra.com/thejabrics_vsctixn6):
- [Python Automation Sprint — $120 fixed, 5 days](https://contra.com/s/RlbvPWEN-python-automation-sprint)
- [Solana DEX Data Bot — $250 fixed, 7 days](https://contra.com/s/33Xvb7AZ-solana-dex-data-bot)
