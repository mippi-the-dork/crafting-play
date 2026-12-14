---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-experimentation-and-guardrails/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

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

## Choose the unit and the decision

Suppose the objective marker experiment is limited to solo activities, so assigning by account avoids shared-match interference in this example. Each account has one first eligible attempt within a complete observation window. Assign 1000 accounts to A and 1000 to B before they can see either marker. The primary measure counts assigned accounts that finish within ten minutes.

A holdout stays on the existing presentation. The treatment sees the new marker if it reaches the relevant objective. Record assignment and exposure separately. The primary analysis includes everyone assigned, following the chosen question about offering the new marker.

For the 500/1000 and 530/1000 outcomes above, the estimated difference is 0.03. With independent assignments and one binary outcome per account, a simple approximate standard error for the difference in proportions is:

$$
SE = \sqrt{\frac{p_A(1-p_A)}{n_A}+\frac{p_B(1-p_B)}{n_B}}
$$

Here $p_A=0.50$, $p_B=0.53$, and $n_A=n_B=1000$. The standard error is about 0.0223. An approximate 95% interval using 1.96 standard errors is about -1.4 to +7.4 percentage points. It includes zero. This illustration assumes fixed sample size and a simple independent design. It is not suitable for every experiment or repeated interim decision.

If the predeclared guardrail allows at most a 1-point observed increase in accidental danger entries, the measured 3.5-point rise triggers a pause regardless of the primary result.

> [!WARNING] An inconclusive result is not evidence of no effect
> The primary estimate is uncertain. That does not justify deployment and it does not prove the marker has no benefit. Check data quality, the predeclared decision rule and the safety result.

### Account for who actually receives an assigned version

A fictional experiment assigns sixty eligible accounts to each of two versions of a tutorial. Every account has a complete observation window. In version A, fifty accounts receive the assigned tutorial and twenty-five complete the objective. In version B, forty receive it and twenty-four complete the objective. Assume no other accounts complete the objective during the window.

| Measure | A | B |
|---|---:|---:|
| Assigned accounts | 60 | 60 |
| Accounts exposed | 50 | 40 |
| Accounts completing | 25 | 24 |
| Completion per assigned account | 41.7% | 40.0% |
| Completion per exposed account | 50.0% | 60.0% |

The exposed-account comparison favors B, while the assigned-account comparison does not. The figures answer different questions. Restricting analysis to people who actually receive a version can introduce selection effects if exposure depends on the version or player behavior.

Investigate why the exposure counts differ before interpreting completion. One version may fail to load, appear at a different time or require a different path through the game. The difference might also reflect ordinary variation in a small sample.

Define the primary analysis and exposure checks before the experiment begins. Work with research or analytics specialists on the appropriate causal interpretation. Do not declare a winner by selecting whichever denominator gives the preferred answer after seeing results.

The guardrails still apply if the primary outcome appears favorable. A version that improves completion among exposed players but prevents others from reaching the lesson may not satisfy the original design objective.

## Experiment planning worksheet

```text
Design question and change:
Eligible population:
Randomization unit and interference:
Exposure and assignment records:
Primary measure and window:
Meaningful effect and sample-size plan:
Guardrails and immediate stop policy:
Missing data and allocation checks:
Decision rule and review owner:
```

Ask a qualified analyst to choose the inference method and sample requirements. For allocation checks, see Aleksander Fabijan and colleagues, [*Diagnosing Sample Ratio Mismatch in Online Controlled Experiments: A Taxonomy and Rules of Thumb for Practitioners*](https://www.microsoft.com/en-us/research/publication/diagnosing-sample-ratio-mismatch-in-online-controlled-experiments-a-taxonomy-and-rules-of-thumb-for-practitioners/), KDD, 2019 (research publication record and abstract). The paper treats mismatch as an indicator of underlying data problems, not something to ignore by adjusting the final counts. Use [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation#Compare the same population mix\|the cohort comparison]] to understand how composition can distort descriptive comparisons.

## Define the response to a guardrail before starting the test

Suppose a new tutorial aims to improve completion but may cause a progression blocker. The team agrees that a reproducible blocker requires stopping exposure even if completion appears higher.

Distinguish an immediate safety or correctness stop from a scheduled statistical review. The former may rely on a verified incident; the latter requires the agreed analysis plan. Neither should be improvised after seeing favorable results.

Record who can stop exposure, how existing players recover and which version they receive afterward. Test rollback with a player halfway through the new tutorial, not only a fresh account.

See [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility|rollout compatibility]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|recovery]].

## Distinguish assignment from shared exposure in cooperative play

A fictional cooperative tutorial has two versions. A shows the original route marker; B adds a warning. Two players travel together, and each can see the other's marker and follow their decisions. The team initially proposes assigning individual accounts independently.

Suppose twenty pairs participate. Five pairs contain two A accounts, five contain two B accounts, and ten contain one of each. This is an illustrative realized allocation, not a guarantee of independent random assignment.

| Pair composition | Pairs | A accounts | B accounts |
|---|---:|---:|---:|
| A and A | 5 | 10 | 0 |
| A and B | 10 | 10 | 10 |
| B and B | 5 | 0 | 10 |
| Total | 20 | 20 | 20 |

Half of the assigned A accounts share an activity with someone assigned B. Those players may benefit from the new warning without receiving it directly. Half of the B accounts likewise share an activity with an A account. Balanced assignment counts do not establish independent exposure.

One alternative is to assign whole pairs to a version before the activity. In this example, ten pairs per version still produce twenty accounts per version, but there are only ten independently assigned units in each group if pair assignment is independent. The analyst must account for outcomes being related within each pair.

Changing the assignment unit changes the question and may not eliminate interference between activities. Parties could reorganize, discuss routes outside the activity or play several sessions under different conditions. Decide which interaction boundaries matter before running the test.

Work with research and engineering to establish a feasible allocation and analysis plan, including how to treat changing group membership. Preserve existing safety protections in all versions. See [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation|Cohorts and Player Segmentation]] for membership definitions and [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency|Interdependence and Shared Agency]] for shared decisions.
