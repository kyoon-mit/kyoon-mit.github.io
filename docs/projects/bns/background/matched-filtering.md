---
layout: project
title: Matched filtering
permalink: /projects/bns/background/matched-filtering/
eyebrow: Background · 4.2
summary: >-
  The conventional search, and its cost.
next_page: /projects/bns/background/ml-methods/
next_title: Existing machine-learning methods
---

## The conventional approach, and its cost

Production searches use **matched filtering**: correlate the data against a bank
of theoretical waveform templates and look for statistically significant peaks.
This is the optimal filter for a signal of known shape in stationary Gaussian
noise (Creighton and Anderson 2011, *Gravitational-Wave Physics and
Astronomy*, chapter 7; Allen et al. 2012, FINDCHIRP,
[arXiv:gr-qc/0509116](https://arxiv.org/abs/gr-qc/0509116)). Of the four
searches behind the GWTC-3 catalogue, three are matched filters (GstLAL, MBTA,
PyCBC); the fourth, cWB, assumes no waveform, and every O3b candidate it found
with a probability of astrophysical origin above 0.5 was also found above 0.5
by a matched-filter search, except one of instrumental origin (GWTC-3,
[arXiv:2111.03606](https://arxiv.org/abs/2111.03606), section IV).

Its cost grows with the size of the bank. The templates must be spaced closely
enough that every signal is near one, or signals are lost (Owen 1996,
[arXiv:gr-qc/9511032](https://arxiv.org/abs/gr-qc/9511032)), and the cost
grows steeply as detectors become sensitive at lower frequencies (Gabbard et
al. 2018, [arXiv:1712.06041](https://arxiv.org/abs/1712.06041)), where BNS
signals spend most of their time: 84.3% of the time from 20 Hz to merger is
spent below 40 Hz ([derivation]({{ '/projects/bns/derivations/' | relative_url }}#proj-time-in-band)). Searching for BNS
signals in real time means matching the data against "∼ million reference
waveforms", which "requires up to a thousand CPU cores" (Gupta et al. 2026,
abstract). Full Bayesian parameter estimation comes on top: for BNS, the state
of the art cited by Dax et al. 2025
([arXiv:2407.09602](https://arxiv.org/abs/2407.09602)) gives full inference in
two hours.
