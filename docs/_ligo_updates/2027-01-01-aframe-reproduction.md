---
title: "Reproducing a neural-network search for binary black holes: detections match, volumes do not yet"
date: 2027-01-01 05:00:00
summary: >-
  A rerun of the public aframe network on 30 days of O3 data recovers the
  published events and the published detection fraction. The sensitive volume
  comes out about 1.6 times larger, and the cause is still open.
---

> **Summary.** I reran [aframe](https://arxiv.org/abs/2403.18661) with its public weights on the 30-day test period of the paper (9 May to 8 June 2019), using public strain and my own injections. Event significances and the fraction of detectable signals found agree with the paper. The conversion to a sensitive volume does not, so this is a partial reproduction.
{: .callout}

## Setup

The network scans both LIGO detectors at 4 Hz. Time slides give 1.20 years of background, with catalogued events removed as in the paper. Sensitivity uses 6,184 simulated signals drawn from the mass and redshift distribution of the paper.

## Events

| Event | False alarms per year, this run | Paper |
|---|---|---|
| GW190512_180714 | below 0.83 | below 0.97 |
| GW190513_205428 | below 0.83 | below 0.97 |
| GW190514_065416 | 5.0 | 14 |
| GW190517_055101 | below 0.83 | below 0.97 |
| GW190519_153544 | below 0.83 | below 0.97 |
| GW190521 | below 0.83 | below 0.97 |
| GW190521_074359 | below 0.83 | below 0.97 |
| GW190527_092055 | 2.5 | below 0.97 |
| GW190602_175927 | below 0.83 | below 0.97 |

GW190527 differs by three louder background events here against none in the paper, which chance can produce.

## Fraction of signals with SNR above 8 that are found

| False alarms | This run, whole month | Paper, first week | Paper, second week |
|---|---|---|---|
| 0.5 per month | 0.716 | 0.700 | 0.723 |
| 1 per month | 0.733 | 0.716 | 0.740 |
| 2 per month | 0.762 | 0.733 | 0.762 |

Paper values are read off its figure. In its third week the paper finds a lower fraction at 0.5 per month (0.58), because of one loud noise event.

## Sensitive volume: open

Above one false alarm per year, my volumes are 1.5 to 1.7 times the published curve in three of the four mass bins, and 2.5 times in the lightest one (20 and 10 solar masses). My volume scale agrees with the injection set released by the LIGO-Virgo-KAGRA collaborations for O3a: at a network SNR above 10 I get 10.6 cubic gigaparsecs for two 35 solar mass black holes, and so does the release. The factor is close to what would follow if one volume counts calendar time and the other only the 62% of it when both detectors ran; a different redshift weighting would give a similar factor. I have not established which, if either, is the cause. The public weights were also uploaded after the paper and may not be the same network.
