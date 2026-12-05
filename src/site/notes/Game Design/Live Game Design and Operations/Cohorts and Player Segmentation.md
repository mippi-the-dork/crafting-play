---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/cohorts-and-player-segmentation/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

A cohort is a group defined by a shared starting event or period, such as accounts that first played during a week. A segment is a group defined by a condition, such as having completed the tutorial. People can move between segments.

| Question | Useful grouping |
|---|---|
| Did the tutorial help? | First-play week and tutorial version |
| Is a weapon hard to use? | Players who unlocked it, split by experience |
| Are returning players lost? | Time since last eligible session |
| Does an event reach its audience? | Accounts eligible at event start |

Don't compare a one-day-old cohort with one that's had a month to progress. Define the window, version, eligibility and unit of analysis. If someone moves into a segment because they completed a challenge, that segment can hide the people who gave up.

## Avoid unfair targeting

Use segments to understand experience and provide useful content, not to exploit vulnerability, spending habits or personal traits. Minimize stored personal data. Aggregate small groups or avoid reporting them in a way that might identify individuals.

Imagine 80 of 100 experienced players finish an event and 10 of 50 new players finish it. Combined, 90/150 = 60%. Separate rates are 80% and 20%. They suggest different problems, but don't prove experience caused the difference. Access, rewards and skill requirements may differ.

Write a hypothesis for each group. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] or [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]] to investigate. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
