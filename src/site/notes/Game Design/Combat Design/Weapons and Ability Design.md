---
{"dg-publish":true,"permalink":"/game-design/combat-design/weapons-and-ability-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working guide to designing weapons and abilities around their roles.

A weapon can have impressive statistics and still be redundant. If the player already has a faster tool with more range that costs less to use, the new weapon needs more than a different mesh.

Weapons and abilities are action sets. Their value depends on what they let the player accomplish, when they work, what they cost and how they interact with other options.

## Write the role before the stats

| Tool | Intended role | Limitation |
|---|---|---|
| Short pulse | Interrupt a nearby wind-up | Little reach and limited damage. |
| Long pulse | Affect a distant target | Requires a clear line and time to commit. |
| Barrier | Briefly protect a position | Prevents other actions while deployed. |
| Area charge | Pressure clustered targets | Limited supply and broad commitment. |

Names and values are hypothetical. Use a sentence describing the behavior you want. If the role cannot be described without a higher damage number, ask whether the item adds a new decision or is intentionally a vertical upgrade.

## Establish the attributes that matter

A damage value needs context. Range, startup, recovery, cooldown, charges, ammunition, targeting, movement and interruption can all change its value. Some abilities don't deal damage at all.

Cooldown is the interval before an action can be used again under specified rules. It may begin on activation, completion or another event. Charges may recover independently or together. If a three-second cooldown starts on activation, an action lasting one second becomes available differently than if the cooldown starts when the action finishes.

Define whether the player may equip multiple tools, stack effects or use two abilities at the same time. Use [[Game Design/Advanced Systems and Economy Design/Character Builds and Specialization\|build design]] for loadout constraints and combinations.

## Compare trade-offs under the same conditions

Imagine a fictional action deals 12 damage and has a complete two-second cycle. Another deals 20 damage in a four-second cycle. Their idealized sustained damage rates are 6 and 5 per second respectively. But in a short opening, the latter might land the larger hit if its active moment fits. During a fight requiring frequent movement, the shorter cycle might provide more flexibility.

This is why [[Game Design/Combat Design/Combat Balancing and Tuning\|combat balancing]] starts with actual situations, not only a spreadsheet ranking.

## Keep tool creation maintainable

A family of abilities should use consistent properties and accepted interaction rules. A designer can define a new attack with distinct timings without inventing a new system for every effect. When a tool needs an exception, document why and what other systems it affects.

The difference between a parameter and a new behavior matters to production. Changing the reach value is tuning. Introducing a chain that changes targets mid-action may require new functionality, presentation and tests.

## Exercise

Design four fictional tools with a clear role each. Create three situations with different pressures. Predict which tool is useful in each and why. Then test whether any tool is preferable across every situation. Change the relevant relationship, not every number at once.
