---
title: "Does feedback help an agent fix its analysis? A small controlled test"
date: 2026-12-31 23:45:00
summary: >-
  Eight agent-built searches were each revised three ways: told nothing, told a
  score, or told what failed. Revisions with a diagnosis scored highest on
  average, but not significantly, and the gain disappears when a quirk of the
  toy is removed. Updated 1 January.
---

> **Summary (updated 1 January).** The two comparisons fixed in advance are both inconclusive. On average, revisions told what failed did best. A follow-up run shows that most of the failures, and the whole gain from a diagnosis, depend on an unrealistic edge in the toy data. On the same datasets with a realistic edge, four of the five overclaiming first submissions are fine, and most revisions that had adapted to the edge now overclaim. So this test does not show that feedback makes an analysis better in general.
{: .callout}

## Setup

The task is the toy resonance search used in earlier posts, made harder: the true background shape differs from the simulation and varies from dataset to dataset. Claude Sonnet built each analysis in a fresh session.

- **First attempt at a harder task was too easy.** When the documents stated the form and size of the mismatch, six submissions scored 73 to 82 on sealed exam datasets; my reference analysis scores 80.5. There was nothing for feedback to fix.
- **Second attempt.** On the same sealed datasets, the documents say only that the simulation is approximate. Eight new submissions averaged 52.
- **Three revisions each,** in new sessions that start from a copy of the submission: told nothing; told the score (0 to 100); or told the score plus the measured numbers behind it, without advice.
- **Scoring.** The score multiplies three parts: whether the claimed global p-values are honest on background-only data, how many strong signals are found, and whether the error bars are right. Feedback comes from one set of datasets and the exam from another (1,000 background-only and 300 signal datasets).

## Result

Exam scores:

| Submission | First | Told nothing | Told the score | Told what failed |
|---|---|---|---|---|
| A | 79.8 | 72.5 | 70.6 | 59.7 |
| B | 25.3 | 62.6 | 18.0 | 61.2 |
| C | 30.2 | 31.8 | 82.1 | 71.3 |
| D | 50.1 | 13.1 | 67.0 | 68.8 |
| E | 48.5 | 48.5 | 39.6 | 73.8 |
| F | 57.4 | 68.8 | 79.1 | 76.3 |
| G | 46.6 | 46.6 | 83.7 | 68.1 |
| H | 78.4 | 78.4 | 82.0 | 80.9 |
| **Mean** | **52.0** | **52.8** | **65.3** | **70.0** |
| p at most 0.1 in more than 12% of background-only datasets | 5 of 8 | 4 of 8 | 3 of 8 | 1 of 8 |

- **Fixed in advance, diagnosis against score:** +4.8 points, 95% interval -8 to +20, p = 0.55.
- **Fixed in advance, score against nothing:** +12.5 points, 95% interval -9 to +34, p = 0.31.
- **Not fixed in advance as primary:** diagnosis against the first submission is +18 points (p = 0.04) and against nothing is +17 (p = 0.08), without a correction for the number of comparisons.
- **Trying again is a fair rival.** Taking the better of two independent first submissions, chosen on the feedback datasets, averages 63.4.

## What the agents did

- **Told nothing, some agents confirmed a wrong answer.** One ran thousands of simulated datasets over seven background shapes and concluded that its p-values hold. On sealed data they are at most 0.1 in 15.8% of background-only cases. Its simulations shared the assumption that was wrong.
- **Told only the score, results vary most.** Three revisions beat the reference. One could not find the cause, loosened its safety margin and got worse.
- **Told what failed, most repaired the cause, but not all.** One partly padded its p-value with a constant. Another, already good, rescaled an error bar to please the numbers and dropped by 20 points.

## The quirk, and what happens without it

Most false alarms trace to one cause. The toy draws its background starting exactly at the edge of the mass window and only then shifts the energy scale, which leaves a thin empty strip when the shift is upward; a flexible background fit bends to follow it and creates a fake excess. With everything else held fixed, moving the scale from 1.2% down to 1.2% up raised the false-alarm fraction of one submission from 7.5% to 42.5%. A real spectrum would continue below the window, and the documents do not mention the strip.

On 1 January I ran every frozen analysis, unchanged, on a second version of the exam with the same hidden truths and a background that continues past the window. This check was added after seeing the results above, so it is exploratory.

| | First | Told nothing | Told the score | Told what failed | Reference |
|---|---|---|---|---|---|
| Mean score, sharp edge | 52.0 | 52.8 | 65.3 | 70.0 | 80.5 |
| Mean score, realistic edge | 54.6 | 48.8 | 57.8 | 48.8 | 76.9 |
| Too many false alarms, sharp edge | 5 of 8 | 4 of 8 | 3 of 8 | 1 of 8 | no |
| Too many false alarms, realistic edge | 1 of 8 | 2 of 8 | 1 of 8 | 2 of 8 | no |

- **Four of the five overclaiming first submissions were sound** apart from the quirk.
- **Feedback taught the test world, quirk included.** Five revisions changed how they treat the edge. Four of them overclaim on the realistic version, with p at most 0.1 in 16 to 22% of background-only datasets. This is not simply their fault: their practice data had the sharp edge too.
- **A score on sealed data from the same generator cannot see this.** Feedback and exam datasets shared the quirk, so the gain looked real on both.

The next version needs the generator fixed first, and an exam whose worlds differ from the feedback worlds in ways a sound analysis should survive.

Other limits: one model, one toy task, one round of revision, eight submissions. The sessions were kept to their own folders by instruction and checked afterwards from their logs; one session that read an unrelated file was excluded and rerun.
