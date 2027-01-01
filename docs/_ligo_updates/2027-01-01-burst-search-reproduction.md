---
title: "Reproducing the O3 burst search: 11 waveforms agree so far, Gaussian pulses do not"
date: 2027-01-01 13:00:00
summary: >-
  An interim rerun of coherent WaveBurst on O3a data matches the published
  sensitivity for sine-Gaussians and noise bursts. Gaussian pulses come out
  about nine times too sensitive, most likely because too few loud glitches
  are in the background so far.
---

> **Interim result.** I reran coherent WaveBurst, the main pipeline of the [O3 all-sky burst search](https://arxiv.org/abs/2107.03701), on public O3a strain with my own injections. About half of the planned background is done, 42 years from time slides. The published numbers are quoted at one false alarm per 100 years, which this background can only bound. This page will be updated when the background is complete.
{: .callout}

## Strain amplitude at 50% detection, divided by the published value

A ratio of 1 is agreement. A ratio below 1 means this run claims to be more sensitive than the paper.

| Waveforms | 1 false alarm per year | 1 per 10 years | Above every background event |
|---|---|---|---|
| 5 sine-Gaussians, 70 to 849 Hz | 0.79 to 1.01 | 0.85 to 1.02 | 0.85 to 1.02 |
| 6 noise bursts, 100 to 850 Hz | 0.87 to 1.03 | 0.90 to 1.07 | 0.90 to 1.08 |
| 2 Gaussian pulses, 0.1 and 2.5 ms | 0.06 to 0.11 | 0.10 to 0.11 | 0.10 to 0.11 |

The last column is the closest to the published definition. The threshold at one per 10 years rests on one or two background events per search class. Waveforms above 1 kHz need a separate search configuration and are not included.

## The Gaussian pulses are not reproduced yet

The paper sorts events into three classes, and puts signals with a single oscillation in a class of their own, together with the short glitches called blips. In this run about 90% or more of the recovered Gaussian pulses fall in that class, and so do the loudest background events.

Raising the threshold of that one class from 11 to between 60 and 80 would bring both Gaussian pulses near their published values (ratios 0.65 to 1.5) and leave the other 11 waveforms unchanged. The paper also names blips as the main reason for its weaker Gaussian sensitivity.

This is a likely explanation, not a demonstration. The background so far comes from about 14 days of data, which contain few loud blips, and sliding the same days further does not add new ones. The paper also does not give the exact boundary of the single-oscillation class, so the one used here is my choice, made after seeing the data.

> **Correction, 1 January.** The first version of this page used two classes, following an earlier version of the search settings, and argued that a higher threshold could not explain the Gaussian pulses. With the three classes of the paper, that argument does not hold.
{: .callout}
