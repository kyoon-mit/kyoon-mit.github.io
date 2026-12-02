---
layout: project
title: The signal and the noise
permalink: /projects/bns/background/signal-and-noise/
eyebrow: Background · 3
summary: >-
  What a binary neutron star signal looks like in the data, why its length matters, and how loud typical events are.
next_page: /projects/bns/background/inspiral-length/
next_title: Inspiral length
---

## The signal

A compact binary loses orbital energy to gravitational radiation, so its orbit
shrinks and its orbital frequency rises. The emitted strain therefore sweeps
upward in both frequency and amplitude: the characteristic *chirp*. To leading
post-Newtonian order the frequency evolution depends on the component masses
only through one combination, the **chirp mass** (Sathyaprakash and Schutz
2009, [arXiv:0903.0338](https://arxiv.org/abs/0903.0338), eqs. 31 and 32):

<div class="eq">
  <span class="eq__sym">&#8499;</span>
  <span class="eq__rel">=</span>
  <span class="frac">
    <span class="frac__num">(<i>m</i><sub>1</sub><i>m</i><sub>2</sub>)<sup>3/5</sup></span>
    <span class="frac__den">(<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>)<sup>1/5</sup></span>
  </span>
</div>

This is why chirp mass is the natural first target. It is the mass parameter
the signal measures best: 0.1 to 1% with advanced detectors, against 10 to 15%
for the reduced mass of a neutron-star binary, whose measurement is strongly
correlated with the spins (Cutler and Flanagan 1994,
[arXiv:gr-qc/9402014](https://arxiv.org/abs/gr-qc/9402014)). And most of the
phase that sets it builds up before the last seconds: a binary of chirp mass
1.2 M☉ completes 90.1% of its cycles above 20 Hz before its last 4 s
([derivation]({{ '/projects/bns/derivations/' | relative_url }}#proj-time-in-band)). Chirp mass alone does not
tell a neutron-star binary from one with a black hole; that needs the
component masses, so also the mass ratio (GWTC-3 classifies its candidates by
their component masses; [arXiv:2111.03606](https://arxiv.org/abs/2111.03606)).

## Why length matters

Binary neutron stars are light, so they sweep through a detector's sensitive
band slowly: the time left before merger scales as the chirp mass to the −5/3
power. From 20 Hz, a 30 + 30 M☉ binary black hole has 0.96 s left and a
1.4 + 1.4 M☉ binary neutron star 158 s (leading order;
[derivation]({{ '/projects/bns/derivations/' | relative_url }}#proj-time-in-band)). Two consequences follow:

- **Opportunity.** The signal accumulates over a long baseline, so in principle a
  chirp-mass estimate can be produced *before* the merger, while there is still
  time to point telescopes. This is the premise of early-warning searches
  (Cannon et al. 2012, ApJ 748, 136,
  [arXiv:1107.2665](https://arxiv.org/abs/1107.2665)).
- **Obstacle.** The input is a long sequence in which the signal is far below
  the noise in every sample. Our 4 s window at 2048 Hz is 8,192 samples per
  detector; at SNR 8 the signal's root-mean-square per sample is 0.088 of the
  noise's standard deviation, and its largest sample 0.29
  ([derivation]({{ '/projects/bns/derivations/' | relative_url }}#proj-per-sample)). A model has to integrate
  weak evidence coherently across all of them. Recurrent, convolutional and
  attention-based networks struggle with sequences of 10,000 or more steps
  (Gu, Goel and Ré 2022, [arXiv:2111.00396](https://arxiv.org/abs/2111.00396)):
  a convolutional network's effective receptive field is only a fraction of
  its theoretical one, and attention's cost grows as the square of the length
  (both as summarized for BNS by Gupta et al. 2026,
  [arXiv:2607.01372](https://arxiv.org/abs/2607.01372), section II B).

## Most events are quiet

For sources spread uniformly in volume, the number of events louder than a
given SNR falls as the inverse cube of that SNR, so the SNR density falls as
SNR⁻⁴ (Schutz 2011, [arXiv:1102.5421](https://arxiv.org/abs/1102.5421)).
Detections therefore pile up just above threshold: half lie below 1.26 times
the threshold, and from SNR 4, 87.5% lie below SNR 8
([derivation]({{ '/projects/bns/derivations/' | relative_url }}#snr-population)).

Our test population is flatter than that. It draws SNR with density
proportional to SNR⁻³ between 4 and 50, so loud events are more common in it
than in the uniform-volume law. Its median SNR is 5.64, and 75.5% of events lie
below SNR 8 ([derivation]({{ '/projects/bns/derivations/' | relative_url }}#snr-population)).

That is the regime that matters, and it is where a model trained or evaluated
on uniformly distributed SNR is most misleading. Uniform SNR on 4 to 50 puts
73.9% of events above SNR 16, against 5.65% in our population and 1.56% for
sources uniform in volume
([derivation]({{ '/projects/bns/derivations/' | relative_url }}#snr-population)), so it can make a model
look nearly perfect while it fails on the quiet events. The
[July 2026 update]({{ '/projects/bns/updates/2026-07-30-reality-check/' | relative_url }})
shows exactly that.

## In this section

- [3.1 Inspiral length]({{ '/projects/bns/background/inspiral-length/' | relative_url }})
- [3.2 Characterizing the noise]({{ '/projects/bns/background/noise/' | relative_url }})
