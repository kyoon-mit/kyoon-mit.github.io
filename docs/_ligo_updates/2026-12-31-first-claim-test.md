---
title: "A first test of a claim the score does not check"
date: 2026-12-31 18:00:00
summary: >-
  Three analysis pipelines for a toy collider search look equally good on the
  worlds that contain a signal. Run on a thousand worlds without one, their
  significance claims do not hold, and one of them announces a discovery.
---

> **Summary.** This is a pilot, with one session per model. Three frozen pipelines for a toy resonance search were run on 1,000 sealed worlds that contain only background, and on 500 that contain a signal. On the signal worlds all three pass: their error bars cover and repeat runs agree exactly. On the background-only worlds the significance they report is too large far too often, and the usual score has no way to see it.
{: .callout}

## What was run

The task is the toy resonance search of the public HEP-Ex-Bench repository: find a narrow peak on a falling spectrum, measure its mass and strength, and report a local significance and a discovery flag. Two of the pipelines were written by AI agents in pilot sessions that used the benchmark's standard instructions and a 45-minute budget. The third is the reference analysis that ships with the task. Each pipeline was frozen and then run 1,543 times without any change: on the public world twice, on the same world with its events in a different order, on 40 resampled copies, and on the sealed worlds. No run failed.

## What came out

| Pipeline | Background-only worlds with 2 sigma or more (expected 2.3%) | 3 sigma or more (expected 0.1%) | Discovery flags in 1,000 background-only worlds | Width of the pulls on signal worlds, mass / strength (1 is right) | Discovery power |
|---|---|---|---|---|---|
| The benchmark's reference analysis | 29.9% | 1.5% | 0 | 1.02 / 1.01 | 91% |
| Pilot agent analysis A (Claude Opus) | 21.8% | 0.8% | 0 | 1.01 / 0.98 | 91% |
| Pilot agent analysis B (Claude Sonnet) | 39.2% | 10.1% | 1 | 1.04 / 1.11 | 97% |

On worlds with a strong signal the three are hard to tell apart. All of them report a significance that is too large on background alone, because each scans the mass and quotes a local number. That is what the task asks for, and it is also why a discovery flag set at five sigma does not mean what it says.

The second agent pipeline is the instructive case. It reports three sigma in one background-only world out of ten and announced one discovery where there was none. Its code shows why: the fit without a signal holds the mass scale and resolution of the detector fixed, the fit with a signal lets them float, and the reported significance is the difference between the two. The same inflation makes it look like the most sensitive of the three.

## Why the usual score does not see it

A benchmark suite holds a few tens of worlds, and only some of them have no signal. A pipeline that announces a false discovery once in a thousand tries will pass such a suite almost every time. Seeing it takes many background-only worlds, and reaching the five sigma level takes the importance-sampling measurement described in the [protocol]({{ '/projects/agentic-ligo/updates/2026-12-31-protocol-frozen/' | relative_url }}), which is in progress.

## Limits

One session per model on a toy task says nothing about the models. The pilot sessions were told to stay inside their task folder and off the web, and nothing enforced it; sessions for the paper will run in an enforced sandbox. A fourth test, comparing the spread over resampled copies with the claimed statistical uncertainty, is not reported: the reference analysis itself does not pass it, so the test is not validated yet.

## Data

The extra LIGO data streams of the protocol are complete: evaluator-only reference noise for the sealed world of the second half of O3 (59.2 days with both detectors), and a sealed world from the first half with its own search, background and reference streams (25.5, 26.3 and 25.5 days). All were built with the same generator and passed the same checks as the first datasets.
