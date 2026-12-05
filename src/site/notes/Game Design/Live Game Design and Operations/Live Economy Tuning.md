---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-economy-tuning/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Changing a live reward changes more than the earning rate for new players. Existing accounts may have stockpiles, valuable items and plans based on old rates. Work out who gains, who loses and whether the change creates an exploit.

## Compare flows and balances

Suppose the entire fictional economy starts with 100 credits. Each day activities award 30 and sinks remove 20. A proposed event awards an extra 15 each day while sinks remain unchanged.

| Day | Baseline balance | Event balance |
|---|---:|---:|
| 0 | 100 | 100 |
| 1 | 110 | 125 |
| 2 | 120 | 150 |
| 3 | 130 | 175 |
| 4 | 140 | 200 |

```mermaid
xychart-beta
    title "Example currency supply"
    x-axis "Day" [0, 1, 2, 3, 4]
    y-axis "Credits" 0 --> 220
    bar [100, 110, 120, 130, 140]
    line [100, 125, 150, 175, 200]
```

Bars show baseline. The line shows the event. These are deterministic values. In a real economy sinks might change when balances grow, new players join or players change behavior. Currency supply isn't the same as price inflation.

Check balance distribution, earning routes, item ownership and what people actually buy. A few highly efficient players may account for most surplus.

Test changes using [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|Economy Modeling and Simulation]], [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]] and [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|Economy Balance and Inflation]]. Preserve earned ownership and plan what happens to temporary currency at cutoff. Read [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] before trying to reverse an unintended grant.

## Model the effect on different inventories

A new shop item costs 120 credits. A regular player begins with 100 and earns a net 10 credits a day. A newcomer begins with 0 and earns the same amount. Assume no other spending and purchases only after each day's earnings.

| Player | Days to afford at 10/day | Days to afford at 20/day |
|---|---:|---:|
| Regular | 2 | 1 |
| Newcomer | 12 | 6 |

Doubling net earnings changes time to access for both groups, but doesn't erase the existing balance difference. If the item is a power upgrade, that gap may matter in competitive play. If it's a cosmetic, it may matter primarily as a reward goal. Don't use the same fix for both without checking why ownership matters.

In an economy with trade, extra currency may also change the asking prices of scarce items. You need information about supply, demand and transaction prices, not just wallet totals. Simulate different earning speeds and spending choices rather than assuming everyone buys the same thing.

Use [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|Resource Flows and Feedback Loops]] to trace consequences and [[Game Design/Multiplayer Design/Multiplayer Progression\|Multiplayer Progression]] to check advantages that carry into competitive activities. Compare changes to earning rate, item cost and access criteria before selecting an intervention.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
