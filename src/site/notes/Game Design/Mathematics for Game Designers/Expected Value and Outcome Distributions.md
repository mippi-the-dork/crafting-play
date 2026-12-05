---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/expected-value-and-outcome-distributions/","dg-note-properties":{}}
---

> **Status: Under Review.** Look beyond the average when evaluating rewards and damage.

Two skills each deal 10 damage on average. One always deals 10. The other deals 20 half the time and zero the rest. They may contribute the same expected damage, but they play very differently when a player needs to finish an enemy with 5 health.

Expected value is the probability-weighted average of possible results. If the result X can take values x1, x2 and so on, E[X] is the sum of each value multiplied by its probability.

| Attack | Outcomes | Expected damage | Chance to deal at least 5 |
|---|---|---:|---:|
| Reliable | 10 always | 10 | 100% |
| Swingy | 0 or 20, equally likely | 10 | 50% |

Variance measures the probability-weighted squared distance from the mean. For these two attacks, variance is 0 and 100 damage points squared respectively. Standard deviation is the square root of variance, giving 0 and 10 damage points. Those numbers describe spread but don't fully describe the shape of the distribution.

Same average damage, different reliability. This shows the chance to meet the 5-damage threshold, not the expected damage.

```mermaid
xychart-beta
    title "Chance to deal at least 5"
    x-axis ["Reliable", "Swingy"]
    y-axis "Chance (%)" 0 --> 100
    bar [100, 50]
```

## Expected damage isn't time to kill

If an enemy has 15 health and both attacks can be repeated with no other mechanics, reliable requires exactly two hits. Swingy requires one successful 20-damage hit. Under independent 50% success per attempt, the expected number of attempts is two, but some fights last much longer.

A ratio of health to expected damage is not generally a valid exact estimate of attempts to kill. Discrete hits, overkill, misses, mitigation and state changes matter. Model stopping conditions if that outcome matters.

Compare percentiles, failure streaks and the probability of meeting a meaningful threshold. Averages from a simulation have sampling uncertainty. Record the assumptions and sample count. See [[Game Design/Combat Design/Combat Balancing and Tuning\|combat tuning]], [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|economy modeling]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
