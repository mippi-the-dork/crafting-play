---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/expected-value-and-outcome-distributions/","dg-note-properties":{}}
---

> **Status: Polished.** Look beyond the average when evaluating rewards and damage.

Two skills each deal 10 damage on average. One always deals 10. The other deals 20 half the time and zero the rest. They may contribute the same expected damage, but they play very differently when a player needs to finish an enemy with 5 health.

Expected value is the probability-weighted average of possible results. If the result X can take values x1, x2 and so on, E[X] is the sum of each value multiplied by its probability.

| Attack | Expected damage | Chance of at least 5 damage |
|---|---:|---:|
| Reliable (10 always) | 10 | 100% |
| Swingy (0 or 20, equally likely) | 10 | 50% |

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

If an enemy has 15 health and both attacks can be repeated with no other mechanics, Reliable requires exactly two successful attacks. Swingy requires one successful 20-damage attack. Under independent 50% success per attempt, the expected number of attempts is two, but some fights last much longer.

A ratio of health to expected damage is not generally a valid exact estimate of attempts to kill. Discrete hits, overkill, misses, mitigation and state changes matter. Model stopping conditions if that outcome matters.

Compare percentiles, failure streaks and the probability of meeting a meaningful threshold. Averages from a simulation have sampling uncertainty. Record the assumptions and sample count. See [[Game Design/Combat Design/Combat Balancing and Tuning\|combat tuning]], [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|economy modeling]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].

## Compare two rewards that have the same expected value

A mission pays either a guaranteed 20 credits or 100 credits with a 20% success chance and nothing otherwise. Both average 20 credits per attempt. Assume independent attempts, zero starting credits, no spending and no other income. A player needs at least 20 credits after three missions to buy a required tool.

| Reward model | Expected total | Chance of affording tool |
|---|---:|---:|
| Guaranteed | 60 | 100% |
| Random | 60 | 48.8% |

The random model fails whenever all three missions pay nothing, which has probability 0.8³ = 0.512. More than half of runs would still be blocked at this point, even though their average income matches the guaranteed model.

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

If the next required item costs 30 credits, the reliable system always reaches that threshold. In the variable system, only outcomes of 40 or 60 succeed, giving a 50% probability of meeting the requirement under the stated model.

### Practice problem

If the required item costs 20 credits instead, what is the variable model's chance of affording it?

> [!EXAMPLE]- Worked answer
> Only the zero-credit outcome fails. Subtract 12.5% from 100% to get 87.5%.

A reward system with bad luck protection or player-selected missions will need different assumptions. See [[Game Design/Mathematics for Game Designers/Probability and Random Events\|probability]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|progression gates]] for why the whole distribution matters.

## Expected value after receiving new information

Expected value depends on the probability distribution at the time the decision is made. If a player receives useful information, calculating with the original probabilities can lead to the wrong recommendation.

A fictional survey tool checks whether a deposit is rich or poor. Three in ten deposits are rich. It reports a strong reading for 80% of rich deposits and 20% of poor deposits. Mining a rich deposit yields 12 credits; mining a poor deposit yields 2. The extraction cost is 5 credits in either case.

Without a reading, the expected net return is

$$
E=0.3(12)+0.7(2)-5=0
$$

Among 100 deposits with those frequencies, expect 24 rich and 14 poor deposits to produce a strong reading. Given a strong reading, the fraction that are rich is 24/38. The conditional expected net return becomes

$$
E_{strong}=\frac{24}{38}(12)+\frac{14}{38}(2)-5
\approx 3.32
$$

| Observation | Chance of rich deposit | Expected net return |
|---|---:|---:|
| No reading yet | 30% | 0 |
| Strong | 63.2% | 3.32 |
| Weak | 9.7% | -2.03 |

> [!EXAMPLE]- Check the value of the information
> Suppose skipping a deposit earns nothing, the survey is free, and the player always mines after a strong reading and skips after a weak one. Strong readings occur 38% of the time. The average net return of that policy is $0.38(3.32)\approx1.26$ credits per deposit. Using the exact conditional return gives 1.26. A survey costing more than 1.26 credits per deposit has negative expected net value relative to the best unsurveyed policy under these assumptions. At exactly 1.26, the two policies have equal expected net value.

This calculation values the reading under a specific action policy and objective. It doesn't account for survey time, a player who likes mining anyway or a deposit that another player can take while they wait. Test whether the information is accurate enough to act on and arrives while the choice is still available.

For a strategic example where hidden information concerns an opponent rather than a deposit, see [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance#Make a decision with incomplete information|incomplete information]].

## Compare expected reward with the chance of meeting a requirement

A player needs eight resource units to buy an upgrade. They can choose between two one-time reward opportunities.

Option A always provides six units. Option B provides zero units half the time and twelve units half the time.

$$
E[A]=6,\qquad E[B]=0.5(0)+0.5(12)=6
$$

Both options have the same expected reward. Their usefulness depends on the player's existing resources and the objective.

| Starting resources | Chance A reaches eight | Chance B reaches eight |
|---:|---:|---:|
| 0 | 0% | 50% |
| 2 | 100% | 50% |
| 7 | 100% | 50% |
| 8 | 100% | 100% |

For a player starting with zero resources, the variable option is the only one that can immediately meet the threshold. For a player starting with two, the guaranteed option always meets it.

The expected reward alone does not establish the preferred decision. A utility function that values meeting the threshold can assign different values to the same rewards depending on the player's current state.

This is a useful way to inspect economic decisions. A random reward may be appealing when the player needs a large outcome, while a guaranteed smaller reward may be preferable near a threshold.

The example ignores future earning opportunities, time costs and player preferences. Include those if they are important to the actual decision. See [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals|economy fundamentals]] and [[Game Design/Mathematics for Game Designers/Probability and Random Events|probability]].

```play-lab
reward-thresholds
```

## Exercise: inspect the outcome before comparing averages

In the interactive model, start at zero currency and predict which reward can reach eight. Then increase starting currency to two and predict again. Finally set it to eight.

At zero, the variable reward can meet the requirement while the guaranteed reward cannot. At two, the guaranteed reward always meets it. At eight, both meet it before any reward is granted.

The important change is the player's state, not the average payout. In your own reward system, identify a threshold that changes what a player can do, such as buying a key or affording a repair. Compare the probability of reaching it alongside the average reward. If the threshold can be reached over several attempts, include that time horizon in a separate model.
