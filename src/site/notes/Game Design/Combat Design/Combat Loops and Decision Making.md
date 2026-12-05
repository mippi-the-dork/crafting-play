---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-loops-and-decision-making/","dg-note-properties":{}}
---

> **Status: Under Review.** Working reference for the decisions that repeat during a combat encounter.

A combat loop isn't just press attack, deal damage, repeat. The player might notice a threat, choose where to stand, make a commitment, evaluate the result and reconsider their plan.

That's where much of the craft lies.

## Model decision opportunities

One possible loop for an action game is:

```text
Read situation -> Choose response -> Commit action
       ^                                   |
       |                                   v
Reassess state <- Receive feedback <- Resolve action
```

These steps don't have to occur sequentially. Experienced players often read the next threat while an earlier action is resolving. A turn-based game can separate them more deliberately.

| Decision | Example |
|---|---|
| Which threat matters? | The enemy preparing a large area attack. |
| Which position is useful? | A location with a clear escape route. |
| Which action fits? | Interrupt, defend, relocate or attack. |
| What can I afford? | Spend the last stamina or preserve it. |
| Has the situation changed? | The attack was stopped, but another enemy is approaching. |

The [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] helps connect the individual actions to the larger activity. The [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|core loop guide]] explains how repeated actions and rewards connect at longer time scales.

## Think about initiative

Initiative here means the practical ability to make the opponent respond, not necessarily a numerical turn-order stat. A player who spends an opening attacking might retain pressure. If the attack misses and has a long recovery, the enemy might gain an opportunity.

A game may intentionally favor aggression, patient defense or changing between the two. Compare the time a player spends initiating actions with time spent responding. If the game promises proactive combat but the safest strategy is to wait for enemies to exhaust themselves, inspect the rewards and recovery rules.

## Separate repeated play from repetition

A consistent pattern helps players learn. It becomes uninteresting if every situation asks the same question and has the same obvious answer. Try a threat that changes the value of the player's current favorite move without invalidating that move everywhere.

The [[Game Design/Combat Design/Combat Design Practicum\|Clearance Drill]] exercise has a visible threat schedule, limited stamina and two distance bands. Acting early, waiting for an opening and repositioning all have different costs. It deliberately separates rule decisions from real-time execution.

## Exercise

Watch one encounter in a game you know. Record each decision opportunity rather than every input. Which information made the choice possible? Which actions had consequences for the next decision? Then reproduce the structure using your own rules, not the game's assets or layout.

## Further reading

- Emmanuel Guardiola, *The Gameplay Loop: a Player Activity Model for Game Design and Analysis* (2016).
- Ian Schreiber and Brenda Romero, *Game Balance* (2021).
