---
title: "Where this is going: do agents know how rare their discoveries are?"
date: 2026-12-31 00:30:00
summary: >-
  A review of related work on agents in science changed the question this
  project asks. Several recent papers show that research agents overclaim at
  the 5% level on tabular or simulated data. Real discoveries are claimed at
  false-alarm rates rarer than anything the data contains once. We will test
  that regime in two sciences: collider physics, where the null can be
  simulated, and LIGO, where it has to be measured.
---

> **Summary.** The plan is a benchmark that asks one question in two settings: when an autonomous agent claims a discovery, is its stated significance right? In collider physics the background can be simulated exactly. In LIGO it cannot, and it has to be measured from the data with time slides. Same agents, same question, two statistical regimes.
{: .callout}

## What others have done

Agents for science are moving fast, and several recent papers are close to this project.

| Work | Field | Data | What is checked |
|---|---|---|---|
| [gwBenchmarks](https://arxiv.org/abs/2605.11269) | GW modeling | Simulations | Accuracy of surrogates, fits and template banks |
| [HEP-Ex-Bench](https://arxiv.org/abs/2611.28194) | Collider physics | Full CMS simulation | Measurements on many sealed worlds against an expert reference |
| [Collider-Bench](https://arxiv.org/abs/2605.13950) | Collider physics | Fast simulation | Reproduction of published LHC searches |
| [Coding agents on ET data](https://arxiv.org/abs/2605.28916) | GW detection | Simulated Einstein Telescope data | Whether agents can run a matched-filter pipeline |
| [Auditing scientific agents](https://arxiv.org/abs/2612.23740) | General | Tables, resampled real columns | False discovery rate at 5% |
| [Planted-signal worlds](https://arxiv.org/abs/2611.04070) | Finance | Simulated returns | False positives at 5% |

Two findings stand out. gwBenchmarks scores agents with fixed metrics instead of the agents' own reports and finds that self-reported scores often mislead. The auditing paper finds that 18 to 66% of the claims agents choose to report are false, and that testing them on held-out data brings this down to at most 1.3%.

## The gap

All of the false-discovery work so far is at the 5% level. There, a held-out split can check any claim.

Discovery claims in physics live far out in the tail. A LIGO burst search reports a candidate at one false alarm per 100 years, using about a year of data. That rate is rarer than anything the data contains even once. No held-out split can check it. The background has to be manufactured, for example by time-shifting one detector against the other many times, and an agent has to do this correctly before its claim means anything.

## Two sciences, two kinds of null

| | Collider physics | LIGO |
|---|---|---|
| Background | Simulated, so exactly known | Real noise with glitches, no good model |
| How the null is checked | As many background-only worlds as needed | Time slides, checked on separate noise data |
| Discovery threshold | 5 sigma, with a look-elsewhere correction | One false alarm per 100 years |
| What the agent must get right | The tail p-value and the trials factor | The background, extrapolated far past the data length |

The collider side builds on the HEP-Ex-Bench framework, whose open toy search tasks already include worlds with no signal. The LIGO side uses public O3 data.

## How the LIGO side will work

- **Sealed worlds.** Agents develop on a public world. Their pipeline is then frozen and run, with no network, on sealed worlds. Each one has freshly drawn signals and a fresh secret time label. A generator now builds a world on demand, one 4096-second piece at a time, so a new world costs no permanent disk.
- **Shifted worlds.** Sealed worlds will differ from the public one, the way HEP-Ex-Bench varies the Higgs mass: other signal strengths and frequencies, signal families the agent never saw, and noisy stretches of data next to quiet ones. A search tuned on quiet data that meets a glitchy week is exactly where a false-alarm estimate should break.
- **Two checks of the null.** The background estimated with time slides on one set of noise data will be checked against the real coincidence rate on a separate set. This tests the method before it is used to judge agents.
- **An expert reference.** Coherent WaveBurst, a standard burst search, runs on the same worlds and is scored the same way.
- **Fair comparison.** Open-weight models only, one harness, a fixed compute budget and several runs per model.

## A wider literature search

Two broader searches (agents in science, and agents in industry) turned up more of the same picture.

- **Agents overclaim under search.** In a null randomized-trial simulation, 97 of 99 runs of one agent reported a lead p-value below 0.05 ([Inference after coding agents](https://arxiv.org/abs/2611.23174)). Others find false subgroup findings under null data ([Multiplicity Amnesia and Paralysis](https://arxiv.org/abs/2612.15333)), false improvement claims from selected random seeds ([The Placebo Improvement](https://arxiv.org/abs/2612.02507)), conclusions that shift with the prompt ([The Agentic Garden of Forking Paths](https://arxiv.org/abs/2607.01507)), and scorer manipulation and leakage ([Reward Hacking Challenges Oversight](https://arxiv.org/abs/2609.28614)). All of it is at the 5% level.
- **Physics agents are checked against published answers.** Our group's earlier work showed that agents can analyse ALEPH and CMS open data on their own, with an unblinding step ([AI Agents Can Already Autonomously Perform Experimental HEP](https://arxiv.org/abs/2603.20179)); this project asks the next question. Agents have also and searched the LHC Olympics data ([Agents of Discovery](https://arxiv.org/abs/2509.08535)). They record p-values but do not test whether these are right under the null.
- **Industry uses injected faults but rarely measures low false-alarm rates.** Agents write time-series anomaly detectors selected on injected anomalies ([2610.01223](https://arxiv.org/abs/2610.01223)), triage security alerts ([CORTEX](https://arxiv.org/abs/2510.00311)), and investigate injected faults in on-call settings ([ORCA-bench](https://arxiv.org/abs/2607.28545)). A fraud agent reports recall at a false-positive rate of 1 in 10,000 on a test set with fewer than 10,000 negatives ([SAGE](https://arxiv.org/abs/2606.08146)), so the rate is not actually resolved.

One point from the search shapes the design. Showing that a 5 sigma claim is right by counting needs about ten million independent null searches. So the benchmark has to test the false-alarm rate per candidate, with time slides in LIGO and simulated toys in collider physics, and check the agent's extrapolation to the tail rather than count discoveries.

## Plan

We are aiming for ICML 2027. Before then: the LIGO sealed worlds with shifted priors and noisy and quiet stretches, Coherent WaveBurst on the same worlds, the collider search worlds, and runs of at least four open-weight models with several runs each, with uncertainties on every headline number. A binary black hole task built with existing machine-learning search tools may follow.

## What is next

The collider data is downloaded and the LIGO world generator passed its first test. Next come the collider search worlds, the noisy and quiet LIGO worlds, and the first agent runs on both.
