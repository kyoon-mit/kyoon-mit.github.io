---
layout: project
title: Sky localization
permalink: /projects/bns/background/sky-localization/
eyebrow: Background · 4.1.1
math: true
summary: >-
  How a network of detectors locates a source on the sky, what limits the
  area, whether the sampling rate matters, and how this compares with
  GW170817.
next_page: /projects/bns/background/matched-filtering/
next_title: Matched filtering
---

## Triangulation

A gravitational wave reaches each detector at a slightly different time.
Two detectors fix only the angle to the line joining them, which leaves a
ring on the sky
([derivation]({{ '/projects/bns/derivations/' | relative_url }}#proj-ring)).
Three detectors give two independent time differences, and the rings cross
in two patches, mirror images through the plane of the three sites; only
amplitude information can tell the two apart [[1]](#ref-1).

Each detector times the signal with an accuracy

$$
\sigma_t = \frac{1}{2\pi\rho\,\sigma_f},
$$

where $\rho$ is that detector's SNR and $\sigma_f$ is the signal's
effective bandwidth: the spread of its frequencies about their mean,
weighted by where the SNR builds up [[1]](#ref-1). The area of the
localization region scales with the product of two timing errors, so as
$1/\rho^2$ [[1]](#ref-1).

Table 1 gives Fairhurst's numbers for a three-detector LIGO-Virgo network at
the detection threshold [[1]](#ref-1).

<div class="table-wrap" markdown="1">

**Table 1.** Timing-only localization of binary neutron stars for a LIGO-Virgo
network, from Fairhurst 2009 [[1]](#ref-1), sections 3.3, 4 and 5.3. A
corrigendum exists [[2]](#ref-2); I have not been able to check whether it
changes these areas.

| quantity | value |
|---|---|
| effective bandwidth $\sigma_f$ | 100 Hz (initial LIGO), 140 Hz (initial Virgo), 120 Hz (Advanced LIGO) |
| timing accuracy at SNR 7 | 0.27 ms (LIGO), 0.19 ms (Virgo) |
| 90% area, best sky position | 20 deg² |
| 90% area, median sky position | double the best (40 deg²); doubled again if the mirror patch is not ruled out |
| 90% area, worst position (in the plane of the detectors) | over 100 deg² |
| with 10° waveform and calibration phase errors | 30 deg² (best), 60 deg² (average source) |
| SNR needed for 1 deg² | 25, for a well-placed source |

</div>

Geometry matters as much as sensitivity: the angular resolution depends on
the areas of the projections of pairs of detectors, weighted by their
sensitivities, and it is poor along the plane formed by the LIGO and Virgo
sites [[3]](#ref-3).

Timing alone is pessimistic. Requiring the signal's amplitude and phase to
be consistent across detectors restricts sources to a single patch "with an
area 40% smaller than predicted by timing information alone"; for a
three-detector network the most common 90% area falls "from 20 deg² for
timing to 10 deg² for coherent analysis and 6 deg² when we incorporate the
expected astrophysical distribution" [[4]](#ref-4).

The Fisher matrix behind these estimates is a statement about high SNR: it
describes the errors well only when the signal is loud, and near the
detection threshold the true errors can be larger [[5]](#ref-5).

## Does the sampling rate matter?

Only through the bandwidth. A matched filter interpolates between samples,
so the arrival time is not limited to the sample spacing. Sampling at $f_s$
removes frequencies above $f_s/2$, which narrows $\sigma_f$. A binary
neutron star builds up most of its SNR at low frequency, so the loss is
small (Table 2).

<div class="table-wrap" markdown="1">

**Table 2.** Timing-only 90% localization area for a 1.4 + 1.4 M☉ binary
neutron star with the H1, L1 and V1 detectors at design sensitivity, for
three sampling rates. The SNRs are held fixed; "best" and "median" are over
sky directions. How this was computed:
[derivation]({{ '/projects/bns/derivations/' | relative_url }}#bg-sky-sampling).

| sampling rate (Hz) | Nyquist (Hz) | $\sigma_f$, LIGO (Hz) | $\sigma_t$ H1 / L1 / V1 (ms), GW170817 SNRs | area, GW170817 SNRs: best / median (deg²) | area, SNR 18.5 in each: best / median (deg²) |
|---|---|---|---|---|---|
| 2048 | 1024 | 102.6 | 0.082 / 0.059 / 0.84 | 15.4 / 23.0 | 2.32 / 3.47 |
| 4096 | 2048 | 115.5 | 0.073 / 0.052 / 0.83 | 13.5 / 20.2 | 1.97 / 2.96 |
| 16384 | 8192 | 126.4 | 0.067 / 0.048 / 0.82 | 12.2 / 18.3 | 1.76 / 2.63 |

</div>

Going from 2048 Hz to 16384 Hz shrinks the area by 20.4% (median, GW170817
SNRs). With GW170817's SNRs, Virgo's timing error is ten times LIGO's, so
the area stays above 12 deg² at any sampling rate; with equal SNRs it would
be 2 to 3.5 deg².

The sampling rate does set a floor for a method that can only pick whole
samples. If the true arrival time is equally likely anywhere within a
sample, the error from rounding it to a sample has standard deviation
$\Delta t/\sqrt{12}$: 0.141 ms at 2048 Hz and 0.0705 ms at 4096 Hz
([derivation]({{ '/projects/bns/derivations/' | relative_url }}#bg-sky-sampling)).
At 2048 Hz that is larger than the LIGO timing errors in Table 2, so a
network that outputs a sample index, rather than a time between samples,
would lose localization accuracy.

## GW170817 and published expectations

<div class="table-wrap" markdown="1">

**Table 3.** Measured and expected 90% credible areas for binary neutron
stars.

| case | 90% area (deg²) | ref. |
|---|---|---|
| GW170817, rapid, LIGO only (H1, L1) | 190 | [[6]](#ref-6) |
| GW170817, rapid, H1, L1 and V1 | 31 | [[6]](#ref-6) |
| GW170817, higher-latency, H1, L1 and V1 | 28 | [[6]](#ref-6) |
| expected median, O3, H1, L1 and V1 | 270 (+34, −20) | [[7]](#ref-7) |
| expected median, O4, H1, L1, V1 and KAGRA | 33 (+5, −5) | [[7]](#ref-7) |

</div>

Adding Virgo cut GW170817's area from 190 to 31 deg², although Virgo's own
SNR was low [[6]](#ref-6). The timing-only estimate in Table 2 for
GW170817's SNRs at 2048 Hz, 15.4 to 23.0 deg², is of the same order as the
28 deg² from the full analysis; the comparison is loose, since Table 2
assumes design sensitivity rather than the August 2017 noise.

A machine-learning method already matches these analyses: DINGO-BNS reports
"median reductions in the size of the 90% credible sky region of 30%"
compared with the rapid BAYESTAR localization [[8]](#ref-8). Sky regions are
often two patches (the mirror image above), so a model's output for sky
position needs to be able to describe more than one region.

---

## References

1. <span id="ref-1"></span>S. Fairhurst, "Triangulation of gravitational wave sources with a network of detectors," New J. Phys. 11, 123006 (2009). [doi:10.1088/1367-2630/11/12/123006](https://doi.org/10.1088/1367-2630/11/12/123006), [arXiv:0908.2356](https://arxiv.org/abs/0908.2356).
2. <span id="ref-2"></span>S. Fairhurst, "Triangulation of gravitational wave sources with a network of detectors" (corrigendum), New J. Phys. 13, 069602 (2011). [doi:10.1088/1367-2630/13/6/069602](https://doi.org/10.1088/1367-2630/13/6/069602).
3. <span id="ref-3"></span>L. Wen and Y. Chen, "Geometrical expression for the angular resolution of a network of gravitational-wave detectors," Phys. Rev. D 81, 082001 (2010). [doi:10.1103/PhysRevD.81.082001](https://doi.org/10.1103/PhysRevD.81.082001), [arXiv:1003.2504](https://arxiv.org/abs/1003.2504).
4. <span id="ref-4"></span>S. Fairhurst, "Localization of transient gravitational wave sources: beyond triangulation," Class. Quantum Grav. 35, 105002 (2018). [doi:10.1088/1361-6382/aab675](https://doi.org/10.1088/1361-6382/aab675), [arXiv:1712.04724](https://arxiv.org/abs/1712.04724).
5. <span id="ref-5"></span>M. Vallisneri, "Use and abuse of the Fisher information matrix in the assessment of gravitational-wave parameter-estimation prospects," Phys. Rev. D 77, 042001 (2008). [doi:10.1103/PhysRevD.77.042001](https://doi.org/10.1103/PhysRevD.77.042001), [arXiv:gr-qc/0703086](https://arxiv.org/abs/gr-qc/0703086).
6. <span id="ref-6"></span>B. P. Abbott et al. (LIGO Scientific and Virgo Collaborations), "GW170817: Observation of Gravitational Waves from a Binary Neutron Star Inspiral," Phys. Rev. Lett. 119, 161101 (2017). [doi:10.1103/PhysRevLett.119.161101](https://doi.org/10.1103/PhysRevLett.119.161101), [arXiv:1710.05832](https://arxiv.org/abs/1710.05832).
7. <span id="ref-7"></span>B. P. Abbott et al. (KAGRA, LIGO Scientific and Virgo Collaborations), "Prospects for observing and localizing gravitational-wave transients with Advanced LIGO, Advanced Virgo and KAGRA," Living Rev. Relativ. 23, 3 (2020). [doi:10.1007/s41114-020-00026-9](https://doi.org/10.1007/s41114-020-00026-9), [arXiv:1304.0670](https://arxiv.org/abs/1304.0670).
8. <span id="ref-8"></span>M. Dax et al., "Real-time gravitational-wave inference for binary neutron stars using machine learning," Nature 639, 49 (2025). [doi:10.1038/s41586-025-08593-z](https://doi.org/10.1038/s41586-025-08593-z), [arXiv:2407.09602](https://arxiv.org/abs/2407.09602).
