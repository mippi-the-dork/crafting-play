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

## Compare two rewards that have the same expected value

A mission pays either a guaranteed 20 credits or 100 credits with a 20% success chance and nothing otherwise. Both average 20 credits per attempt. Assume independent attempts and no other income. A player needs at least 20 credits after three missions to buy a required tool.

| Reward model | Expected total | Chance of affording tool |
|---|---:|---:|
| Guaranteed | 60 | 100% |
| Random | 60 | 48.8% |

The random model fails whenever all three missions pay nothing, which has probability 0.8³ = 0.512. More than half the players would still be blocked at this point, even though their average income matches the guaranteed model.

If the tool is optional, that variability might support different strategies. If it's needed to continue the story, you've tied access to a random event. Use [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward Design and Incentives]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|Progression Curves and Gates]] to decide which rewards can vary. When tuning the economy, report the share of players able to pay a required cost, not just average balances.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Calculate the risk of falling short

Expected value helps compare outcomes, but a progression gate may depend on whether the player reaches a threshold. Consider two fictional three-mission reward systems.

- Reliable: each mission pays 10 credits.
- Variable: each mission independently pays 20 credits half the time, otherwise zero.

For a discrete random outcome $X$ with probabilities $p_i$, the expected value is

$$
E[X]=\sum_i p_i x_i
$$

Both models have expected total income of 30 credits after three missions. The variable distribution is different.

| Total credits | Probability in variable model |
|---:|---:|
| 0 | 12.5% |
| 20 | 37.5% |
| 40 | 37.5% |
| 60 | 12.5% |

```mermaid
xychart-beta
    title "Three-mission reward totals"
    x-axis "Credits" [0,20,40,60]
    y-axis "Probability (%)" 0 --> 50
    bar [12.5,37.5,37.5,12.5]
```

If the next required item costs 30 credits, the reliable system always reaches that threshold. In the variable system, only outcomes of 40 or 60 succeed, totaling 50% of players under the stated model.

### Practice problem

If the required item costs 20 credits instead, what is the variable model's chance of affording it?

> [!EXAMPLE]- Worked answer
> Only the zero-credit outcome fails. Subtract 12.5% from 100% to get 87.5%.

A reward system with bad luck protection or player-selected missions will need different assumptions. See [[Game Design/Mathematics for Game Designers/Probability and Random Events\|probability]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|progression gates]] for why the whole distribution matters.
