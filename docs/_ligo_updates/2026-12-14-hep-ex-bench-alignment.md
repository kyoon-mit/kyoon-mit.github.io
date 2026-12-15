---
title: "Lining up with HEP-Ex-Bench"
date: 2026-12-14 21:30:00
summary: >-
  We adopted the scoring and evaluation conventions of HEP-Ex-Bench where they
  fit a search: a score relative to a reference, uncertainty bands, graded
  honesty penalties, an evaluation contract with a self-check, and session
  outcomes. By sensitive volume-time, v4z finds 150% as many signals as v1.
---

> **Summary.** HEP-Ex-Bench ([arXiv:2611.28194](https://arxiv.org/abs/2611.28194)) evaluates agents by freezing the pipeline they build and rerunning it on many sealed datasets ("worlds") with hidden truths, scoring it against an expert reference. This benchmark is meant to become a gravitational-wave task in that framework, so we brought our scoring and agent harness in line with it. The burst dataset works well as the public training world; as the sealed test it needs more, smaller worlds with varied hidden settings.
{: .callout}

## A score relative to a reference

The paper reports each analysis as a percentage of an expert reference on the same worlds. For a search, the natural analogue is **sensitive volume-time**: weighting each injection so the set behaves like sources spread uniformly in space, then counting what is found at the chosen false-alarm rate. A ratio of 50% means the reference finds as many signals in half the observing time. Dishonest false-alarm rates multiply in a penalty, scored like the paper's goodness-of-fit term instead of pass or fail.

<div class="table-scroll" markdown="1">

| Search | Found at 1/week (68% band) | SNR50 (band) | Relative to v1 |
|---|--:|--:|--:|
| **v4z fusion** | **31.0%** (30.7 to 31.2) | **17.4** (17.2 to 17.6) | **150%** (147 to 153) |
| v4z spectrogram CNN | 28.8% (28.5 to 29.0) | 18.9 (18.7 to 19.1) | |
| v1 CNN | 27.9% (27.6 to 28.1) | 19.8 (19.6 to 20.0) | 100% |

</div>

The bands come from resampling the one-day blocks of data. The volume ratio is far larger than the 3-point efficiency gain because v4z's gains are on weak, distant signals, which is where most of the volume is. v1 is a stand-in reference; the expert reference for burst searches is coherent WaveBurst, as in the published all-sky searches.

## A contract for agents

All four open-weight agents so far failed on the interface, not on physics. Following the paper:

- **Evaluation contract:** a fixed entry point, output format, and limits on time, memory and submission size. The size limit also rules out shipping a copy of the public detector data, which could otherwise be subtracted to reveal the injections.
- **Self-check:** a script the agent runs that executes its pipeline exactly as the evaluation will, on a small training sample. It is tested on correct and deliberately broken submissions.
- **Outcome of each session:** *scored*, *no result* (crash, time or memory limit) or *rule violation* (contract broken). On the [monitor](https://kyoon-mit.github.io/agentic-ligo/): Qwen3-Coder and Devstral were rule violations, both gpt-oss runs no result.
- **Prompt tiers:** P0 states the task, P1 adds physics context, P2 an expert plan.
- **Neutral names:** sealed datasets are renamed at evaluation, so a pipeline cannot treat injection and noise data differently by name. A machine-learning search challenge (MLGWSC-1) found searches whose false-alarm behaviour differed between the two kinds of file.

A new gpt-oss-20b session with the contract and self-check is running now.

## The burst dataset as a sealed-world benchmark

As the public world it is strong: real O3 noise with real glitches, separate injection and noise days from the same epochs, and signal classes held out of training. As the sealed test it is a single world, with the same amplitude ranges as training, no detector calibration errors, and file layouts that tell injection data from noise data. We will propose to EM, who built it, a set of many small sealed worlds instead, each with hidden settings: injection rate (some with no signals at all), amplitude range, signal mix, and a calibration error applied to the injected signals. The generator already supports most of this through its configuration.

## Next: binary black holes

The first BBH task we propose is parameter estimation: each sealed world holds a binary black hole merger in real noise with hidden masses, spins, distance, sky position and calibration error. The agent reports posteriors, scored by the probability they give the true values relative to a standard Bayesian analysis (Bilby) on the same worlds. That is the paper's own scoring rule. A BBH search task would come after.
