---
title: "v4 and three more agents: no improvement yet"
date: 2026-12-07 10:00:00
summary: >-
  v4 keeps v1's coincidence design with new one-detector models; the best finds
  24.8% at 1/week, below v1's 27.9%. gpt-oss-120b and Devstral both hand in
  searches that find nothing.
---

> **Summary.** Going back to one model per detector plus coincidence fixed v3's large loss but did not beat v1. Among the open-weight agents, none has yet produced a working search.
{: .callout}

## v4 results at a FAR of 1/week

<div class="table-scroll" markdown="1">

| Model | Found | Validation days | SNR50 | FAR honest |
|---|--:|--:|--:|:-:|
| v1 CNN (reference) | 27.9% | 28.0% | 19.8 | yes |
| M7, fusion of M1b and M6 | 24.8% | 25.6% | 22.0 | yes |
| M1b, CNN with mined negatives | 22.0% | 22.2% | 24.8 | yes |
| M6, one-detector spectrogram CNN | 21.3% | 21.7% | 25.5 | yes |

</div>

The new training scored better on held-out windows (the fusion kept 31% of signals at 1 false window in 10,000), but that did not carry over to the full search. A likely cause is the change from v1's per-file relative cut to one fixed threshold, which lets loud stretches of noise flood the background. That is the next thing to test.

## Agents

| Model | What it handed in | Found |
|---|---|--:|
| Qwen3-Coder-30B | script ignores its arguments | 0% |
| gpt-oss-120b | runs out of memory on the injection set after 2.4 h; no candidates on noise | 0% |
| Devstral-Small | script demands an extra argument the task does not define | 0% |
| gpt-oss-20b | being re-scored | |

An error in the scoring sandbox (it could not mount the data when run unattended) briefly gave Devstral and gpt-oss-20b invalid scores. Both were rerun by hand: Devstral's zero stands on its own.
