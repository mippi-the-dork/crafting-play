---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/upgrade-systems/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to making upgrade decisions meaningful over time.

The upgrade menu promises 10% more damage, but the enemies still take the same number of hits to kill. The next upgrade offers another 10%, and that one reduces an encounter by an entire attack cycle. Those upgrades are not equivalent in play, even if the displayed percentages match. [[Game Design/Combat Design/Combat Balancing and Tuning\|Combat tuning]] examines the breakpoints that can make a modest numerical change alter the actual encounter.

An upgrade changes an existing capability. Some are straight improvements. Others exchange one strength for another or open an alternative behavior.

## What does the investment buy?

| Upgrade | Example | Design consideration |
|---|---|---|
| Output | Workshop produces more parts | Future earnings may compound. |
| Efficiency | Tool uses less energy | Former resource constraints may disappear. |
| Capacity | Bag holds more items | Changes planning without necessarily increasing output. |
| Capability | Grapple reaches new surfaces | May open new routes or invalidate old obstacles. |
| Trade-off | Larger magazine with slower reload | Value changes with the situation. |

A benefit can have a measurable numerical effect without creating an interesting choice. If there is no reason not to buy an upgrade once it becomes available, it may be a progression step rather than a strategic choice.

## Calculate payback in the right units

In [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]], an extractor installation costs four scrap, four credits and one action. Starting the following round, it produces two extra scrap per round. Recovering the four scrap component takes two subsequent income phases. That's not the total payback. Credits and the lost action still matter, and surplus scrap isn't automatically useful.

An investment late in an eight-round scenario may not have enough time to produce the benefit. In a persistent game, an early investment may have a much larger effect than the same investment later.

## Watch the stacking rules

Suppose a base shield holds 100 energy. Two upgrades each add 20% of base capacity. For base capacity $B=100$ and two modifiers of $r=0.20$:

$$
\begin{aligned}
B(1+2r)&=140\\
B(1+r)^2&=144
\end{aligned}
$$

The first rule adds percentages of base capacity. The second multiplies the current capacity. If the game uses modifiers with different scopes, specify the order and rounding.

Check breakpoints. A cooldown that changes from 3.1 to 2.9 seconds may fit an extra action in a six-second encounter window depending on the actual activation timing. Measure that interaction instead of comparing raw percentages.

## Decide what commitment means

Can the player undo the upgrade? Can they move it between items? What happens when the underlying item is destroyed or replaced? A reversible purchase supports experimentation, while an irreversible investment needs particularly clear information.

Some games want the player to commit. Others want them to try builds freely. Be intentional about the cost of changing their mind.

## Exercise

Design three upgrades for a prototype. For each, write the intended behavioral effect, numerical change, cost and breakpoints. Compare an early purchase with a late one and test a player who never buys it. If an upgrade makes all other options irrelevant, investigate its effects rather than simply raising its price.

## Preserve the work that makes mastery meaningful

An upgrade can change the player's capability while keeping the original activity relevant. In Marsh Warden, a basic lure attracts a grazer from a limited distance. A new lure might last longer, emit a different sound or allow placement from further away.

| Upgrade | Decision that remains |
|---|---|
| Longer-lasting lure | Decide where its sustained effect is useful |
| Remote placement | Decide where to place it and when to activate it |
| Automatic creature solution | May remove identifying and planning the approach |

The third option could be appropriate for a late campaign where the player is meant to supervise numerous routine jobs instead of personally solving them. It is a poor fit if the same jobs are still supposed to deliver the experience of reading creatures.

Prototype an early snapshot with basic equipment and a later snapshot with upgrades. Use a representative late encounter, not simply the early encounter with stronger enemies. Does the additional capability open a different choice, or merely remove work?

It is reasonable for a veteran player to solve familiar problems quickly. Preserving mastery doesn't mean making every repeated task slow. Find the point where familiar work can be condensed and new work becomes interesting.

Test the late snapshot before producing dozens of upgrades. If all players gravitate to the automatic solution and miss the earlier field activity, the design may need a new progression direction rather than another tier of stronger devices.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Support more than one fantasy without losing the game\|Marsh Warden example]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates#Check the experience at progression milestones\|progression curves]].

## Further reading

- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).
- Donella H. Meadows, *Thinking in Systems: A Primer* (2008).

[[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|Diminishing returns]] and [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|bonus stacking]] help compare upgrade paths without accidentally introducing a second stacking rule.
