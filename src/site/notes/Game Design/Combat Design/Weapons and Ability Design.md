---
{"dg-publish":true,"permalink":"/game-design/combat-design/weapons-and-ability-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to designing weapons and abilities around their roles.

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

### Price an ability in lost opportunities as well as resources

A fictional drone can equip either a reusable pulse or a stronger charge-based effect. The pulse removes two integrity whenever the target is eligible. The charged effect removes five, consumes one charge and begins a recharge lasting three full beats after use. Both actions consume one beat. The drone starts with one charge. Recharge becomes available at the start of the fourth beat after expenditure, so using it on beat one permits another use on beat five.

Consider five beats of continuous vulnerability. Pulse every beat removes ten integrity. Charged effect on beats one and five, with pulses on the other three beats, removes sixteen. If the charged effect instead occupies an exclusive tool slot and no pulse is available, its five-beat output is ten. The equipment rule changes the comparison.

The charged effect also has an opportunity cost. Spending the charge on a weak target may leave the player without it when a more valuable target becomes eligible on the next beat. Compare scenarios with the same initial loadout and declared threat schedule, rather than assuming every charge will be spent as soon as possible.

| Design question | Fixture |
|---|---|
| Does the tool have a useful role? | Compare a short opening and a sustained opening. |
| Is the restriction meaningful? | Introduce a later target while recharge is active. |
| Are alternatives available? | Test exclusive equipment and shared-kit variants separately. |

Avoid treating nominal cooldown as the entire cost. Slot use, action time, target eligibility and the information needed to plan a later use can all matter.

## Compare trade-offs under the same conditions

Imagine a fictional action deals 12 damage and has a complete two-second cycle. Another deals 20 damage in a four-second cycle. Their idealized sustained damage rates are 6 and 5 per second respectively. But in a short opening, the latter might land the larger hit if its active moment fits. During a fight requiring frequent movement, the shorter cycle might provide more flexibility.

This is why [[Game Design/Combat Design/Combat Balancing and Tuning\|combat balancing]] starts with actual situations, not only a spreadsheet ranking.

## Keep tool creation maintainable

A family of abilities should use consistent properties and accepted interaction rules. A designer can define a new attack with distinct timings without inventing a new system for every effect. When a tool needs an exception, document why and what other systems it affects.

The difference between a parameter and a new behavior matters to production. Changing the reach value is tuning. Introducing a chain that changes targets mid-action may require new functionality, presentation and tests.

## Exercise

Design four fictional tools with a clear role each. Create three situations with different pressures. Predict which tool is useful in each and why. Then test whether any tool is preferable across every situation. Change the relevant relationship, not every number at once.

## Compare roles in a situation matrix

Start with what each tool should be particularly useful for. Give it a drawback that actually matters in the game. A long recovery is irrelevant if all enemies wait until the player is ready again.

Imagine a repair drone arena with a short pulse, a slow arc and a shield burst. Rate their intended fit against four fictional situations before committing to values.

| Situation | Short pulse | Slow arc | Shield burst |
|---|---|---|---|
| Brief opening | Strong | Poor | No damage |
| Clustered targets | Limited | Strong | Protects |
| Long safe opening | Reliable | Strong | Little value |
| Incoming pressure | Interrupts eligible threat | Risky commitment | Strong |

These ratings are hypotheses. Build the situations, measure accepted contacts and ask players why they chose the tool. If a slow arc clears every threat before its recovery matters, its declared drawback isn't actually a drawback.

## Define charges, cooldown and cancellation together

An ability with two charges and a four-second recharge can behave very differently depending on how recharge works. Use both charges at t = 0 and t = 1. In a sequential recharge model beginning with the first expenditure, charges return at t = 4 and t = 8. If each charge has its own four-second timer, they return at t = 4 and t = 5. Both assume no other restrictions or changes.

Decide whether cancelling an ability refunds its charge, whether changing equipment preserves cooldown, and whether a disabled target can consume a charge. Test the user-facing indication against the authoritative ready state. Use [[Game Design/Combat Design/Combat Documentation and Production\|ability data contracts]] and [[Game Design/Combat Design/Combat Balancing and Tuning\|balancing]].

## Interactive exercise: compare effect lifetimes

A fictional ability applies a timed effect twice, initially at tick zero and again at a selected tick. Compare independently timed additive instances with one refreshed instance of the same magnitude. An application begins immediately and expires at its start tick plus duration; the expiry tick itself is excluded.

```play-lab
effect-stacking
```

Set duration to five ticks, reapplication to tick three and magnitude to two. At tick four, independent instances give magnitude four; refreshing gives two. At tick five, both give two. At tick eight, both have expired.

The total magnitude-ticks measure the area under the effect timeline, not necessarily damage or healing. A real periodic effect needs separate tick, rounding, cap and trigger rules. Two effects with the same total can still affect different player decisions if their peaks and timing differ. Try simultaneous applications and a reapplication after expiration.

## Exercise: compare peak and cumulative effect magnitude

With duration five, second application at tick three and magnitude two, independent effects contribute twenty magnitude-ticks while refresh contributes sixteen. The peak magnitudes are four and two respectively. Reapply at tick five: there is no overlap, and both policies contribute twenty magnitude-ticks.

The tool now reports the overlap duration and peak magnitude separately. An effect that reaches a higher peak may enable a different action even if another policy produces the same total over time.

Magnitude-ticks do not establish actual damage without a periodic application contract. Test tick boundaries, rounding and caps in the real feature.


## Test whether a shared cooldown changes the purpose of a tool

Suppose a fictional drone has three actions: Pulse, which deals two integrity damage; Burst, which deals five; and Shield, which prevents the announced incoming effect for the current beat. Each consumes one action opportunity. Pulse is always available. Burst and Shield share a single charge, initially full, which replenishes at the start of the third beat after use. The target is vulnerable on beats one and three; an incoming effect on beat two defeats the drone unless Shield is used. There is no other defensive action. The goal is to survive and remove at least four target integrity by the end of beat three.

| Sequence | Shared charge result |
|---|---|
| Burst, Shield, Pulse | Shield unavailable on beat two; defeat |
| Pulse, Shield, Pulse | Survives and removes four integrity |
| Pulse, Pulse, Burst | No protection on beat two; defeat |

The first sequence would survive and remove seven integrity if Burst and Shield instead had separate initially full charges. The shared resource changes the tools' roles without changing their individual damage values or durations.

If the intended choice is whether to spend the shared resource now or reserve it for defense, communicate both the shared cost and the coming demand. If the game intends these tools to support independent decisions, a shared cooldown may accidentally remove that independence.

Test tool availability after expenditure, exactly when recharge becomes available, and after a rejected request. If players can swap equipment, define whether shared eligibility follows the character, slot or individual tool. Do not duplicate shared resource state in each tool unless the implementation guarantees consistency.

See [[Game Design/Combat Design/Defense and Counterplay|successive defense]] and [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops|resource flows]].
