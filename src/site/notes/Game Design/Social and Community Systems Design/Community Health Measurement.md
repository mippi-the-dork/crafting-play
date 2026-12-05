---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/community-health-measurement/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Community health isn't one activity metric. People can send more messages because they're enjoying each other's company or because they're arguing about a broken rule. More isn't automatically better.

## Pair signals with context

| Measure | Limitation |
|---|---|
| Voluntary repeat groups | Friends may have known each other before |
| Help requests completed | Completion doesn't establish learning |
| Reports per exposure | Reporting access and willingness affect counts |
| Block or mute actions | Protective use is not proof of an offense |
| Survey responses | Sample and wording affect interpretation |
| Review outcomes | Policies, data and review capacity affect results |

Suppose a game's eligible matched accounts have the following fictional exposure and report totals. The unit is reports per 1,000 completed player-match exposures. A player in five completed matches counts as five exposures.

| Period | Player-match exposures | Reports | Reports per 1,000 |
|---|---:|---:|---:|
| A | 1,000 | 20 | 20 |
| B | 2,000 | 30 | 15 |
| C | 4,000 | 80 | 20 |

```mermaid
xychart-beta
    title "Reports per 1000 exposures"
    x-axis ["A", "B", "C"]
    y-axis "Rate" 0 --> 25
    bar [20, 15, 20]
```

C has four times the reports of A, but the same normalized rate. That's still not a measure of actual harm prevalence. A better reporting tool may increase legitimate reports. Investigate severity, context, duplicate submissions and reporting accessibility separately.

Use [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]], [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]], [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|Retention and Healthy Engagement]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]]. Further reading: the *Digital Thriving Playbook* covers measurement alongside design practices.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Don't let a convenient denominator hide the question

Two fictional cohorts report 12 and 24 harmful interactions across 600 and 1,200 completed player-match exposures. Both have 20 reports per 1,000 exposures. The second cohort has more reports but not a higher observed rate under that denominator. It may still have a different severity distribution or reporting accessibility.

If one cohort mostly plays long matches and another short matches, a per-match denominator may mask differences in exposure duration. Compare player-hours if appropriate, with explicit definitions. A normalized report rate is not the probability of harm because some incidents are never reported and one incident can create multiple reports. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]].
