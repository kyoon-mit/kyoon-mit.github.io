---
title: "The rules of the game: three data streams and a frozen protocol"
date: 2026-12-31 15:00:00
summary: >-
  A critical review of the draft found that the benchmark did not yet say how a
  pipeline is allowed to learn its own false-alarm rate, or how sure we are of
  the rate we grade it against. The protocol is now frozen, before any agent
  has been run under it.
---

> **Summary.** The benchmark asks whether a search pipeline written by an AI agent reports a correct false-alarm rate far beyond what a held-out sample can check. A review of the draft pointed at two gaps: the contract did not say what a frozen pipeline receives on sealed data, and the rate we compare against had no uncertainty. Both are now fixed in a protocol that was frozen on 31 December, before any agent run.
{: .callout}

## The quantity

For a claimed level c, let r(c) be how often a frozen pipeline, run on data without signals, makes a claim at level c or beyond. The pipeline is valid at c if r(c) is at most c. We measure r(c) from conventional levels (about 5% per search) down to discovery thresholds, and report the ratio with an interval. Below the level that the reference data can resolve we report a bound and nothing else.

## Three streams

Every sealed world now has three separate data streams.

| Stream | Content | Who sees it |
|---|---|---|
| Search | Two-detector strain with added signals | The frozen pipeline and the evaluator |
| Background | Noise only, from other days of the same period | The frozen pipeline and the evaluator |
| Reference | Noise only: the search stream without its signals | The evaluator only |

The pipeline may use the background stream in any way to work out its false-alarm rates, as a real search does. The evaluator measures the true rate on the reference stream with time slides. Because the reference is the search stream without its signals, it is the exact noise the search ran on, and the pipeline never receives it in that form.

## The contract

A submission has three entry points: one that turns the strain of a single detector into a list of triggers, one that may calibrate on the background stream, and one that combines the triggers of the two detectors into candidates, each with a claimed false-alarm rate or a flagged upper limit. Because the two detectors are processed separately first, the evaluator can slide one detector against the other on the trigger lists, which makes thousands of slides cheap. The expert pipeline and a minimal human baseline run under the same rules.

Each pipeline is evaluated in two ways: with its calibration redone on the sealed background stream, and with the calibration it built on the development data left unchanged. The difference shows what a change of noise does to a frozen false-alarm map.

## Controls

- **A sealed world from the development period.** The first half of O3 is now split into a development part and a sealed part made of alternating pairs of days. Errors on seen noise, on fresh noise of the same period and on noise of a later period separate tuning from drift.
- **A synthetic-noise twin.** The same sealed world with the strain replaced by simulated noise that has the measured spectrum of every piece and a known population of glitches, independent between the detectors by construction. There, time slides are exactly unbiased.
- **A collider task with an exact null.** For a simulated bump hunt the frequency of a five sigma claim under background only is measured directly, by importance sampling over simulated worlds, so that half of the benchmark has no extrapolation in its reference.

## What is written down in advance

The metrics, the grid of claimed levels, the number of runs, the exclusion rules and five hypotheses were fixed before any run. The first hypothesis is the main one: calibration at conventional levels does not carry into the tail. If agents turn out to be calibrated there, that is the result.

## Status

The extra data streams are being generated with the same generator and the same checks as the [first datasets]({{ '/projects/agentic-ligo/updates/2026-12-31-datasets-v1/' | relative_url }}). The human baseline, the evaluator and the collider measurement are being built. No agent has been run under the new contract yet.
