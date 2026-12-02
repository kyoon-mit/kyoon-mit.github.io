---
layout: project
title: Existing machine-learning methods
permalink: /projects/bns/background/ml-methods/
eyebrow: Background · 4.3
summary: >-
  What a learned model could change, and how current machine-learning methods reach quiet BNS events.
next_page: /projects/bns/related-work/
next_title: Related Work
---

## Where a learned model could help

A neural network moves the expense from inference time to training time. Once
trained, evaluating the network is a single forward pass with fixed cost that
does not grow with the size of any template bank. That reframes the research
question away from "can a network beat matched filtering in absolute accuracy"
(under its own assumptions, matched filtering is already optimal) and toward
more useful questions:

1. How much accuracy does a fixed-cost learned estimator give up, and where in
   the SNR distribution does it give it up?
2. Can the estimator be made to work early, on truncated pre-merger data, where
   the accumulated SNR is low by construction?
3. Does what the model learns in one noise or SNR regime transfer to another, so
   that adapting to a new observing run does not mean starting over?

The [Updates]({{ '/projects/bns/updates/' | relative_url }}) log works through
these empirically. Signals are simulated and injected into real detector noise
from the third observing run, O3 (LIGO, Virgo and KAGRA 2023, open data,
[arXiv:2302.03676](https://arxiv.org/abs/2302.03676)), which keeps the ground
truth exact while exposing the model to real non-stationary noise and
glitches.

## Heterodyning

Machine-learning methods that do reach quiet BNS events, the parameter
estimation of DINGO-BNS (Dax et al. 2025,
[arXiv:2407.09602](https://arxiv.org/abs/2407.09602)) and the AFRAME BNS
search (Gupta et al. 2026, [arXiv:2607.01372](https://arxiv.org/abs/2607.01372)),
**heterodyne** the data first. They multiply its Fourier transform by a phase
factor that cancels the leading-order inspiral phase for an assumed chirp
mass. If the assumption is close, little of that phase is left: a 1% error in
chirp mass leaves 1.64 to 1.69% of it, and the network sees a slowly varying
signal it can integrate over a long window
([derivation]({{ '/projects/bns/derivations/' | relative_url }}#proj-heterodyne)). If the assumption is far off,
the chirp is not removed.

Heterodyning therefore needs a chirp mass close to the true one. DINGO-BNS
takes it from a search trigger, or from a scan over its prior with the
network itself (Dax et al. 2025, supplementary material); the AFRAME BNS
search heterodynes at a grid of 100 chirp masses from 1 to 2.5 M☉ (Gupta et
al. 2026, section II C), so that every chirp mass in that range is within
0.464% of one of them ([derivation]({{ '/projects/bns/derivations/' | relative_url }}#proj-heterodyne)). A model that could estimate the chirp mass directly at
low SNR would need neither. Whether such a model can exist is the open
question this project is organized around.
