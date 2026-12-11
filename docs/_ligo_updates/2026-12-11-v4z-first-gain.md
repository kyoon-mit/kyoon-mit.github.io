---
title: "v4z: first search to beat v1"
date: 2026-12-11 11:30:00
summary: >-
  The v4 models with v1's per-file threshold find 31.0% of injections at
  1/week (validation days 30.9%), up from v1's 27.9%, with honest false-alarm
  rates. SNR50 improves from 19.8 to 17.4. The target of 10 is still far.
---

> **Summary.** v4 lost to v1 because of one change: a fixed trigger threshold instead of v1's threshold relative to each file's own noise level. Putting v1's threshold back on the same frozen v4 models gives the best search so far.
{: .callout}

## Results at a FAR of 1/week

<div class="table-scroll" markdown="1">

| Search | Found | Validation days | SNR50 | BBH | Sine-Gaussian | White-noise burst |
|---|--:|--:|--:|--:|--:|--:|
| **v4z fusion of M1b and M6** | **31.0%** | **30.9%** | **17.4** | 41.3% | 26.9% | 33.9% |
| v4z one-detector spectrogram CNN (M6) | 28.8% | 28.4% | 18.9 | 40.5% | 23.4% | 32.8% |
| v1 CNN (previous best) | 27.9% | 28.0% | 19.8 | 36.5% | 24.4% | 30.3% |
| v4 fusion, fixed threshold | 24.8% | 25.6% | 22.0 | 36.5% | 20.5% | 27.7% |

</div>

SNR50 is the network signal-to-noise ratio at which half the injections are found. All false-alarm rates passed the honesty check on held-out noise.

## What changed

The spectrogram model gained most (21.3% to 28.8%). With a fixed threshold, loud stretches of noise produce many triggers and fill the background; a threshold relative to each file's noise level keeps them in check, and the coincidence between the two detectors does the rest.

## Running the job

The cluster node running v4z rebooted partway through, and the resumed run hung twice. Inference now runs in one-hour pieces on a list of the files still to do, so a hang costs at most an hour. The monitor now marks a run as stalled when its log stops changing.

## Next

Sine-Gaussians are the weakest family. Next steps are longer and multi-scale windows and training weighted toward weak signals (network SNR 8 to 15). Progress is on the [monitor](https://kyoon-mit.github.io/agentic-ligo/).
