---
title: "An injection set that matches the O3 all-sky burst search"
date: 2026-12-31 08:00:00
summary: >-
  To compare agents with expert analysis, the LIGO side now uses the published
  O3 all-sky search for short bursts as its reference. I built a new set of
  simulated signals with that search's 15 waveforms and amplitude range, and
  started writing it into O3 detector data.
---

> **Correction (31 December).** The set described in this post was discarded before any data was kept. Checking the search's own injection code showed that the Gaussian pulses were a factor of the square root of two too wide and that the white-noise bursts were a different waveform from the one the search used. The corrected set, built on the public strain release, is described in [the next post]({{ '/projects/agentic-ligo/updates/2026-12-31-datasets-v1/' | relative_url }}). The waveform figure below shows the discarded version.
{: .callout}

> **Summary.** The expert reference for bursts is the [O3 all-sky short-burst search](https://arxiv.org/abs/2107.03701). Its sensitivity table lists 15 waveforms. A new injection set uses exactly those waveforms over the same amplitude range, placed into the second half of O3. Writing the data is running now.
{: .callout}

## What the O3 search measured

For each waveform the search reports the amplitude at which half the signals are found at one false alarm per 100 years. The amplitude is the root-sum-square strain, hrss. The waveforms are:

| Family | Waveforms | Polarization |
|---|---|---|
| Gaussian | widths 0.1 ms and 2.5 ms | linear |
| Sine-Gaussian | 70 Hz (Q 3 and 100), 235 Hz (Q 100), 554 Hz (Q 8.9), 849 Hz (Q 3), 1304 Hz (Q 9), 1615 Hz (Q 100), 2000 Hz (Q 3), 2477 Hz (Q 8.9), 3067 Hz (Q 3) | circular |
| White-noise burst | 100 to 200 Hz, 250 to 350 Hz, 750 to 850 Hz, each 0.1 s long | random |

## The new set

- The same 15 waveforms, with circular sine-Gaussians and linear Gaussians as in the paper.
- Amplitudes spread evenly in log hrss from 5e-23 to 4e-21, the range of the paper's amplitude grid.
- Random sky positions and polarization angles, at random times about two minutes apart, only where both LIGO detectors have data.
- About 78,000 signals in total, roughly 5,200 per waveform, before removing those that fall outside usable data.

{% include figure.html src="/assets/img/ligo/2026-12-31/o3paper_waveforms.png" alt="The 15 injected waveforms" caption="The 15 waveforms, plus and cross polarizations, at hrss 1e-21 (white-noise bursts at a middle amplitude)." %}

{% include figure.html src="/assets/img/ligo/2026-12-31/o3paper_hrss.png" alt="Amplitude distribution and published sensitivities" caption="Left: amplitudes are flat in log hrss. Right: the amplitude range of the new set (band) against the O3 search's published 50% amplitudes for the second half of O3 (points). All are inside the range, so efficiency curves reach their plateau." %}

## What is next

- Check the finished data: counts of usable signals, stretches with bad data, and the exact hrss of each white-noise burst.
- Run the expert search, Coherent WaveBurst with the O3 settings, on the same data with about 2,000 years of time-shifted background, and check that it reproduces the published numbers before using it as the reference.
- Make a matching set in the first half of O3 for agents to develop on.
- A binary black hole task with an existing machine-learning search as its reference may follow.
