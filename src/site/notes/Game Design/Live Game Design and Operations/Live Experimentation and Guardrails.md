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

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
