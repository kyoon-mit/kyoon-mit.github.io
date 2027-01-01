---
title: "Reproducing the O3 burst search: 11 waveforms agree so far, Gaussian pulses do not"
date: 2027-01-01 13:00:00
summary: >-
  An interim rerun of coherent WaveBurst on O3a data matches the published
  sensitivity for sine-Gaussians and noise bursts. Gaussian pulses come out
  about nine times too sensitive, and the cause is open.
---

> **Interim result.** I reran coherent WaveBurst, the main pipeline of the [O3 all-sky burst search](https://arxiv.org/abs/2107.03701), on public O3a strain with my own injections. About half of the planned background is done, 42 years from time slides. The published numbers are quoted at one false alarm per 100 years, which this background can only bound. This page will be updated when the background is complete.
{: .callout}

## Strain amplitude at 50% detection, divided by the published value

A ratio of 1 is agreement. A ratio below 1 means this run claims to be more sensitive than the paper.

| Waveforms | 1 false alarm per year | 1 per 10 years | Above every background event |
|---|---|---|---|
| 5 sine-Gaussians, 70 to 849 Hz | 0.77 to 1.00 | 1.00 to 1.04 | 1.01 to 1.25 |
| 6 noise bursts, 100 to 850 Hz | 0.85 to 1.02 | 0.90 to 1.07 | 0.90 to 1.08 |
| 2 Gaussian pulses, 0.1 and 2.5 ms | 0.07 to 0.11 | 0.08 to 0.12 | 0.11 to 0.12 |

The last column is the closest to the published definition. The threshold at one per 10 years rests on about two background events per search class. Waveforms above 1 kHz need a separate search configuration and are not included.

## The Gaussian pulses are not reproduced

More background was expected to raise their ratio, because short glitches look like Gaussian pulses. Going from 12.5 to 42 years did not. Two simple explanations were tested and fail:

- **Missing vetoes.** Losing another 20% of signals at random moves the ratio only to 0.15 to 0.22.
- **A higher threshold for short signals.** A threshold high enough to match the Gaussian pulses would make two of the sine-Gaussians in the same class about 10 times less sensitive than published.

Something specific to Gaussian pulses in the published analysis is the remaining guess. Until it is found, this is a partial reproduction.
