---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-loops-and-decision-making/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working reference for the decisions that repeat during a combat encounter.

A combat loop isn't just press attack, deal damage, repeat. The player might notice a threat, choose where to stand, make a commitment, evaluate the result and reconsider their plan.

That's where much of the craft lies.

## Model decision opportunities

One possible loop for an action game is:

```mermaid
flowchart TD
    A[Read situation] --> B[Choose response]
    B --> C[Commit action]
    C --> D[Resolve action]
    D --> E[Receive feedback]
    E --> F[Reassess state]
    F --> A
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

### Check whether an opening changes the next choice

Consider a separate three-exchange paper fixture. A drone begins with two energy points and faces a target with six integrity. Each exchange permits one action. Pulse costs one energy and removes two integrity. Charge restores one energy to a maximum of two. A third action, Overload, costs both energy points and removes four integrity. There is no retaliation in this model and the target must reach zero by the end of exchange three.

Pulse, Pulse, Charge leaves two integrity and fails. Overload, Charge, Pulse wins. Pulse, Charge, Overload also wins. Overload, Charge, Charge leaves two integrity and fails. These routes differ because spending and restoring energy changes which actions are legal at the next exchange.

Now add a new constraint: the target accepts no Overload effect during exchange one. Keep all other rules. The first winning route disappears, while Pulse, Charge, Overload still works. The interesting change is not the number of buttons. It is the relationship between action availability, target state and the remaining decision budget.

Use this kind of small model before adding real-time input. Ask whether a player can infer the value of charging now, and whether the target's changing eligibility is communicated before they spend energy. Then test the same relationship with the timing and pressure of the playable encounter.

## Separate repeated play from repetition

A consistent pattern helps players learn. It becomes uninteresting if every situation asks the same question and has the same obvious answer. Try a threat that changes the value of the player's current favorite move without invalidating that move everywhere.

The [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]] exercise has a visible threat schedule, limited stamina and two distance bands. Acting early, waiting for an opening and repositioning all have different costs. It deliberately separates rule decisions from real-time execution.

## Exercise

Watch one encounter in a game you know. Record each decision opportunity rather than every input. Which information made the choice possible? Which actions had consequences for the next decision? Then reproduce the structure using your own rules, not the game's assets or layout.

## Look for the decision that changes the next decision

Imagine a fictional action game with two attacks. One uses a single charge and briefly stuns the target. The other needs no charge but leaves the player unable to move for a longer period. The player can spend a charge now to create a larger opening, or save it for the next threat.

If the charge replenishes instantly, the choice may disappear. If the game never has a later threat worth saving it for, the decision may also disappear. Interesting choices often depend on how an action changes the state of the next exchange.

```mermaid
flowchart TD
    A["Read current threat"] --> B["Choose action"]
    B --> C["Commit and resolve"]
    C --> D["State changes"]
    D --> E["New options and costs"]
    E --> A
```

A choice can be meaningful without a large number of available buttons. Five attacks that all solve the same problem might create less decision variety than two actions with different costs and timing.

Watch for a positive feedback loop in which successful aggression makes the next attack easier, perhaps through stagger, resource recovery or initiative. That may be exactly what an expressive action game needs. It becomes a problem when the opponent cannot recover and the player stops needing to read the situation. Conversely, repeated defensive losses can create a spiral where the player has no viable way to regain control.

Prototype a recovery opportunity that changes the next decision without simply resetting the encounter. Use [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|feedback loops]] and [[Game Design/Combat Design/Defense and Counterplay\|counterplay]] to examine the consequences.

## Interactive exercise: Allocate actions across turns

You start with three action points, four health and an enemy with four health. Move costs one point, Attack costs two and requires proximity, Guard costs one and prevents the next end-turn attack. Ending a turn restores three points and the enemy deals two damage unless guarded. Victory ends the encounter immediately.

```play-lab
action-economy
```

Try Move, Attack, End turn, Attack. Then reset and compare a guarded first turn. Spending every point is not the objective; preserving a viable next decision is. This fixture abstracts away enemy movement, targeting and initiative variation.

## Evaluate the next decision, not only the immediate effect

In a separate two-exchange paper fixture, the drone starts with one charge and three integrity. A target starts with four integrity. The player can Pulse for two damage at no charge cost, or Interrupt for one damage and one charge. Interrupt cancels the target's announced retaliation for that exchange. If the target survives a Pulse, it retaliates for two damage in exchange one and one damage in exchange two. Victory ends the encounter immediately; a surviving target with no drone integrity means defeat. There is no charge recovery.

| First action | State after exchange one | Consequence |
|---|---|---|
| Pulse | Drone 1, target 2, charge 1 | A second Pulse wins immediately |
| Interrupt | Drone 3, target 3, charge 0 | A second Pulse leaves target 1 and drone 2 |

If the encounter must finish in two exchanges, the first route wins and the second misses the deadline. If the deadline is removed, the second route can win with a third Pulse, provided no other threat intervenes. The immediate benefit of preventing retaliation is real, but the objective and remaining action budget determine its value.

Now give the surviving target a new rule: if it is not defeated by the end of exchange two, it escapes. The same first action choices remain legal, but the value of the protection charge changes. Test whether players receive the escape information before choosing the first action. An uncommunicated deadline can make a reasonable defensive decision fail for a reason the player could not anticipate.

Record the next reachable state and remaining objective conditions when evaluating actions. A tool with lower immediate damage may preserve a valuable future response, while a higher-damage tool may remove the need for that response by resolving the encounter. Use [[Game Design/Combat Design/Defense and Counterplay|counterplay]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-aware reachability]] to investigate this relationship.

## Further reading

- Emmanuel Guardiola, *The Gameplay Loop: a Player Activity Model for Game Design and Analysis* (2016).
- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).

## Exercise: compare the end-turn consequences before committing

The action economy tool now reports the damage that would occur if the player ended the current turn. Move and Attack spend all three points, leaving no Guard action available. Ending the turn costs two health. On the next turn, Attack defeats the enemy immediately.

Reset and choose Move, Guard, End turn. The player keeps four health but the enemy still has four. Compare the remaining attack opportunities rather than only the current health total.

The preview assumes the fixture's deterministic enemy attack. A production enemy can have uncertain intentions or other responses; communicate only information the player is intended to know.
