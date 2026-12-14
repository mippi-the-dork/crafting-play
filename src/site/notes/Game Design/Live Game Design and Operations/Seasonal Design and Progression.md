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

### Compare flexible earning with expiring opportunities

A fictional season lasts four weeks and requires 300 points. Players can earn up to 100 points each week. Under a weekly expiration policy, unused opportunities disappear at the end of each week. Under an accumulation policy, each week's unused allowance remains available until season end.

A player earns 50 points in week one, none in week two and 100 in week three. Their current total is 150.

| Policy | Maximum additional points in week four | Highest final total |
|---|---:|---:|
| Weekly expiration | 100 | 250 |
| Accumulated allowance | 250 | 400 |

The accumulated allowance consists of the unused 50 from week one, 100 from week two and the new 100 from week four. This assumes the player can perform enough eligible activities in the final week and that there is no additional cap.

The first policy makes the target unreachable for this player. The second preserves a completion path but could require more activity than the player has time for. A mathematical opportunity is not necessarily a practical opportunity.

Design the earning schedule around the intended commitment. If missing an ordinary week makes completion impossible, the seasonal system creates a strong attendance requirement. Decide whether that is necessary for the experience.

Test irregular participation, returning players and a participant joining near the end. Communicate actual remaining opportunities rather than showing a progress bar that implies an attainable goal when the earning rules no longer permit it.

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

## Interactive exercise: Compare missed-week policies

Four weeks each grant ten earning allowance. An attended week earns up to twenty points from available allowance. Compare allowance that expires each week with allowance that accumulates until used.

```play-lab
seasonal-allowance
```

Attend weeks one, three and four. Expiring allowance yields 30 points; carrying yields 40. Miss the final week to see the difference between available allowance and realized progress. Neither policy guarantees participation, and the model does not establish an appropriate season length.

## Exercise: distinguish earned progress from unused allowance

The seasonal tool now displays cumulative progress and carried allowance after each week. Miss the first three weeks and attend the fourth. Expiring allowance earns ten; carrying earns twenty and leaves twenty unused at the end.

A catch-up policy can reduce the cost of missing a week without making every missed opportunity recoverable. The per-week earning cap still matters.

Compare attending only weeks three and four: the carry policy can earn forty, while expiry yields twenty. Ask whether the intended completion path remains realistic for players who return late. Unused allowance is not earned progress and should not be presented as an already granted reward.

See [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up|catch-up design]].

## Distinguish available points from achievable points

A fictional season requires 300 points. During its final week, a returning player has earned 190 points and has 150 unused allowance available. A successful activity awards 20 points, takes 15 minutes, and cannot be repeated once remaining allowance is less than the full reward. There is no partial award in this example.

The player has 60 minutes available before the season closes. Even assuming every attempt succeeds and there is no travel or setup time, they can complete four activities and earn 80 points. Their maximum total under those conditions is 270.

| Available successful activity time | Maximum activities within time and allowance | Maximum final points |
|---|---:|---:|
| 60 minutes | 4 | 270 |
| 75 minutes | 5 | 290 |
| 90 minutes | 6 | 310 |
| 120 minutes | 7 | 330 |

Unused allowance alone suggests the target is reachable, but it does not account for required time or indivisible awards. Six successful activities are required to reach the target. Ninety minutes is a lower bound for this particular route, not a promise about the player's actual completion time.

Consider a second supported activity that takes less time but requires equipment the returning player does not yet own. It is not a realistic alternative until acquisition and preparation costs are included.

Use the existing seasonal allowance lab to investigate point availability, then calculate time and eligibility constraints separately. Avoid presenting an estimated remaining time as a guaranteed completion path, and avoid using the time estimate to pressure a player into continued play.

See [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up|Returning Players and Catch-Up]] for access to useful activities and [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement|Retention and Healthy Engagement]] for voluntary participation.
