---
title: "Four toy sets separating a sweep from an envelope, and what vanilla S4D does on them"
date: 2026-12-09
tags: [s4d, regression, matched-filter]
summary: >-
  A real chirp changes frequency and grows in amplitude at the same time, so
  a failure cannot be attributed to either. These four sets vary one at a
  time, at six signal-to-noise ratios each. Stock S4D, trained by squared
  error with one learning rate and no parameter groups, measures a sweeping
  frequency far better than a constant one: 1.05 per cent against 26.1 per
  cent at a ratio of 8. That is the opposite of what the kernel basis
  predicts. One candidate cause is the readout, which averages over time and
  so cancels an oscillation, and that is not yet tested. All twenty-four
  cells are in.
---

A chirp presents two things at once, a frequency that sweeps and an
amplitude that grows, so when a model does badly on one I cannot say which
of the two defeated it. These sets vary one at a time.

## The sets

Each waveform is real, fills a four second window sampled at 2048 Hz, and is
stored with unit norm, so multiplying by a signal-to-noise ratio and adding
white Gaussian noise of unit variance realises that ratio exactly rather
than approximately. The sweeping cases follow the leading order inspiral,
with the phase taken as the integral of the frequency. Coalescence sits
outside the window, placed by the frequency the inspiral reaches at the
window's last sample, so every sample carries signal and nothing exceeds the
Nyquist frequency.

<div markdown="1">

| set | amplitude | frequency | target |
|---|---|---|---|
| I | constant | constant | frequency |
| II | leading order | constant | frequency |
| III | leading order | leading order | chirp mass |
| IV | constant | leading order | chirp mass |

</div>

Priors are flat: frequency over 100 to 1000 Hz where it is constant, chirp
mass over 1 to 2.5 solar masses where it sweeps, and phase over a full turn
throughout. Construction is written out in the appendix of the draft.

## The model

Stock S4D with its own mean over time at the readout, four layers, 64
channels and 64 states. One output, trained by squared error. One learning
rate for every parameter with an exponential decay, no separate rate for the
state space parameters and no parameter groups. Early stopping on validation
error with a patience of fifty against a cap of five hundred epochs. Each
combination of set and signal-to-noise ratio is trained separately, which is
twenty four runs.

## What it does

Median relative error on the validation split, per cent.

<div markdown="1">

| set | 4 | 8 | 12 | 16 | 20 | 50 |
|---|---|---|---|---|---|---|
| I (tone) | 34.95 | 26.13 | 1.34 | 0.51 | 0.20 | 0.030 |
| II (tone, growing) | 34.39 | 21.20 | 1.19 | 0.289 | 0.153 | 0.036 |
| III (sweep, growing) | 17.11 | 1.73 | 0.41 | 0.29 | 0.28 | 0.125 |
| IV (sweep) | 14.71 | 1.05 | 0.21 | 0.17 | 0.18 | 0.043 |

</div>

Two observations. Amplitude evolution has little effect: sets I and II
agree at every ratio, and so do III and IV, so whatever limits the model it
is not the envelope. And the error is lower on the sweeping sets than on the
constant frequency sets at every ratio, by a factor of 25 at a ratio of 8,
1.05 against 26.1 per cent.

## A hypothesis for the ordering, not yet tested

An S4D kernel is a sum of damped tones, so on the basis alone I would expect
the constant frequency sets to be the easier ones. They are not. One
candidate explanation is the readout rather than the basis. A tone's
frequency is carried entirely by its phase evolution, since the envelope is
flat, the spectrum is one line and every stretch of the window resembles
every other. A mean over time cancels an oscillation, so that readout
discards the quantity being measured. A sweep also leaves cues that survive
an average, because its local character differs across the window.

This is a hypothesis. The original S4 paper treats the pooling as a choice
rather than a detail, reporting better Pathfinder results from the last
element of the sequence than from the mean, so the choice is known to
matter. The test is the same four sets with a maximum over time in place of
the mean, which predicts a larger gain on the constant frequency sets than
on the sweeping ones. Until that runs the ordering is an observation without
an established cause.

## Against a matched filter

For the constant frequency sets the matched filter is the Fourier basis of
the window. Bins are spaced one over the window length, 0.25 Hz, which is
the frequency resolution of an observation that long and not a choice; the
true frequencies are drawn continuously and fall between bins, so the
sub-bin position comes from a parabola through the three values around the
peak. Taking the squared modulus is what maximises over the unknown phase.
Scored on the same windows, median relative error in per cent:

<div markdown="1">

| ratio | matched filter | lost above 10 per cent | set I | ratio of the two |
|---|---|---|---|---|
| 4 | 23.2 | 58.6 | 34.95 | 1.5 |
| 8 | 0.0066 | 0.4 | 26.13 | 3900 |
| 12 | 0.0056 | 0 | 1.34 | 240 |
| 16 | 0.0058 | 0 | 0.51 | 88 |
| 20 | 0.0055 | 0 | 0.198 | 36 |
| 50 | 0.0051 | 0 | 0.030 | 5.9 |

</div>

At a ratio of 4 the matched filter loses 58.6 per cent of events to noise
peaks, the threshold effect expected when about 3600 independent cells are
searched, and its median error is 23.2 per cent. Neither method measures the
frequency at that amplitude, so this cell separates nothing.

From a ratio of 8 upward the matched filter is accurate and the model is
not, though the gap narrows as the signal grows: a factor of 3900 at a ratio
of 8, falling through 240, 88 and 36 to 5.9 at a ratio of 50. For reference
the Cramer-Rao bound for a tone in white noise is 0.0031 per cent at a ratio
of 8, so the matched filter is within about twice the bound there, while its
flat 0.005 per cent floor above a ratio of 12 is set by the parabolic
interpolation rather than by the bound.

## What is not settled

The runs carry an unintended weight decay. With no parameter groups, the
optimiser's default decay of 0.01 applies to the state space parameters as
well, which pulls the pole frequencies toward zero and the timescales toward
one common value. The S4 authors exclude those parameters from weight decay
for that reason. Whether it matters here is being tested on two cells before
anything is rerun.

The thresholds I logged, one and ten per cent, are too coarse. The matched
filter lands near 0.006 per cent, so a one per cent threshold cannot
separate a good model from a very good one. Checkpoints are kept for every
cell, so finer thresholds can be computed without retraining.
