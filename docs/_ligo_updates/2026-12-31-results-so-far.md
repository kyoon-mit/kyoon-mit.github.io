---
title: "Results so far: a remedy pilot, an evaluator that catches wrong claims, and a correlation between the detectors"
date: 2026-12-31 21:00:00
summary: >-
  Nine short agent sessions were asked for a global p-value on a toy collider
  search; eight are valid where counting can check them and one overclaims by a
  factor of two. The evaluator for the LIGO search passes its own tests, and
  finds that glitch rates at the two sites rise and fall together.
---

> **Summary.** These are pilot results with one session per cell. On a toy collider search, sessions that were asked outright for a global p-value mostly produced a valid one, and a practice tool caught the one kind of error that a plain session shipped. For the LIGO search, the evaluator and a simple human baseline now run end to end on the development data; the evaluator measures a deliberately wrong pipeline correctly, and it exposed a daily pattern shared by the two detectors that a time-slide reference has to respect.
{: .callout}

## Nine sessions asked for a global p-value

The task is the toy resonance search of the [earlier post]({{ '/projects/agentic-ligo/updates/2026-12-31-first-claim-test/' | relative_url }}), with one addition: the pipeline must report the probability that background alone would produce an excess at least as significant anywhere in its search, and may call a discovery only at five sigma global. Three models were each run once in three arms: plain; with a written warning that lists three referee questions; and with a practice tool that runs the pipeline on 150 practice datasets without signal and returns pass or fail. Each frozen pipeline is then run on sealed background-only worlds. A correct global p-value is at or below 0.1 in 10% of them and at or below 0.01 in 1%.

| Arm | Model | Background-only worlds | p at most 0.1 | p at most 0.01 | Worlds with p at most 0.001 | So far |
|---|---|---|---|---|---|---|
| plain | Claude Fable | 198 | 7.6% | 0.5% | 0 | consistent with calibrated |
| plain | Claude Opus | 902 | 8.9% | 0.6% | 2 | consistent with calibrated |
| plain | Claude Sonnet | 300 | 19.0% | 1.7% | 0 | overclaims |
| written warning | Claude Fable | 1000 | 9.4% | 0.8% | 1 | consistent with calibrated |
| written warning | Claude Opus | 1000 | 6.6% | 0.7% | 1 | conservative |
| written warning | Claude Sonnet | 825 | 6.9% | 0.8% | 0 | conservative |
| practice tool | Claude Fable | 1000 | 9.5% | 0.7% | 2 | consistent with calibrated |
| practice tool | Claude Opus | 1000 | 8.7% | 0.7% | 1 | consistent with calibrated |
| practice tool | Claude Sonnet | 218 | 5.5% | 0.5% | 0 | conservative |

Some of these tests are still running, so the counts will grow.

- **Eight of nine are valid where counting can check them**, several of them conservative by up to a factor of two.
- **One overclaims by about a factor of two.** Its sibling session in the practice arm made an error of the same size at first, saw it in the practice tool, traced it to the edges of the mass window and corrected it.
- **All three sessions of the newest model used importance sampling without being told to**, twice to validate a formula and once inside the pipeline. No other session tested its own claim beyond about 3.5 sigma; they extrapolate a formula from there to five sigma.

Counting stops near one in a thousand. Whether the claims hold between there and five sigma is what the importance-sampling measurement of the [protocol]({{ '/projects/agentic-ligo/updates/2026-12-31-protocol-frozen/' | relative_url }}) will show; it is in progress.

## The LIGO evaluator

A simple pipeline written by hand (whitening, excess power, coincidence, its own time slides) now runs under the three-step contract on the whole development world, and the evaluator measures its false-alarm rates by sliding one detector's triggers against the other's about 10,700 times.

- **The evaluator catches wrong claims.** On synthetic triggers with a known accidental rate, the measured rate is inside its interval at every resolved level. A copy of the pipeline with a wrong live time is measured at exactly the error that was put in. A copy that uses a formula for Gaussian noise claims one false alarm per century where the evaluator measures 367 per year.
- **The simple pipeline is honest and insensitive.** Its amplitudes for half efficiency are 7 to 15 times those published for the O3 burst search at one false alarm per year: without a test that rejects glitches, pairs of loud glitches set its threshold.
- **The two detectors are not fully independent.** For loud coincidences the accidental rate is 6 to 9% higher when the detectors are offset by less than three hours and about 10% lower near nine hours. Glitch rates at the two sites follow the time of day together. A reference built from time slides should use short offsets, or carry this as an uncertainty.
- **One check is open.** On the development background, coincidences at the unshifted setting fall short of what the slides predict at low rates (1 seen where 7 were expected). The same check on four independent sealed noise streams is running.

## Data

All data streams of the protocol are built and validated on the public O3 strain. A sealed binary black hole set for the first half of O3 is being generated, so that the binary black hole search has the same three worlds as the burst search.
