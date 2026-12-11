---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/randomness-uncertainty-and-fairness/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on uncertainty, probability and player perception.

Randomness is one way to create uncertainty. It isn't the only one. A player can be uncertain about an opponent's intentions, an unexplored room, their own execution or the consequences of a story decision even if the game itself uses no random numbers. [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Measurement limits]] helps interpret observed outcomes without confusing small samples with the underlying distribution. In a deterministic puzzle, the player may still be uncertain about how a rule works or which actions to take. See [[Game Design/Puzzle Design/Reasoning Discovery and Experimentation\|reasoning and experimentation]]. [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|Seeded generation]] examines how the resulting content can be reproduced and how filtering changes selection probabilities.

The designer's job is to decide which uncertainty serves the experience and which just makes it harder to understand what's going on.

See [[Game Design/Mathematics for Game Designers/Probability and Random Events\|probability]], [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|outcome distributions]] for calculating the difference between an average and a particular experience.

## When uncertainty enters a decision

| Type | Example | Design question |
|---|---|---|
| Before the decision | Random tools offered at the start of a turn | Can the player adapt to the available options? |
| After the decision | A shot has a chance to miss after it is fired | Can the player assess the risk before committing? |
| Hidden information | An enemy patrol's location isn't known | Can the player gather information or prepare for several possibilities? |
| Execution | A jump depends on the player's timing | Can the player learn from success and failure? |
| Other agents | An opponent chooses a response | Can the player anticipate, bluff or adapt? |

The first two are often called input and output randomness. The distinction is relative to the decision being studied, not the entire game. A random result from one action can become the known starting state for the next action.

See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions]] for how to design the alternatives around the uncertainty.

## Calculate the odds before tuning them

Suppose the player can recover a guaranteed three salvage points, or attempt a risky repair with an 80% chance of gaining five and a 20% chance of losing two.

Let $p_i$ be the probability of outcome $x_i$ and $E[X]$ the average outcome over repeated trials under these rules.

$$
E[X]=\sum_i p_i x_i
$$

For the risky repair, $0.8(5)+0.2(-2)=3.6$ salvage points. The guaranteed recovery has expected value 3.

The risky repair gives a higher average result over repeated trials. That doesn't make it the right choice in every situation. If losing two points means losing the mission, the risk matters more than the average. If three points aren't enough to win, the guaranteed option may be useless.

Expected value is a tool for understanding a distribution, not an instruction for how the player must choose. Track how often the game produces outcomes at the extremes as well as the average.

## Streaks and memory

A fair independent coin flip has a 1 in 8 chance of producing three heads in a row across three specified flips. After three heads, the next independent flip still has the same 50% chance of heads. A long streak can be rare without the following result being due to change.

Games aren't required to use independent draws. Designers can use a shuffled bag, a cooldown or a rule that adjusts the odds after repeated failures.

| Method | Behavior | Trade-off |
|---|---|---|
| Independent draws | Each draw uses the same probabilities | Streaks remain possible |
| Shuffled bag | Draw from a known set without replacement until reshuffled | Recent outcomes change what's left |
| Weighted draws | Outcomes have different selection probabilities | Weighting alone does not prevent streaks |
| Failure protection | A defined rule increases success odds or guarantees an outcome after failures | Reduces some streaks but changes the probability model |

Make sure the description of the odds matches the actual system. If a rule changes the odds over time, a fixed probability label can mislead the player. [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward design]] gives a worked example of the gap between expected attempts and actual reward availability.

## Fairness and perceived fairness

A random enemy attack can be fair if the player has enough warning and an appropriate response. A guaranteed attack can feel unfair if it hits before the player can read it. Mathematical symmetry is only part of the problem.

Ask whether the player had the information, opportunity and tools needed to respond. Did they understand why the outcome occurred? Did the game communicate the cost accurately? [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Player trust]] depends on answers to those questions. So does [[Game Design/Frameworks & Models/DORK Model/Balancing Predictability and Surprise - A Delicate Dance\|the balance between predictability and surprise]].

For competitive systems, distinguish whether both sides follow the same rules from whether those rules produce an appropriate competition. See [[Game Design/Theory/Game Theory\|Game Theory]].

## Test random systems deliberately

Record the random seed and relevant inputs when investigating an unusual outcome. A seed initializes a pseudorandom number generator, but reproducing a sequence also depends on how and when draws occur and on the rest of the simulation. A fixed seed alone doesn't guarantee an identical playthrough.

Test forced outcomes to cover rare cases. Then simulate many trials to check whether frequencies match your intended distribution within reasonable sampling error. Finally observe whether players can make useful decisions from the information they receive. Those are three different tests.

## Exercise: change the distribution

Shuffle six cards, four marked success and two marked failure. Draw one after each decision without replacement, then reshuffle after the sixth draw. Compare that to rolling a six-sided die where four faces represent success and two represent failure. The first draw has the same success probability in both cases. Later draws behave differently. Try making five decisions with each rule and record how knowing previous outcomes changes your plan.

## Compare the same initial odds with different histories

Start with the six-card exercise above. The independent die and the shuffled bag initially give the same probability of success, four out of six.

| Previous draws | Next success: die | Next success: bag |
|---|---:|---:|
| None | 2/3 | 2/3 |
| One failure | 2/3 | 4/5 |
| Two failures | 2/3 | 1 |
| Two successes | 2/3 | 1/2 |

These values assume the bag was not reshuffled between the draws. After two failures, all remaining cards are successes. With the die, the probability of three failures in the first three specified rolls is 1/27. With the bag it is zero. Across six independent rolls, the expected number of successes is four. Drawing all six cards from a freshly shuffled bag without replacement guarantees exactly four successes. A six-draw interval spanning a bag reset need not have that guarantee.

The bag reset is part of the rule. If the player can restart an encounter, specify whether it restores the partially used bag or starts a fresh one. That changes both the probability model and what a player can learn from previous outcomes.

Use [[Game Design/Mathematics for Game Designers/Probability and Random Events|probability and random events]] to check the difference between conditional odds and long-run averages. Test the information you provide about the bag separately from the distribution itself.


## Compare random outcomes before and after the player commits

A player chooses between a safe supply route and a hazardous shortcut. The shortcut costs two resources to attempt and has a 50% chance of yielding six resources; otherwise it yields none. The safe route yields one resource at no resource cost.

If the shortcut's outcome is revealed only after commitment, its expected net change is one resource. The safe route also provides one resource, but without the risk of losing the two-resource entry cost.

Now consider a version where the shortcut's reward is revealed before the choice and the player can always select the safe route instead. A player maximizing immediate resources chooses the shortcut when its reward is six and the safe route when it is zero.

| Revealed reward | Best immediate net change |
|---|---:|
| Six, probability 0.5 | +4 |
| Zero, probability 0.5 | +1 |

Expected net change under this policy is 2.5 resources. This is not the same decision as taking an unrevealed shortcut, even though the underlying reward distribution is unchanged.

Information timing can change both the value of an option and the type of uncertainty the player experiences. Revealing the result after commitment creates a risk-management question. Revealing it beforehand creates a choice based on known circumstances.

The example assumes the player can afford the entry cost and that information is free. If scouting consumes time or resources, account for that separately.

See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|expected value]] and [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|trade-offs]].

## Further reading

- Greg Costikyan, [*Uncertainty in Games*](https://mitpress.mit.edu/9780262527538/uncertainty-in-games/) (2013).
- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).