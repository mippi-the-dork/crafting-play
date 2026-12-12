---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/probability-and-random-events/","dg-note-properties":{}}
---

> **Status: Polished.** Reason about what can happen and how often.

A lockpick succeeds with probability 0.3 on each attempt. A player fails three times. That doesn't mean the next attempt is now guaranteed to work. If the attempts are independent and the chance remains fixed, each attempt still has probability 0.3.

Probability is a number from 0 to 1 describing an event under a stated model. In the finite discrete models used here, probability 0 means the event cannot occur and probability 1 means it always occurs. Continuous probability has different boundary subtleties.

## Combine events with the right assumptions

| Question | Calculation |
|---|---|
| Failure on one attempt | 1 - 0.3 = 0.7 |
| Three failures in a row | 0.7³ = 0.343, if independent |
| At least one success in three attempts | 1 - 0.343 = 0.657 |
| Exactly one success in three attempts | 3 × 0.3 × 0.7² = 0.441 |

For independent events, knowing that one occurred does not change the probability of the other, provided the conditioning event has nonzero probability. Mutually exclusive events cannot occur together. A single loot draw may be sword or shield, but not both. The events are mutually exclusive, not independent if both have nonzero probability.

Conditional probability considers an event given another known event. If $P(B)>0$, then $P(A\mid B)=P(A\cap B)/P(B)$. If the conditioning event has probability zero in this discrete model, that fraction is undefined. A reward that can only drop from a boss has different chances depending on whether we're talking about a boss kill or any encounter.

A pity system that increases success chance after failure changes the model. So does drawing without replacement from a deck. Calculate outcomes under those rules rather than applying the independent-trial formula automatically.

Probability describes distributions, not what must happen to an individual player. Playtest how failures and streaks feel. See [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|randomness and fairness]], [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected value]].

## Keep the denominator tied to eligibility

In a fictional encounter test, 100 runs contain 40 boss victories. A rare material appears in 10 of those victories and nowhere else. The observed material frequency per run is 10/100, or 10%. Given a victory, the observed frequency is 10/40, or 25%. These sample proportions estimate probabilities; they do not independently establish the authored drop rule.

If the player wins 40% of the time and the reward is conditional on winning, the overall chance is $0.4(0.25)=0.1$. These are different measurements. Track the number of eligible victories as well as the number of runs. If there are no victories, the measured drop rate per victory is undefined, not zero.

This distinction matters when comparing players at different difficulty settings. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|Metrics and Measurement Limits]].

## Compare independent drops with a shuffled bag

An enemy reward has a 25% chance to give a rare material. With independent rolls, the chance of getting no rare material over four kills is 0.75⁴, or about 31.64%.

A different implementation shuffles one rare token and three common tokens into a bag. Each kill consumes the next token. Refill and shuffle after all four tokens are drawn. Over a fresh bag of four kills the player is guaranteed exactly one rare material, but the order is unpredictable.

| Kills since a fresh start | Independent: at least one rare | Shuffled bag: at least one rare |
|---:|---:|---:|
| 1 | 25% | 25% |
| 2 | 43.75% | 50% |
| 3 | 57.81% | 75% |
| 4 | 68.36% | 100% |

```mermaid
xychart-beta
    title "Chance of at least one rare"
    x-axis "Kills from fresh start" [1, 2, 3, 4]
    y-axis "Chance (%)" 0 --> 100
    bar [25, 43.75, 57.81, 68.36]
    line [25, 50, 75, 100]
```

Bars show independent drops and the line shows the shuffled bag. The points represent completed kills, not elapsed time.

The bag has memory. After three common rewards in a fresh bag, the next reward must be rare. Across arbitrary windows that cross bag boundaries, four draws need not contain exactly one rare item.

Choose which experience the game needs, then specify when a bag is created, whether it survives saves and how eligibility changes affect its remaining tokens. See [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|Randomness Uncertainty and Fairness]] and [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|Seeds Randomness and Reproducibility]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Model a guarantee instead of assuming independent rolls

In a fictional crafting reward system, each attempt has a 25% chance to give a rare token until the fourth attempt. If the first three attempts all fail, the fourth is guaranteed. A success ends the sequence.

For the first three attempts, assuming each eligible random roll has the same conditional chance of success given previous failures, the probability of first success on attempt $k$ is

$$
P(T=k)=(1-p)^{k-1}p
$$

Here $p=0.25$. The forced fourth success receives all remaining probability.

| First success | Probability |
|---:|---:|
| Attempt 1 | 25% |
| Attempt 2 | 18.75% |
| Attempt 3 | 14.0625% |
| Attempt 4 | 42.1875% |

The fourth row isn't multiplied by 25%, because the rule guarantees a success after three failures. The probabilities sum to one. Without that guarantee, the chance of receiving nothing after four independent attempts would be about 31.64%.

### Practice problem

If the guarantee moves from attempt four to attempt three, what probability mass belongs to the guaranteed third attempt?

> [!EXAMPLE]- Worked answer
> The first two attempts must fail, giving 0.75 × 0.75 = 0.5625, or 56.25%. The guarantee changes the third roll rather than creating an extra roll.

Track when the counter resets. A player who succeeds early shouldn't carry previous failures forward unless that's an intentional rule. See [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected outcomes]] to investigate the effects on progression.

## Calculate the chance of repeated outcomes without replacement

A shuffled reward bag contains three useful rewards and seven ordinary rewards. The player draws two tickets without replacement, and the bag is not refilled between those draws.

The chance of two ordinary rewards is:

$$
P(\text{both ordinary})=\frac7{10}\frac6{9}=\frac7{15}
$$

The chance of at least one useful reward is therefore:

$$
1-\frac7{15}=\frac8{15}\approx53.33\%
$$

With independent draws and replacement, the corresponding chance is $1-0.7^2=0.51$, or 51%.

| Number of useful rewards | Without replacement | With replacement |
|---:|---:|---:|
| 0 | 46.67% | 49% |
| 1 | 46.67% | 42% |
| 2 | 6.67% | 9% |

The exact probabilities in the first column are $7/15$, $7/15$ and $1/15$. They sum to one; the displayed rounded values sum to 100.01%.

Without replacement, the first draw changes the composition of the bag and therefore the next probability. Drawing a useful reward reduces the chance of another useful reward immediately afterward.

This can produce different reward pacing despite the same expected number of useful rewards over two draws: 0.6 in both models.

Specify when the bag is refilled, whether different players share it and whether its state survives loading. Those are gameplay rules, not mathematical details. See [[Game Design/Mathematics for Game Designers/Weighted Random Selection|weighted selection]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|outcome distributions]].
