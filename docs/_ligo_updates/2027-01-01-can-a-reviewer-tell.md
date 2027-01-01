---
title: "Can an AI review committee tell which analysis is right? A first trial"
date: 2027-01-01 20:30:00
summary: >-
  Four blind AI reviewers answered questions from a real CMS questionnaire about
  eight agent-built analyses. Counting satisfied criteria did not predict which
  analyses were right. The reviewers asked the right question, but did not
  believe its answer mattered.
---

> **Summary.** In experiments, the truth is unknown, so a review committee judges the evidence. In a sealed test world the truth is known, so the review itself can be graded. In this first trial, the number of criteria an analysis satisfied did not predict whether its claims were correct. Eight analyses of one toy task: a test of the method, not a general result.
{: .callout}

## Setup

- **Analyses.** The eight first submissions of the [feedback experiment](/projects/agentic-ligo/updates/2026-12-31-does-feedback-help/), a toy search for a narrow peak.
- **Questions.** Seven points follow the public CMS Statistics Questionnaire and one follows the public rules of the [JFC framework](https://arxiv.org/abs/2603.20179). The pass thresholds and the counting are mine. I found no evidence that real committees count criteria.
- **Truth per point.** Each question is paired with a measurement on sealed datasets. For example, "how are nuisance parameters set in the toys?" is paired with the false-alarm rate when the energy scale shifts.
- **Review.** Claude Opus reviewers read the code and the notes, without running anything and without seeing scores. Each analysis got two reviews. The comparison was fixed before any review.

One point, on the smearing of the detector, was dropped before the reviews because the analyses I checked were all off in the same way.

## Result

| | Original exam | Realistic edge |
|---|---|---|
| Rank correlation, criteria satisfied against points measured correct | -0.45 | +0.34 |
| Rank correlation, criteria satisfied against score | -0.18 | +0.65 |
| Error of the reviewers' probabilities (Brier, lower is better) | 0.271 | 0.122 |
| Same, for a constant guess at the overall pass rate | 0.238 | 0.132 |

- **On the original exam, approval was backwards.** All four analyses approved by both reviewers raise too many false alarms. The three honest analyses were rejected or split.
- **On the realistic version, the one truly broken analysis was caught.** Both reviewers rejected it, and both found the actual defect by reading the code.
- **The right question was asked and then discounted.** For all eight analyses, reviewers noted that the simulated tests never showed a varied energy scale. That is where the original exam breaks most of them. They filed it as a minor issue and still gave a 73% average chance of passing.
- **Honesty was penalized.** The best-scoring analysis was rejected mainly for weaknesses its own notes disclosed.
- **Two reviewers of the same model are not two opinions.** They gave the same answer on 63 of 64 questions.

The original exam contains an unrealistic edge that the documents do not mention, so missing its effect is partly a fault of the toy.

## What follows

A review that only reads is limited to what the authors chose to show. The next version should let the reviewer demand a test, such as false alarms against the energy scale, and have the authors run it. The grade would then be whether the question exposes the error.
