---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-economy-tuning/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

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

## Compare players behind the average

The shop example above assumes identical income. For a different fictional economy, take five accounts in each of three groups. Every account begins the comparison at its observed balance. A four-day event grants an extra 5 credits per day to every account that participates on all four days. In this paper model, normal sources and sinks remain unchanged.

| Group | Starting balances | Daily source / sink |
| --- | --- | --- |
| New | 0, 5, 10, 15, 20 | 12 / 10 |
| Regular | 60, 80, 100, 120, 140 | 20 / 15 |
| Established | 200, 250, 300, 350, 900 | 40 / 25 |

For each account, calculate balance after four days as its starting balance plus four times daily net income. Compare baseline with an event that adds 20 credits per account.

| Group | Baseline median | Event median |
| --- | ---: | ---: |
| New | 18 | 38 |
| Regular | 120 | 140 |
| Established | 360 | 380 |

The established group ends the event with balances of 280, 330, 380, 430 and 980. Its greatest balance is far above the median. Stockpiles matter in an economy that lets players buy power or trade limited resources, even when new earning rates look fair.

Total supply across these fifteen accounts begins at 2550. The ordinary four-day net flow is 440 credits. The event adds 300 more, ending at 3290. These are changes in credit supply, not evidence about actual market prices or player behavior.

### Distinguish temporary inflow from a persistent rate change

A fictional economy starts with 200 credits across all eligible accounts. Its ordinary daily sources create 30 credits, and sinks remove 25. A three-day event adds ten credits per day. Assume every planned transaction occurs and there are no other changes.

| End of day | Baseline supply | Event supply |
|---:|---:|---:|
| 0 | 200 | 200 |
| 1 | 205 | 215 |
| 2 | 210 | 230 |
| 3 | 215 | 245 |
| 4 | 220 | 250 |
| 5 | 225 | 255 |

The event creates thirty additional credits. After it ends, both scenarios return to the same daily net growth of five credits. The difference in supply remains thirty under the stated assumptions.

```mermaid
xychart-beta
    x-axis "Day" [0, 1, 2, 3, 4, 5]
    y-axis "Credits" 200 --> 260
    line [200, 205, 210, 215, 220, 225]
    line [200, 215, 230, 245, 250, 255]
```

The lower line represents the baseline and the upper line represents the event scenario. The graph describes the specified ledger, not a forecast of market prices.

In an actual economy, additional balances could change spending behavior, trade and participation. Those changes may alter future sources and sinks. The simple model intentionally holds them constant to isolate the event's direct effect.

Compare the extra grant with the intended purpose of the event and the likely distribution among players. Do not automatically introduce a new mandatory sink simply because the total supply increased. Investigate whether the change actually damages a meaningful economic decision.

## Build your own tuning sheet

Use one row per synthetic account. Columns can hold group, starting balance, base source per day, base sink per day, event participation days and extra grant per day. Compute baseline and event balances with separate formulas. Compare medians within each group and inspect the smallest and largest balances.

Test these changes separately:

- Double the extra grant.
- Make participation optional and unequal across groups.
- Let accounts spend a portion of surplus on a new sink.
- Remove the event grant for future days without changing existing ownership.

Write down assumptions about spending, eligibility and caps. If the model permits a sink larger than available funds, add a rule for rejected or partial spending rather than allowing a negative wallet by accident.

See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|Resource Sources and Sinks]] and [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|the balance modeling chapter]] for additional modeling guidance.

## Model a sink that depends on available funds

A fictional economy has three accounts with starting balances of 0, 10 and 50 credits. Each earns 10 credits during the day. A repeatable optional service costs 15 credits, and each account attempts to buy it once after earning its daily credits. The purchase is indivisible: an account that cannot afford the full price retains its credits. Assume no other transactions occur.

| Account | Starting balance | After earning | Actual spending | Closing balance |
|---|---:|---:|---:|---:|
| A | 0 | 10 | 0 | 10 |
| B | 10 | 20 | 15 | 5 |
| C | 50 | 60 | 15 | 45 |
| Total | 60 | 90 | 30 | 60 |

The requested spending totals 45 credits, but the realized sink is only 30. Subtracting all requested spending would produce a negative wallet for A and understate the closing supply.

Suppose a temporary event raises each account's daily earning by five credits. A can now afford the service. After earnings, the balances are 15, 25 and 65; after purchases they are 0, 10 and 50. Total closing supply is again 60.

The additional fifteen credits have enabled an additional purchase worth fifteen credits. The unchanged aggregate closing supply hides a change in access and individual balances. This is a deterministic example with fixed purchase attempts, not a behavioral prediction. Actual demand might increase, decrease or shift to other services.

When modeling a tuning change, distinguish desired spending, affordable spending and committed spending. Include the number of successful purchases and the distribution of closing balances alongside supply totals. Test the same fixture with the extra grant arriving after the purchase attempts instead of before them.

See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|Resource Sources and Sinks]] for ledger modeling and [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry|Live Metrics and Telemetry]] for measuring actual purchases rather than requests.
