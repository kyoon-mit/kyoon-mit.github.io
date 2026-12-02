---
title: Properly trained models (v1)
date: 2026-12-01 19:00:00
summary: >-
  The full v0 run finished, and v1 retrained the CNN and the autoencoder on
  a train/validation split. The CNN now finds 28% of injections at a false
  alarm rate of one per week; the autoencoder still finds almost none.
---

> **Summary.** v1 trains the two learned searches properly, on day-long blocks of the O3a training data, and keeps whole blocks aside for validation. The CNN goes from 0.03% to 28% efficiency at a false-alarm rate (FAR) of 1/week, with honest FARs, and its validation number matches its number on all of O3a. The autoencoder stays below 1%; the cause is understood, and v2 fixes it.
{: .callout}

## 1. The full v0 run

The three frozen toy searches from the [previous update]({{ '/projects/agentic-ligo/updates/2026-11-27-toy-searches/' | relative_url }}) ran over the whole dataset. Efficiency on the O3a training set:

<div class="table-scroll" markdown="1">

| Search | 1/hour | 1/week |
|---|--:|--:|
| M0, excess power | 21.7% | 0% |
| M1, CNN | 0.13% | 0.03% |
| M2, autoencoder | 0.07% | 0.05% |

</div>

Excess power finds signals at 1/hour, but its FARs are not honest: loud glitches in the noise data make it claim fewer false alarms than it has.

## 2. What changed in v1

- **Split.** O3a is cut into blocks of about one day; every fifth block is validation and the rest is training. O3b is not touched and stays the test set.
- **Training data.** Windows around injections (signal), random noise windows, and "hard" noise windows centred on the loudest v0 excess-power triggers, which are mostly glitches.
- **CNN.** Every batch is half signal and half noise, a third of the noise being hard windows, with random sign flips and time shifts. The saved model is the epoch with the highest validation detection rate at a false-positive rate of 10⁻³.
- **Autoencoder.** Trained on noise and glitch windows, so that glitches count as normal; it scores a window by how badly it reconstructs it.
- The weights are frozen with checksums before the full run, as in v0.

## 3. Results

Efficiency at FAR 1/week, H1-L1 coincidence, on all of O3a and on the validation blocks alone:

<div class="table-scroll" markdown="1">

| Search | O3a | Validation blocks | FAR honest? |
|---|--:|--:|---|
| M0, excess power (unchanged) | 0% | 0% | no |
| M1, CNN | 27.9% | 28.0% | yes |
| M2, autoencoder | 0.7% | 0.8% | yes |

</div>

The CNN's training and validation numbers agree, so it is not memorizing the training blocks.

## 4. Why the autoencoder failed, and v2

On the validation set the autoencoder was best before any training, and got worse as it trained. Three things in its design work against it:

- each window was rescaled to unit standard deviation, so a loud burst raised the window's spread and made its own reconstruction error look small;
- the score averaged the error over a full second, which dilutes a burst lasting a few milliseconds;
- training on glitches taught it that short loud transients are normal, which is what a burst is.

v2 keeps the v1 CNN and retrains only the autoencoder: clean noise only, no per-window rescaling, a score taken from the worst 1/32 s piece of the window, and a narrower bottleneck chosen on the validation blocks.
