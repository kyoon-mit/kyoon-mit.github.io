---
title: "v3: models that see both detectors"
date: 2026-12-02 14:45:00
summary: >-
  Three new models trained on paired H1 and L1 data. The spectrogram CNN is
  the strongest so far; the spectrogram autoencoder failed, and autoencoders
  are dropped. The full run is in progress.
---

> **Summary.** v1's CNN finds 28% of injections at a false-alarm rate (FAR) of 1/week, which is not good enough: a search that found everything above a network SNR of 10 would find about 55%. The main loss is that v1 looks at each detector alone. v3 trains three models on H1 and L1 together. The target from now on is half of each waveform family found by network SNR 10.
{: .callout}

## Models

- **M3, two-detector CNN**: a 1D CNN on H1 and L1 strain side by side, so it can learn that a real signal appears in both within the light-travel time.
- **M4, spectrogram CNN**: a 2D CNN on the log spectrograms of both detectors, where a burst is a compact shape and many glitches have recognizable ones.
- **M5, spectrogram autoencoder**: trained on noise only, scoring how badly it reconstructs a spectrogram.

Training data are paired one-second windows from the same day-blocks as v1. Besides signals and ordinary noise, the background includes H1 and L1 taken from different times (the time-slide background) and glitches present in only one detector, which a coincidence search must reject.

## Training results

Fraction of validation signal windows caught when 1 in 1000 background windows passes:

<div class="table-scroll" markdown="1">

| Model | Caught |
|---|--:|
| M4, spectrogram CNN | 33.5% |
| M3, two-detector CNN | 24.5% |
| M5, spectrogram autoencoder | 0.05% |

</div>

The background here is harder than v1's (it includes slid noise and one-detector glitches), so these numbers are not directly comparable with v1. The autoencoder failed for the third time, now on spectrograms too, and autoencoders are dropped from the benchmark.

## Full run

The first attempt at the full run was killed for running out of memory: frames were loaded faster than the GPU processed them. It now loads a bounded number at a time. The false-alarm rates come from 10 time slides of the noise data. Progress is shown on the [monitor](https://kyoon-mit.github.io/agentic-ligo/).
