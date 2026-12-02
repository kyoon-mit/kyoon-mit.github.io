---
title: "v2: the autoencoder fix did not work"
date: 2026-12-02 01:30:00
summary: >-
  v2 retrained only the autoencoder, on clean noise with a sharper score. It
  still finds no signals, and the reason is the input, not the training.
---

> **Summary.** v2 kept the v1 CNN and retrained the autoencoder with the three fixes from the [v1 update]({{ '/projects/agentic-ligo/updates/2026-12-01-v1-trained-models/' | relative_url }}). None of three bottleneck widths learned anything useful, and over the full dataset its false-alarm rates are no longer honest. An autoencoder on whitened strain is the wrong tool; the next one will work on time-frequency maps.
{: .callout}

## Results

Efficiency at a false-alarm rate (FAR) of 1/week, H1-L1 coincidence:

<div class="table-scroll" markdown="1">

| Search | O3a | Validation blocks | FAR honest? |
|---|--:|--:|---|
| M0, excess power | 0% | 0% | no |
| M1, CNN (same weights as v1) | 27.9% | 28.0% | yes |
| M2, autoencoder v2 | 0% | 0% | no |

</div>

On the validation blocks, with background noise and glitch windows together, the new autoencoder detected 0.01% of signal windows at a false-positive rate of 10⁻³ for every width and every epoch. Against clean noise alone the best width reached 0.23%.

## Why

Whitened detector noise is, by construction, close to white Gaussian noise, which cannot be compressed. An autoencoder therefore cannot reconstruct the noise either, and its error is close to the noise power everywhere. A burst at the SNRs that matter (5 to 10) adds only a small amount of power on top, so the reconstruction error is a weak, broadband energy detector, worse than excess power. Rescaling, the scoring window and the bottleneck do not change this.

## Next (v3)

- A CNN that sees H1 and L1 together, so it learns the coincidence itself.
- A CNN on time-frequency (Q-transform) maps, where a burst is a compact shape.
- An autoencoder on the same maps, where noise has structure to learn and a burst is localized.
- A glitch classifier used as a veto, and a fusion of the searches' scores.
- More scores in each report: efficiency per waveform family, the SNR at which half the injections are found, efficiency across the full range of FARs, and compute cost.
