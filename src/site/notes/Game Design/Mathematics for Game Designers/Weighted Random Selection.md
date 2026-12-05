---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/weighted-random-selection/","dg-note-properties":{}}
---

> **Status: Under Review.** Build and inspect weighted loot and encounter tables.

A reward table contains wood, ore and a rare crystal. You want the common items to appear more often without writing a separate hard-coded chance for every item combination.

For one weighted draw, give each eligible item a nonnegative weight. Divide its weight by the total eligible weight to get its chance, assuming uniform sampling over that weight range.

| Reward | Weight | Probability |
|---|---:|---:|
| Wood | 6 | 60% |
| Ore | 3 | 30% |
| Crystal | 1 | 10% |

With integer weights, draw an integer uniformly from 0 through 9. Values 0-5 select wood, 6-8 select ore and 9 selects crystal. The ranges are disjoint and cover every possible ticket exactly once.

If ore is ineligible, remove it before drawing. Wood now has probability 6/7, crystal 1/7. The weights aren't absolute percentages. Adding an item or changing a weight can affect every other item's probability.

With the given weights, these are the probabilities for one independent draw. A short series of draws need not follow these proportions exactly.

```mermaid
xychart-beta
    title "Reward probability"
    x-axis ["Wood", "Ore", "Crystal"]
    y-axis "Chance (%)" 0 --> 100
    bar [60, 30, 10]
```

## Define the edge cases

- Zero-weight entries cannot be selected.
- Negative weights are invalid.
- A total weight of zero needs a specified fallback, such as no reward.
- Drawing several rewards with replacement leaves the table unchanged between draws. Drawing without replacement removes selected entries and changes subsequent probabilities.

For fractional weights, a uniform real draw in [0, total) with half-open cumulative ranges is the mathematical equivalent. Use a tested random sampling function and define numerical boundaries carefully.

Run the exact integer-ticket case first. Then sample many draws to check implementation roughly matches expectations. A seed alone won't guarantee reproducibility across changes in call order or generator implementation.

See [[Game Design/Mathematics for Game Designers/Probability and Random Events\|probability]], [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|seeds]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]]. The math checks the distribution. It doesn't tell you whether the reward pacing works for players.

## Check how adding one item affects the rest of a loot table

Suppose the wood, ore and crystal table from above gains a sword with weight 10. The eligible total is now 20, not 10.

| Entry | Original chance | Chance with sword |
|---|---:|---:|
| Wood | 60% | 30% |
| Ore | 30% | 15% |
| Crystal | 10% | 5% |
| Sword | Not eligible | 50% |

A designer who adds the sword without reviewing the rest of the table has effectively halved the drop rate of every existing item. If crystal is needed to craft a progression item, that change can alter the economy in a location the designer never opened.

To preserve a fixed 10% crystal chance, you could first roll whether crystal is selected and then draw from the remaining eligible items if it isn't. That is a two-stage distribution, not the original single weighted draw. Define what happens if the second stage has no eligible items. See [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|Economy Modeling and Simulation]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]]. A loot table editor should preview effective chances after all eligibility filters, not just display the authored weights.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
