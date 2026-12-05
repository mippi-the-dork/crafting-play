---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/probability-and-random-events/","dg-note-properties":{}}
---

> **Status: Under Review.** Reason about what can happen and how often.

A lockpick succeeds with probability 0.3 on each attempt. A player fails three times. That doesn't mean the next attempt is now guaranteed to work. If the attempts are independent and the chance remains fixed, each attempt still has probability 0.3.

Probability is a number from 0 to 1 describing an event under a stated model. In the finite discrete models used here, probability 0 means the event cannot occur and probability 1 means it always occurs. Continuous probability has different boundary subtleties.

## Combine events with the right assumptions

| Question | Calculation |
|---|---|
| Failure on one attempt | 1 - 0.3 = 0.7 |
| Three failures in a row | 0.7³ = 0.343, if independent |
| At least one success in three attempts | 1 - 0.343 = 0.657 |
| Exactly one success in three attempts | 3 × 0.3 × 0.7² = 0.441 |

Independent events don't change each other's probability. Mutually exclusive events cannot occur together. A single loot draw may be sword or shield, but not both. The events are mutually exclusive, not independent if both have nonzero probability.

Conditional probability considers an event given another known event. A reward that can only drop from a boss has different chances depending on whether we're talking about a boss kill or any encounter.

A pity system that increases success chance after failure changes the model. So does drawing without replacement from a deck. Calculate outcomes under those rules rather than applying the independent-trial formula automatically.

Probability describes distributions, not what must happen to an individual player. Playtest how failures and streaks feel. See [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|randomness and fairness]], [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected value]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
