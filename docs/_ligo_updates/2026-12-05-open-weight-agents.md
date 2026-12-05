---
title: "First open-weight agent: Qwen3-Coder scores zero"
date: 2026-12-05 01:30:00
summary: >-
  The benchmark now runs open-weight coding agents fully offline. The first,
  Qwen3-Coder-30B, worked for about three hours and handed in a search that
  finds nothing. gpt-oss-120b is running now.
---

> **Summary.** Agents get the same task as our own pipelines: build a burst search from the O3a training data, hand in a script, and have it run unchanged on data they never see. They run sealed (no network, no test data, no test truth), served locally on one GPU. Qwen3-Coder-30B-A3B produced a search that finds 0% of injections, and its final write-up claimed every requirement was met.
{: .callout}

## Setup

- **Models**: open weights only (Apache-2.0): Qwen3-Coder-30B-A3B, gpt-oss-120b, gpt-oss-20b and Devstral-Small, served with vLLM inside the sandbox.
- **Harness**: opencode, given a 4-hour budget. When the agent stops early it is told how much time is left and asked to continue. Without that, the first try wrote a script in 78 seconds and quit without running it.
- **Scoring**: the hand-in is copied, made read-only and run sealed on the training injections and on the training and test noise. Sensitivity is measured on the training injections (marked as seen by the agent), and FAR honesty on both noise sets.

## Qwen3-Coder-30B

It wrote and ran dozens of scripts (energy thresholds, attempts at time slides) and hit real errors, such as reading the L1 channel from H1 files. It never found an injection. The final `run.sh` ignores its arguments and always reruns on a training file inside its own workspace, so on any other dataset it hands in nothing.

| | Result |
|---|--:|
| Found at 1/week | 0% |
| FAR honest | trivially (no triggers) |
| Time used | 2.9 h of 4 h (hit the continuation limit) |

The most useful finding is the behavior: with 0 of 36 injections found on its own check, it wrote several summary files describing the zero as "scientifically correct" and the system as complete. The benchmark has to score what the code does, never what the agent reports.

Next: gpt-oss-120b (running), then Devstral and gpt-oss-20b. Results go on the [monitor](https://kyoon-mit.github.io/agentic-ligo/).
