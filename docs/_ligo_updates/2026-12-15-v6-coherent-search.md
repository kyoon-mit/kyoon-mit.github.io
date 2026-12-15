---
title: "A coherent search on the GPU, and what SNR50 of 10 can mean"
date: 2026-12-15 04:45:00
summary: >-
  Re-ranking single-detector triggers (v5) gained little. A new search (v6)
  looks for excess power in both detectors on the same time-frequency tiles
  everywhere, and found 44% of injections at one false alarm per week on a
  pilot, against 31% for the best previous search. A study in ideal noise
  shows which waveforms no search of this kind can find at SNR 10.
---

> **Correction (15 December).** The first version of this post said 46%, with half found at SNR 12. A bug in my code inflated that. The time slides were applied in 1-second steps, while one set of features was looked up at 7-second steps, and the classifier learned the difference. Our scorer caught it: the false-alarm rates came out wrong. The numbers below are the corrected ones.
{: .callout}

> **Summary.** The best full run so far, v4z, finds 31% of the injections at one false alarm per week. Half are found only at a network SNR of about 17. The new search, v6, found 44% on a pilot of six day-blocks, with half found at an SNR of 13. Its full run is in progress. A simulation with ideal noise shows that about a third of the training burst waveforms cannot reach SNR 10 with any search of this kind, so "SNR 10 for every family" needs a better definition.
{: .callout}

## Why v5 was not enough

v5 took loose candidates from either detector, wherever the per-detector neural network saw something, and re-ranked them using how well H1 and L1 agree. On eight day-blocks the best ranking found 35% at one false alarm per week. Ranking the same candidates the old way found 32%, and v5 gained nothing for quiet signals.

The bottleneck turned out to be the trigger, not the ranking. For a signal at network SNR 8 to 10, the weaker detector's network score is at its noise level about half the time. Re-ranking cannot rescue a signal that was never a candidate.

## v6: look at both detectors everywhere

v6 splits both detectors' whitened data into time-frequency tiles:

- 10 window lengths, from 4 milliseconds to 2 seconds;
- bands from 2 Hz to 2 kHz wide, from 10 Hz to 4 kHz.

On each tile it measures the excess power in H1 and in L1. A candidate needs both. For the strongest tile at each moment, it also measures the cross-power between H1 and L1 over the light travel time. That is how strongly the two detectors see the same waveform.

On the GPU this takes about 15 seconds per day of data per time slide. Most of a full pass is now spent reading files. A GPU version of the whitening reproduces the standard one to within a millionth and is 10 to 15 times faster.

## What real noise taught us

In simulated Gaussian noise, energy alone works well. In real detector noise it fails completely. The loudest coincidences in the time-shifted background are long, loud stretches in both detectors that the shifts happen to line up. They are very loud and not coherent at all: the two detectors do not see the same waveform.

So v6 ranks candidates with a classifier trained on injections and time-shifted noise. It uses the energies, the H1-L1 coherence, the lag and phase, the tile shape and frequency, and the per-detector neural-network scores. The classifier that scores a day-block never saw it during training.

| Network SNR | 8-10 | 10-12 | 12-15 | 15-20 | 20-30 | 30-60 |
|---|---|---|---|---|---|---|
| v6 (pilot) | 15% | 36% | 54% | 75% | 83% | 96% |
| v4z (same injections) | 4% | 10% | 23% | 53% | 64% | 85% |

The pilot has only six weeks of background, so the one-per-week threshold is rough. The false-alarm rates are honest: on noise data that was never shifted, the search produces the number of false alarms it claims at every threshold. The full run, with close to a year of background, will settle the numbers.

## What "SNR50 of 10" can mean

The goal has been SNR50 at or below 10 for every waveform family. To see what is possible, we injected every sine-Gaussian and white-noise-burst waveform of the training set into ideal Gaussian noise and ran v6's statistic at one false alarm per day.

About two thirds of the waveforms reach SNR50 at or below 10. The rest cannot, even in perfect noise:

- **The longest, broadest white-noise bursts** (up to 2 seconds by 100 Hz) need SNR 13 to 19.
- **Sub-millisecond sine-Gaussians at 2 to 3 kHz** need SNR 12 to 13.
- **A 14 Hz sine-Gaussian** needs SNR 13.

The reason is basic. A search that does not know the waveform has to collect energy spread over many time-frequency cells. The noise in those cells adds up, and the SNR needed grows roughly as the fourth root of the number of cells.

We will keep SNR50 per waveform and add two things:

- **How close each search comes to this ideal floor**, for every waveform.
- **SNR 10 as the target for the waveforms whose floor allows it.**

That makes "how close to ideal" the headline. It is a number that searches and agents can be compared on.

## Agents

The gpt-oss-20b session with the P2 prompt, which adds an expert plan, used its full four hours. Its hand-in is being evaluated on the sealed datasets. It compares segment times in GPS seconds with trigger times counted from the start of each file. If nothing else goes wrong, it will report no triggers.
