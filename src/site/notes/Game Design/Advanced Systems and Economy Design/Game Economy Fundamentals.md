---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/game-economy-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to the design of game economies.

In a survival game, wood might build a shelter, feed a fire or make a weapon. The interesting part isn't the wood itself. It's that using it for one purpose can leave the player without enough for another.

An economy connects resources, ways to obtain them and ways to use them. Resources can be physical objects, currencies, energy, action points or opportunities. Not every numerical value in a game is a resource. A difficulty setting, for example, may change resource relationships without being something the player acquires or spends.

## Define the boundary first

| Boundary | Example | What to count |
|---|---|---|
| Encounter | A squad has five action points per turn. | Points available for movement and abilities. |
| Player | A character earns gold from quests and buys gear. | Character balances, earnings and expenses. |
| Shared world | Players trade items with one another. | Total supply, individual ownership, trades and removals. |
| Cross-session | Players unlock tools across repeated runs. | What persists and what resets. |

The same event can mean different things at different scales. If Ada pays Ben 10 gold, Ada loses 10 and Ben gains 10. The shared economy hasn't created 10 more gold. If an automatic trading fee removes one gold from circulation, the shared supply decreases by one.

Use [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|sources and sinks]] to classify transactions at the boundary you've chosen.

## Start with decisions

Make a small inventory of the resources in your prototype.

| Question | Example |
|---|---|
| What is the resource for? | Repairing equipment or investing in a workshop. |
| How can players get it? | Completing a delivery, trading or finding it. |
| When can they use it? | During preparation, at a vendor or in combat. |
| What do they give up? | Money, time, another useful material or a different action. |
| What changes later? | Better production tools, new costs or new uses. |

A cost only produces an interesting decision when something worthwhile competes with it. If the only possible use of wood is a mandatory repair, the resource mostly controls when the player can progress. That can be useful, but it's different from giving them a strategic choice.

### Identify the resource that actually limits the activity

Imagine a workshop with twelve material units, eight credits and three remaining action opportunities. A delivery costs three material and one action, and earns four credits. A repair kit costs four material and one action. The player needs one kit and at least sixteen credits before departure.

Two deliveries and one craft meet the objective, spending ten material and all three actions. Two material remain unused. Increasing the available material to twenty does not permit another delivery because the action budget is exhausted.

| Resource | Starting amount | Used by successful plan |
|---|---:|---:|
| Material | 12 | 10 |
| Action opportunities | 3 | 3 |
| Credits | 8 | 0 spent, 8 earned |

The economy contains several constraints even if only one is represented as currency. A resource can accumulate because another constraint prevents its use. Adding a material sink might make the unused stock smaller without improving the player's decision.

Test the same plan with one additional action, then with fewer materials. Observe which alternatives become possible. This helps distinguish the resource that currently limits the activity from one that may become important later.

The purpose of an economy model is to explain the relationship between available actions, costs and outcomes. Start with the actual decision budget rather than assuming every high balance represents excessive income.

## Connect time scales

A player can be comfortable inside every individual encounter and still have a poor campaign experience. They may earn more healing items than they ever use, then enter the final mission with enough to ignore its intended tension.

Track encounter, session and long-term behavior separately. A resource can be scarce in one place and abundant in another. Design resets, storage limits or durable investment based on which decisions should survive between them.

## Exercise

Take one game you know and sketch a resource, two ways to earn it and two ways to use it. Mark which transactions create or remove the resource. Predict what becomes irrelevant if availability doubles. Compare your prediction with [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|scarcity]] and the [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch exercise]].

## Further reading

- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Ernest Adams, [*Fundamentals of Game Design*](https://www.peachpit.com/store/fundamentals-of-game-design-9780321929679), third edition (2014 copyright; published December 2013), chapter 14, Core Mechanics.

Once the game is released, existing balances and ownership become part of any change. See [[Game Design/Live Game Design and Operations/Live Economy Tuning\|Live Economy Tuning]] and [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Live Game Design Practice Exercise]].

## Exercise: draw the transaction boundary

Two players begin with ten credits each. A buys an item from B for six credits, with an additional one-credit fee removed by the game. Afterward A has three and B has sixteen. The combined balance falls from twenty to nineteen.

Draw the payment as a transfer between owners and the fee as a separate sink. Repeat with a vendor that is outside the defined player economy: the purchase price now leaves that boundary too.

The classification depends on the boundary, not the name of the transaction. Use [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|resource accounting]] to check the ledger before tuning income.

## Distinguish a stock from the capability it represents

A workshop player owns six repair kits. Each kit restores one damaged machine. Three machines are currently damaged, but only one is reachable without opening another route. The player has six units of stock, three units of immediate potential demand and one presently accessible repair opportunity.

If the reachable machine is repaired, the remaining stock is five. If the other machines are still inaccessible, there is no further reachable demand at that moment. Increasing kit rewards may increase inventory without improving progression.

Track separate quantities for stock, requested use, accessible use and completed use. The appropriate unit depends on the decision: kits, repaired machines, travel time or credits may each matter.

Test a route unlock without changing the reward rate. Compare the resulting opportunities with the original state. If spending rises, it may indicate that access was the limiting factor rather than the amount held.

See [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|unmet demand]] and [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|conditional resource access]].
