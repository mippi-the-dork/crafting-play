---
{"dg-publish":true,"permalink":"/game-design/combat-design/damage-health-and-survivability/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on damage, protection, recovery and survivability in fictional games.

An enemy with 100 health dies in four hits from a weapon that deals 25 damage. Raise that enemy's health to 101 and it now takes five hits. A one-point change has added an entire attack to the encounter.

Damage is a change to a target's ability to continue, often represented by health. Combat may also use posture, shields, temporary impairment, stagger or a defeat condition unrelated to health. Start with the decisions those systems create.

## Specify the damage model

| Layer | Example question |
|---|---|
| Base damage | What effect does the action request? |
| Modifiers | What bonuses or reductions apply, and in what order? |
| Protection | Does a shield, guard or armor absorb or reduce the effect? |
| Minimum and rounding | Is there fractional damage, a minimum accepted hit or rounding? |
| Applied damage | How much does the target's state actually change? |
| Consequence | Does the target react, lose a capability, become defeated or remain active? |

A simple hypothetical rule applies a flat reduction of 4, then a percentage reduction of 25%, rounding down once at the end. For incoming damage $D=24$, flat reduction $F=4$ and fractional reduction $r=0.25$:

$$
\begin{aligned}
\lfloor(D-F)(1-r)\rfloor&=15\\
\lfloor D(1-r)-F\rfloor&=14
\end{aligned}
$$

The second calculation applies the percentage first. Both round down once at the end. Neither order is inherently correct. Specify it.

## Calculate hits and time separately

With constant positive applied damage, no healing and no other protection:

```text
Hits required = round up(health / damage per hit)
```

For 100 health and 24 damage, five accepted hits are needed. With 25 damage, four are needed. If the first hit lands at 0.2 seconds and subsequent hits land every 0.5 seconds, those cases end at 2.2 and 1.7 seconds respectively, assuming no misses or interruptions.

Don't multiply hits by attack duration without checking when the first and last hits occur. Time to defeat depends on actual hit timing, movement, downtime, accuracy and transitions.

### Distinguish expected damage from a guaranteed result

A training target begins with 10 integrity. Compare two fictional effects with the same expected damage of five. The first always removes five. The second removes zero or ten with equal probability, using independent draws on each accepted action.

| Measure | Fixed effect | Random effect |
|---|---:|---:|
| Expected raw damage per action | 5 | 5 |
| Defeat on first action | 0% | 50% |
| Defeat within two actions | 100% | 75% |

In the random case the target survives both attempts only if both results are zero, which occurs with probability 0.25. Equal expected damage does not imply equal consistency, equal probability of surviving a deadline or equal opportunity to react. The fixed effect requires exactly two accepted actions. The random effect has a one-in-two chance of ending the encounter immediately.

For this independent random fixture the expected number of attempts until the ten-damage result is two. That still doesn't make the experiences equivalent. The random tool can require many attempts, while the fixed tool cannot exceed two under the given assumptions.

Use an outcome distribution when comparing tools in an encounter with limited openings or scarce charges. Decide whether variability gives players a useful decision or simply changes their chance of completing a task without any way to respond. Keep raw requested damage separate from applied damage when the target has less integrity remaining.

## Health is a budget, not just a bar

More health can give players room to learn. It can also prolong a solved encounter. If damage is unavoidable, increasing healing might let a player continue without making the situation any more interesting.

Protection layers can support different strategies. A rechargeable shield encourages a different rhythm than a consumable healing item. A posture meter might reward sustained pressure even if base health changes slowly. Decide how recovery and damage interact. See [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|scarcity]].

Define whether shields spill excess damage into health, when regeneration starts and how simultaneous damage and healing resolve. Include zero-health behavior and maximum values. A friendly heal shouldn't revive a defeated actor unless revival is an explicit mechanic.

## Exercise

Design two hypothetical enemies with the same nominal health and different defensive behavior. Predict time to defeat with two attack patterns. Test accepted hits, interruptions and damage thresholds. Then observe whether the player is choosing different strategies or just repeating the same action for longer.

## Specify the order of modifiers

A game can apply armor as a flat reduction, percentage reduction or separate durability pool. Mixing the terms without writing the arithmetic creates inconsistent outcomes.

Suppose a fictional pulse deals 30 raw damage, flat armor subtracts 5, and resistance cuts the remaining result by 20%. Flat then percentage gives (30 - 5) × 0.8 = 20. Percentage then flat gives 30 × 0.8 - 5 = 19.

If a shield has 10 remaining points and damage overflows to health, the first result removes 10 shield and 10 health. The second removes 10 shield and 9 health. If shields instead absorb the whole incoming hit while they have any points remaining, neither case damages health.

| Test fixture | Result to define |
|---|---|
| Flat reduction exceeds damage | Clamp at zero or allow another explicit result. |
| Fractional outcome | Decide precision and rounding point. |
| Shield breaks | Apply overflow or discard it. |
| Damage and healing together | Resolve ordering or a documented simultaneous policy. |
| Damage reaches zero health | Define defeat, downed state or revival permissions. |

Don't show rounded health values as the definitive internal amount if the game stores fractions. The player needs a readable sense of whether their next action will work. A tooltip that says 20 damage when the target loses 19 can confuse the player even if the underlying formula is correct.

See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|outcome distributions]] for random modifiers and [[Game Design/Combat Design/Combat Documentation and Production\|documentation]] for the accepted order, rounding and protection rules.

## Compare survivability across an actual sequence of effects

A rechargeable shield can change the value of attack spacing even when total requested damage is identical. Consider a fictional drone with six shield and ten integrity. Incoming damage consumes shield first and any excess reduces integrity. The shield refills completely after two consecutive damage-free beats. Resolve incoming effects at the beginning of each beat; update the recovery counter at its end. A beat with positive incoming damage resets that counter. There is no integrity healing.

Compare two sequences of four-damage effects over four beats.

| Beat | Clustered damage | Shield / integrity | Spaced damage | Shield / integrity |
|---:|---:|---|---:|---|
| Start | 0 | 6 / 10 | 0 | 6 / 10 |
| 1 | 4 | 2 / 10 | 4 | 2 / 10 |
| 2 | 4 | 0 / 8 | 0 | 2 / 10 |
| 3 | 0 | 0 / 8 | 0 | 6 / 10 |
| 4 | 0 | 6 / 8 | 4 | 2 / 10 |

Both sequences request eight damage. The clustered sequence causes two integrity damage but ends with full shield. The spaced sequence causes none and ends with two shield. Which outcome is more valuable depends on the next encounter and the game's recovery rules.

This is why a single effective-health number may be insufficient for a protection system with regeneration, timing and distinct pools. Record the starting state, incoming effect schedule, actual deductions, recovery eligibility and final resources when comparing survivability. Test a hit on the recovery boundary and define its order relative to the refill.

Use [[Game Design/Combat Design/Combat Encounter Pacing|combat pacing]] and [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|resource management]] to compare the consequences across several encounters.

## Further reading

- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).

[[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|Stacking and units]], [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|damage distributions]] and [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|diminishing returns]] help compare different mitigation rules.
