---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-experimentation-and-guardrails/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

An A/B test compares versions under a controlled allocation of players. It's not simply a dashboard comparing before and after a patch. Random assignment can provide stronger evidence about a change if the groups are otherwise comparable.

| Field | Example |
|---|---|
| Hypothesis | Clearer reward preview improves comprehension |
| Assignment | Randomly assign eligible accounts to stable groups |
| Outcome | Correct first attempt within window |
| Guardrail | No increase in unrecoverable failures |
| Observation | Both groups have complete seven-day windows |
| Stop policy | Pause on confirmed severe failure |

A guardrail is something you refuse to worsen beyond an agreed limit while pursuing the main goal. Some risks should prevent experimentation altogether. Don't randomize access to purchased entitlements or expose a group to known harmful behavior.

Analyze assigned accounts as assigned (intention-to-treat), including those who never see the feature, if the question is the effect of offering it. Analysis of exposed accounts can introduce selection bias. In multiplayer games, account-level tests can affect matches shared by both groups. Consider cluster assignment and effects between players.

## Don't let a small sample make the decision

If A has 22 successes out of 40 and B has 25 out of 40, the difference is 7.5 percentage points. That doesn't guarantee improvement. Choose sample size and stopping rules with someone who understands statistical power and uncertainty. Don't repeatedly peek and stop at the first favorable result.

Read [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]], [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]]. Microsoft's PlayFab *Experiments Quickstart* is implementation documentation for configured experiments.

## A test can be inconclusive and still be useful

Suppose you're testing clearer objective markers. The primary outcome is completing the first objective within ten minutes. A guardrail is avoiding an increase in players who enter a dangerous area by mistake.

| Measure | A | B |
|---|---:|---:|
| Assigned accounts | 1000 | 1000 |
| Completed objective | 500 (50%) | 530 (53%) |
| Entered danger by mistake | 20 (2%) | 55 (5.5%) |

The objective completion estimate increased by 3 percentage points. The danger measure increased by 3.5 points. If the predeclared acceptable harm threshold was an increase of no more than 1 point, the observed result calls for investigation and a pause under that policy, not an automatic rollout. A statistical analysis should account for uncertainty around both estimates.

Also check that allocation behaved as intended. If a supposedly equal split produces 800 accounts in A and 1200 in B, find out whether assignment, eligibility or event collection is broken before interpreting outcomes. This is called sample ratio mismatch.

Widad Machmouchi, Somit Gupta and Ruhan Zhang's *Patterns of Trustworthy Experimentation: During-Experiment Stage* and Pavel Dmitriev, Somit Gupta, Dong Woo Kim and Garnet Vaz's *A Dirty Dozen: Twelve Common Metric Interpretation Pitfalls in Online Controlled Experiments* (2017) describe checks for trustworthy result interpretation. Apply them alongside [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
