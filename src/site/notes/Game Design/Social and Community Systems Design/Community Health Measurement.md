---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/community-health-measurement/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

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

Use [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]], [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]], [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|Retention and Healthy Engagement]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]]. Further reading: the [*Digital Thriving Playbook*](https://digitalthrivingplaybook.org/core-concepts-category/measurement/) covers measurement alongside design practices.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Don't let a convenient denominator hide the question

Two fictional cohorts report 12 and 24 harmful interactions across 600 and 1,200 completed player-match exposures. Both have 20 reports per 1,000 exposures. The second cohort has more reports but not a higher observed rate under that denominator. It may still have a different severity distribution or reporting accessibility.

If one cohort mostly plays long matches and another short matches, a per-match denominator may mask differences in exposure duration. Compare player-hours if appropriate, with explicit definitions. A normalized report rate is not the probability of harm because some incidents are never reported and one incident can create multiple reports. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]].

### Distinguish affected people from reported incidents

A fictional service records one hundred eligible participants during a test period. Ten submit at least one report. Four of those ten submit three reports each, and the other six submit one each. The total is eighteen reports.

| Measure | Count |
|---|---:|
| Eligible participants | 100 |
| Distinct reporting participants | 10 |
| Reports submitted | 18 |

Ten percent of participants reported at least once. The service received eighteen reports per hundred eligible participants. These are different measures. Neither proves that eighteen distinct harmful incidents occurred or that ten percent of participants experienced harm.

Several reports might concern the same incident. Some participants may report several unrelated encounters, and other affected people may not report at all. A reporting interface change can also alter the count without an equivalent change in underlying behavior.

Pair these measures with the relevant exposure, report handling, voluntary survey evidence and departure data. Define whether the unit is an account, session, participant exposure or incident before comparing periods. Use consistent observation windows and explain changes in reporting access.

Collect only information needed for the research purpose and agreed review process. Do not identify people publicly through small cohort breakdowns. The objective is to understand barriers to safe participation, not to convert every social interaction into a public performance metric.

## Don't lose the players who leave early

Suppose a team measures reports per completed player-match exposure. Players leaving before the match ends are excluded from that denominator. If unwanted contact is causing early departures, those encounters are exactly the ones you need to investigate.

| Fictional period | A | B |
|---|---:|---:|
| Completed player-match exposures | 1000 | 1000 |
| Early departures | 50 | 150 |
| Reports from completed exposures | 20 | 20 |
| Reports from early departures | 5 | 30 |

Both periods have 20 reports per 1,000 completed exposures. Counting all started exposures gives 25/1050 and 50/1150, or about 23.8 and 43.5 reports per 1,000 started exposures. This assumes each listed departure is a distinct started exposure and all reports belong to those exposures.

```mermaid
xychart-beta
    title "Two report-rate denominators"
    x-axis ["A comp.", "B comp.", "A start", "B start"]
    y-axis "Reports per 1,000" 0 --> 50
    bar [20, 20, 23.8, 43.5]
```

The first pair excludes early departures. The second includes them and uses reports from the corresponding exposures.

The second measure reveals a difference worth investigating. It still doesn't establish the cause of early departure or the number of harmed people. A better report screen could influence the result.

Measure both types of exposure if the question requires it. Pair the rates with feedback from people who leave early, relevant match conditions and information about reporting availability. Use aggregate results rather than publishing personal histories. See [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]] and [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|Cohorts and Player Segmentation]].

## Separate reporting access from the underlying harm

Suppose a new report interface reduces the number of steps needed to submit a report. Reports rise from 20 to 35 per 1,000 completed sessions. That change alone does not establish whether harmful behavior increased.

Measure whether players can find and finish reporting, whether reports refer to distinct incidents, and whether corroborating evidence indicates changing exposure. Use consistent denominators and avoid publishing individual histories.

A lower report count is not automatically a success metric for moderation. If players cannot report easily or do not trust the process, fewer reports may conceal a problem.

See [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals|reporting and moderation]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]].

## Separate a population shift from a change within the population

Imagine a game with two modes, exploration and ranked competition. The analytics team compares reports per 1,000 started player-match exposures across two periods. Reporting access and counting definitions are held constant in this fictional exercise.

| Mode | A exposures | A reports | B exposures | B reports |
|---|---:|---:|---:|---:|
| Exploration | 800 | 8 | 200 | 2 |
| Ranked | 200 | 10 | 800 | 40 |
| Combined | 1,000 | 18 | 1,000 | 42 |

Exploration records ten reports per thousand exposures in both periods. Ranked records fifty in both. Yet the combined rate increases from eighteen to forty-two because the proportion of exposures in each mode changes.

To isolate the influence of the population mix, apply period B's mode-specific rates to period A's exposure weights: 0.8 times 10 plus 0.2 times 50 equals 18 reports per thousand. This is a standardized comparison under a chosen reference mix, not a replacement for the observed overall rate.

Both views are useful. The observed rate describes the reporting workload associated with the actual population mix. The standardized rate helps investigate whether the mode-specific rates changed. Neither establishes the underlying prevalence or severity of harmful behavior.

Before comparing a feature rollout, decide which units and conditions matter. Check whether the rollout changes who enters an activity as well as what happens during it. Preserve aggregate and relevant conditional views, report denominators, and work with analytics and privacy specialists to avoid exposing small groups or individual histories.

See [[Game Design/Social and Community Systems Design/Skill Ratings and Uncertainty|Skill Ratings and Uncertainty]] for conditional prediction errors and [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging|Community Onboarding and Belonging]] for selection effects in participation.
