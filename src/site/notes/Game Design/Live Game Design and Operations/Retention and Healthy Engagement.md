---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/retention-and-healthy-engagement/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Retention tells you whether members of a defined group return. It can't tell you by itself whether they had a good time, felt pressured to return or just opened the game to collect a reward.

## Measure return behavior accurately

For exact-day retention, define day zero and its cohort first. Suppose day zero is a player's first recorded eligible session. Day 7 retention is the proportion of that cohort with a qualifying session on day 7. Use the same time-bucket convention for all groups. Count only players whose day 7 observation window has completed.

| Day after first session | Eligible cohort | Returned | Exact-day retention |
|---|---:|---:|---:|
| 1 | 100 | 45 | 45% |
| 7 | 100 | 20 | 20% |
| 30 | 100 | 10 | 10% |

```mermaid
xychart-beta
    title "Example exact-day retention"
    x-axis ["Day 1", "Day 7", "Day 30"]
    y-axis "Returned (%)" 0 --> 100
    bar [45, 20, 10]
```

These are fictional counts from one fully observed cohort. The bars compare separate return windows rather than a continuous slope. Exact-day retention need not decrease monotonically. Rolling retention and active-user counts answer different questions.

## Design for a reason to return

An optional challenge, a new place to explore or the chance to play with friends can make returning worthwhile. A streak that destroys progress when someone takes a break can create pressure without improving play.

Read [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] for motivation and [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|core loops]] for repeatable activities. Pair retention with feedback, session quality, safety signals and progression outcomes.

Compare two events with the same return rate. One leaves players satisfied and the other makes them complain about chores. What evidence would justify calling either a success? See [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|Cohorts and Player Segmentation]] and [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
