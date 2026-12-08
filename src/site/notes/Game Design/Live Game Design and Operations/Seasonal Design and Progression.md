---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/seasonal-design-and-progression/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A season is a bounded period of content, rules or progression. It can offer a fresh challenge, storyline or different way to play. It doesn't need to reset the whole game.

## Decide what lasts beyond a season

| State | Example policy |
|---|---|
| Permanent ownership | Earned cosmetic remains available |
| Seasonal progression | Rank resets next season |
| Seasonal currency | Converts under stated rules |
| Temporary rules | Event modifier ends at announced time |
| Story content | Remains accessible or has an archive policy |

Write these rules before building rewards. A player who earns something near the end should know whether they can claim, use and keep it. Don't store permanent ownership as a temporary event flag.

## Set a realistic completion path

Suppose a four-week season requires 400 points. A player can earn 160 points each week from flexible activities. Three ordinary weeks suffice. A missed week doesn't prevent completion.

| Weeks completed | Points |
|---|---:|
| 1 | 160 |
| 2 | 320 |
| 3 | 480 |
| 4 | 640 |

```mermaid
xychart-beta
    title "Season completion path"
    x-axis "Weeks played" [1, 2, 3, 4]
    y-axis "Points" 0 --> 800
    bar [160, 320, 480, 640]
    line [400, 400, 400, 400]
```

Bars are cumulative points. The line is the 400-point requirement. The third ordinary week crosses it without requiring a perfect season.

These are fictional design values, not telemetry. Check actual activity duration, accessibility and whether progression favors one repetitive strategy. Read [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|Progression Curves and Gates]] and [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]].

Test someone who starts late, someone who reaches the cap early and someone who claims a reward after the event ends. Coordinate with [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]] on the exact cutoff.

## Budget around a normal week, not a perfect week

The four-week example above allows a missed week. Now suppose earning 160 points involves eight deliveries worth 20 points each, at 15 minutes per successful delivery. Completing the season requires 20 deliveries, or five hours of successful activity across the season. That excludes matchmaking, failed attempts and preparation.

| Activity plan | Points | Successful play time |
|---|---:|---:|
| 4 deliveries per week for 4 weeks | 320 | 4 hours |
| 5 deliveries per week for 4 weeks | 400 | 5 hours |
| 8, 8 and 4 across 3 weeks | 400 | 5 hours |

The same requirement can feel different depending on how play is distributed. A player with one free evening may prefer to do several deliveries together. Someone with short sessions might prefer a few at a time. Let people choose when the activity supports it.

Now add a second activity that grants 40 points in 30 minutes. It has the same ideal earning rate, but may appeal to a different player. Test actual completion rates and failure costs before calling them equivalent. See [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward Design and Incentives]] for incentives and [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|Retention and Healthy Engagement]] for the risks of turning optional seasonal content into a recurring obligation.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
